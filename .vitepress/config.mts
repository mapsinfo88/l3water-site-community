import { defineConfig } from "vitepress";
import { siteConfig, repoUrl, canonicalBase } from "../site.config.mts";

const title = siteConfig.product;

export default defineConfig({
  base: `/${siteConfig.githubRepo}/`,
  title,
  description: `${title} — 开源内核、私有化部署、现场交付`,
  lang: "zh-CN",
  srcExclude: ["README.md"],
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: true,
  head: [
    ["meta", { name: "theme-color", content: "#185fa5" }],
    ["link", { rel: "canonical", href: canonicalBase }]
  ],
  themeConfig: {
    logo: "/logo.svg",
    nav: [
      { text: "功能", link: "/features/" },
      { text: "文档", link: "/guide/" },
      { text: "API", link: "/api/" },
      { text: "在线工具", link: "/tools/" },
      { text: "技术博客", link: "/blog/" },
      { text: "社区", link: "/community/" },
      { text: "商业版", link: "/business/" },
      { text: "关于", link: "/about/" }
    ],
    sidebar: {
      "/features/": [
        { text: "功能总览", link: "/features/" },
        { text: "事件工作台", link: "/features/events" },
        { text: "任务工作台", link: "/features/workorders" },
        { text: "报警受理", link: "/features/alarm" },
        { text: "空间一张图", link: "/features/gis" },
        { text: "常见问题", link: "/features/faq" }
      ],
      "/guide/": [
        { text: "快速开始", link: "/guide/" },
        { text: "架构说明", link: "/guide/architecture" },
        { text: "模块指南", link: "/guide/modules" }
      ],
      "/tools/": [
        { text: "工具总览", link: "/tools/" },
        { text: "配置生成器", link: "/tools/config-generator" },
        { text: "版本查询", link: "/tools/versions" },
        { text: "模板下载", link: "/tools/templates" },
        { text: "在线体验", link: "/tools/demo" }
      ],
      "/blog/": [
        { text: "文章索引", link: "/blog/" },
        { text: "400 个 SQL 与 ORM 之辩", link: "/blog/sql-without-orm" },
        { text: "41 个验收脚本", link: "/blog/acceptance-scripts" },
        { text: "前后端契约解耦", link: "/blog/frontend-contract" },
        { text: "多数据源一致性", link: "/blog/multi-datasource" },
        { text: "无 Maven 的 JDK17 直编", link: "/blog/jdk17-direct-compile" },
        { text: "事件工作台的口径重建", link: "/blog/event-workbench" },
        { text: "本地底图零在线依赖", link: "/blog/local-basemap" },
        { text: "把差异下沉到配置层", link: "/blog/config-driven" }
      ],
      "/community/": [
        { text: "社区首页", link: "/community/" },
        { text: "社区规则", link: "/community/rules" },
        { text: "贡献指南", link: "/community/contributing" },
        { text: "运营指标", link: "/community/metrics" }
      ]
    },
    socialLinks: [{ icon: "github", link: repoUrl }],
    footer: {
      message: `源码开放 · BSL 1.1（3 年后转 Apache-2.0） · ${siteConfig.company}`,
      copyright: `© 2026 ${siteConfig.company}`
    },
    search: { provider: "local" },
    editLink: {
      pattern: `${repoUrl}/edit/${siteConfig.branch}/site/:path`,
      text: "在 GitHub 上编辑此页"
    },
    docFooter: { prev: "上一篇", next: "下一篇" },
    outline: { label: "本页目录" },
    lastUpdatedText: "最后更新"
  }
});
