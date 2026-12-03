# L3Water 公开站

L3Water 社区版的官网与技术社区。VitePress 静态站，零后端，由 GitHub Actions 自动构建并部署到 GitHub Pages。

## 链接

| 资源 | 地址 |
|---|---|
| 站点 | https://mapsinfo88.github.io/l3water-site-community/ |
| 后端源码 | https://github.com/mapsinfo88/l3water-community |
| 前端源码 | https://github.com/mapsinfo88/l3-web-community |
| 社区讨论 | https://github.com/mapsinfo88/l3water-site-community/discussions |
| 安全问题 | security@mapsinfo.net（请勿公开提交漏洞细节） |
| 商务合作 | contract@mapsinfo.net |

## 本地运行

```bash
npm install
npm run dev        # http://localhost:5173
npm run scan       # 内容红线扫描（贡献前必跑）
npm run build      # 产出 .vitepress/dist
```

## 内容红线

`npm run scan` 会检查口令、内网 IP、连接串、真实库表名、私有安装器路径等 8 类内容，命中即失败。写文章和页面前先读 `community/contributing.md` 的"抽象化三层法"。

## 部署

push 到 main 后 `.github/workflows/site.yml` 自动构建并部署到 GitHub Pages。

## 目录说明

```
site.config.mts        全站占位配置（只改这里）
.vitepress/config.mts  导航与侧边栏
.vitepress/theme/      评论、订阅、工具卡片组件
guide/                 文档
api/                   API 契约说明
tools/                 四个纯前端工具
blog/                  技术文章
community/             社区规则、贡献指南、指标
business/ about/       商业版与关于
public/templates/      可下载模板
scripts/scan-site-leaks.mjs  内容红线门禁
```

## 许可

站点内容随 L3Water 社区版口径发布；源码许可见各源码仓的 LICENSE 与 THIRD-PARTY-NOTICES。
