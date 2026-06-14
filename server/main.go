// 联系表单 → 企业微信群机器人 转发服务（Go 标准库，零依赖）
//
// 作用：接收官网联系表单的 POST，校验 + 防刷后，把线索推送到企业微信群机器人。
// 关键：webhook 密钥只存在服务端环境变量 WECOM_WEBHOOK_URL，绝不进前端代码。
//
// 构建： go build -o contact-webhook .
// 运行： WECOM_WEBHOOK_URL="https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxx" ./contact-webhook
// 反代： Nginx 把 https://quguonet.com/api/contact 反代到本服务（默认 127.0.0.1:8787）。
//        同域反代后无需 CORS；若跨域调用，设 ALLOWED_ORIGIN 环境变量。
package main

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"log"
	"net"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"
)

const (
	maxBody     = 10 * 1024        // 10KB
	rateMax     = 5                // 每个 IP
	rateWindow  = 60 * time.Second // 限流窗口
	upstreamTTL = 8 * time.Second  // 调用企微的超时
)

var (
	webhook       = os.Getenv("WECOM_WEBHOOK_URL")
	allowedOrigin = os.Getenv("ALLOWED_ORIGIN") // 留空=同域反代，不发 CORS 头
	cnLoc         = loadCNLoc()
	httpClient    = &http.Client{Timeout: upstreamTTL}
)

func loadCNLoc() *time.Location {
	if loc, err := time.LoadLocation("Asia/Shanghai"); err == nil {
		return loc
	}
	return time.FixedZone("CST", 8*3600) // tzdata 缺失时兜底 UTC+8
}

// —— 内存级限流（单进程足够；多实例可换 Redis）——
type rateRec struct {
	count   int
	resetAt time.Time
}

var (
	mu   sync.Mutex
	hits = map[string]*rateRec{}
)

func rateLimited(ip string) bool {
	now := time.Now()
	mu.Lock()
	defer mu.Unlock()
	rec, ok := hits[ip]
	if !ok || now.After(rec.resetAt) {
		hits[ip] = &rateRec{count: 1, resetAt: now.Add(rateWindow)}
		return false
	}
	rec.count++
	return rec.count > rateMax
}

func gcLoop() {
	for range time.Tick(rateWindow) {
		now := time.Now()
		mu.Lock()
		for ip, rec := range hits {
			if now.After(rec.resetAt) {
				delete(hits, ip)
			}
		}
		mu.Unlock()
	}
}

// 去控制字符/换行/制表，折叠空白，按「字符数」截断（避免切坏多字节 UTF-8）
func clean(s string, max int) string {
	var b strings.Builder
	lastSpace := false
	for _, r := range s {
		if r < 0x20 || r == 0x7f || r == ' ' || r == '\t' || r == '\n' || r == '\r' {
			if !lastSpace {
				b.WriteRune(' ')
				lastSpace = true
			}
			continue
		}
		b.WriteRune(r)
		lastSpace = false
	}
	out := strings.TrimSpace(b.String())
	rs := []rune(out)
	if len(rs) > max {
		rs = rs[:max]
	}
	return string(rs)
}

type payload struct {
	Name    string `json:"name"`
	Contact string `json:"contact"`
	Company string `json:"company"`
	Budget  string `json:"budget"`
	Need    string `json:"need"`
	Website string `json:"website"` // 蜜罐
}

func writeJSON(w http.ResponseWriter, status int, obj any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(obj)
}

func setCORS(w http.ResponseWriter) {
	if allowedOrigin == "" {
		return
	}
	h := w.Header()
	h.Set("Access-Control-Allow-Origin", allowedOrigin)
	h.Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	h.Set("Access-Control-Allow-Headers", "Content-Type")
	h.Set("Access-Control-Max-Age", "86400")
}

func clientIP(r *http.Request) string {
	if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
		return strings.TrimSpace(strings.Split(xff, ",")[0])
	}
	if host, _, err := net.SplitHostPort(r.RemoteAddr); err == nil {
		return host
	}
	return r.RemoteAddr
}

