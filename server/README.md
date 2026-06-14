# 联系表单 → 企业微信群机器人 转发服务

官网联系表单的后端：接收 `POST /api/contact`，校验 + 防刷后，把线索推送到**企业微信群机器人**。
Go 标准库实现，零依赖，编译成单个静态二进制，常驻内存约 5–15MB。

```
表单(前端) ──POST /api/contact──▶ Nginx ──反代──▶ contact-webhook(127.0.0.1:8787) ──▶ 企业微信群机器人
```

webhook 密钥只存在服务端环境变量 `WECOM_WEBHOOK_URL`，**绝不进前端代码**。

---

## 1. 先拿到企业微信群机器人 webhook

在要接收线索的企业微信群里：右上角 `···` → **群机器人** → **添加** → 复制 webhook 地址，形如：

```
https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxxxxxxx-xxxx-xxxx
```

这个地址即密钥，妥善保管。

## 2. 编译

本机（macOS/开发）：

```bash
cd server
go build -o contact-webhook .
```

部署到 Linux 服务器（在本机交叉编译，免在服务器装 Go）：

```bash
cd server
GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -o contact-webhook-linux .
# arm64 服务器用：GOOS=linux GOARCH=arm64 ...
```

把生成的二进制传到服务器（如 `/opt/quguonet/contact-webhook`）。

## 3. 环境变量

| 变量 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `WECOM_WEBHOOK_URL` | ✅ | — | 企业微信群机器人 webhook 完整地址 |
| `PORT` | | `8787` | 监听端口（仅绑定 127.0.0.1） |
| `ALLOWED_ORIGIN` | | 空 | 同域反代时留空；跨域调用时填 `https://quguonet.com` |

内置防护：必填校验、字段长度上限、蜜罐字段 `website`、单 IP 限流（60 秒 5 次）、请求体上限 10KB、调用企微 8 秒超时。

## 4. 用 systemd 常驻

`/etc/systemd/system/contact-webhook.service`：

```ini
[Unit]
Description=Quguonet contact form -> WeCom webhook
After=network.target

[Service]
Type=simple
ExecStart=/opt/quguonet/contact-webhook
Environment=WECOM_WEBHOOK_URL=https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=你的key
Environment=PORT=8787
Restart=always
RestartSec=3
# 加固
DynamicUser=yes
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now contact-webhook
sudo systemctl status contact-webhook
curl -s http://127.0.0.1:8787/healthz   # 应返回 ok
```

> 提示：把 key 写进 unit 文件时，注意文件权限（`chmod 600`），或改用 `EnvironmentFile=/etc/quguonet/contact.env` 把密钥单独放一个 600 权限的文件。

## 5. Nginx 反代

在站点 server 块里加（静态站正常 `root` 指向 `dist/`，仅把 `/api/contact` 反代到本服务）：

```nginx
location = /api/contact {
    proxy_pass http://127.0.0.1:8787/api/contact;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Real-IP $remote_addr;
}
```

`reload` Nginx 后，官网表单即走真实接口；失败时前端会自动兜底为邮件草稿。

## 6. 自测

```bash
# 正常（应 200 {"ok":true}，群里收到一条线索）
curl -X POST http://127.0.0.1:8787/api/contact -H 'Content-Type: application/json' \
  -d '{"name":"测试","contact":"13800000000","need":"想做一个 AI Agent"}'
```
