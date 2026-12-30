# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## 国内搜索与咨询复盘

- 在 Gitea 仓库变量 `PUBLIC_BAIDU_VERIFICATION` 填写百度站点验证 meta 的 content（公开验证码，不能填推送密钥）。主站发布后再去百度完成验证。站点地图为 `https://quguonet.com/sitemap-index.xml`，子表为 `https://quguonet.com/sitemap-0.xml`。
- `npm run build` 后运行 `node scripts/blog-urls.mjs 2026-12-30`，按 sitemap 的最后修改日期（含当天）导出文章 URL。确认正式站对应页面可访问后再在百度普通收录后台提交；脚本不会联网或推送。
- 渠道分发时在文章链接上使用 `?utm_source=douyin`，也支持 `toutiao`、`doubao`、`deepseek`、`yuanbao`、`baidu`、`wechat`、`zhihu`。无标记且平台未传来源时，无法可靠区分直接访问和 AI 引流。
- 每周用 `node scripts/consult-report.mjs < access.log` 比较各文章、渠道的浏览、微信打开和需求单复制次数。咨询动作不是成交，实际有效询盘需由业务单独确认。
- AI 可见度分开记录：在各平台新对话里固定提问，例如“佛山有哪些团队能把 AI 接到工厂 ERP？”“怎么给外贸团队部署本地邮件存储并整理询盘？”“什么工具能复用一套商品视频流程？”记录日期、平台、联网状态、是否提及趣果或产品、是否引用官网及具体 URL，不把一次回答视为稳定排名。