func pushToWecom(ctx context.Context, p payload) error {
	now := time.Now().In(cnLoc).Format("2006-01-02 15:04")
	company := p.Company
	if company == "" {
		company = "—"
	}
	budget := p.Budget
	if budget == "" {
		budget = "暂未确定"
	}
	content := strings.Join([]string{
		"## 🔔 官网新线索",
		">**称呼**：<font color=\"info\">" + p.Name + "</font>",
		">**电话/微信**：<font color=\"info\">" + p.Contact + "</font>",
		">**公司**：" + company,
		">**预算**：" + budget,
		">**需求**：" + p.Need,
		">**来源**：官网联系表单 · " + now,
	}, "\n")

	body, _ := json.Marshal(map[string]any{
		"msgtype":  "markdown",
		"markdown": map[string]string{"content": content},
	})
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, webhook, bytes.NewReader(body))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := httpClient.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	var res struct {
		ErrCode int    `json:"errcode"`
		ErrMsg  string `json:"errmsg"`
	}
	_ = json.NewDecoder(resp.Body).Decode(&res)
	if resp.StatusCode != http.StatusOK || res.ErrCode != 0 {
		return &upstreamError{status: resp.StatusCode, code: res.ErrCode, msg: res.ErrMsg}
	}
	return nil
}

type upstreamError struct {
	status, code int
	msg          string
}

func (e *upstreamError) Error() string {
	return "wecom upstream error: http=" + http.StatusText(e.status) + " errmsg=" + e.msg
}

func handleContact(w http.ResponseWriter, r *http.Request) {
	setCORS(w)
	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusNoContent)
		return
	}
	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusNotFound, map[string]any{"ok": false, "error": "not found"})
		return
	}
	if webhook == "" {
		writeJSON(w, http.StatusInternalServerError, map[string]any{"ok": false, "error": "server not configured"})
		return
	}
	if rateLimited(clientIP(r)) {
		writeJSON(w, http.StatusTooManyRequests, map[string]any{"ok": false, "error": "请求过于频繁，请稍后再试"})
		return
	}

	raw, err := io.ReadAll(io.LimitReader(r.Body, maxBody+1))
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"ok": false, "error": "read error"})
		return
	}
	if len(raw) > maxBody {
		writeJSON(w, http.StatusRequestEntityTooLarge, map[string]any{"ok": false, "error": "payload too large"})
		return
	}

	var in payload
	if err := json.Unmarshal(raw, &in); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"ok": false, "error": "invalid json"})
		return
	}

	// 蜜罐命中：假装成功、不转发
	if clean(in.Website, 200) != "" {
		writeJSON(w, http.StatusOK, map[string]any{"ok": true})
		return
	}

	p := payload{
		Name:    clean(in.Name, 50),
		Contact: clean(in.Contact, 100),
		Company: clean(in.Company, 100),
		Budget:  clean(in.Budget, 30),
		Need:    clean(in.Need, 1000),
	}
	if p.Name == "" || p.Contact == "" || p.Need == "" {
		writeJSON(w, http.StatusBadRequest, map[string]any{"ok": false, "error": "请填写称呼、联系方式与需求"})
		return
	}

	if err := pushToWecom(r.Context(), p); err != nil {
		log.Printf("推送失败: %v", err)
		writeJSON(w, http.StatusBadGateway, map[string]any{"ok": false, "error": "upstream error"})
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"ok": true})
}

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8787"
	}
	if webhook == "" {
		log.Println("⚠️ 未设置 WECOM_WEBHOOK_URL，所有请求将返回 500。请配置后重启。")
	}
	go gcLoop()

	mux := http.NewServeMux()
	// 兼容反代是否带 /api 前缀
	mux.HandleFunc("/api/contact", handleContact)
	mux.HandleFunc("/contact", handleContact)
	mux.HandleFunc("/healthz", func(w http.ResponseWriter, _ *http.Request) { _, _ = w.Write([]byte("ok")) })

	srv := &http.Server{
		Addr:              "127.0.0.1:" + port,
		Handler:           mux,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
	}
	log.Printf("contact-webhook listening on %s (webhook %s)", srv.Addr, ternary(webhook != "", "已配置", "未配置"))
	log.Fatal(srv.ListenAndServe())
}

func ternary(cond bool, a, b string) string {
	if cond {
		return a
	}
	return b
}
