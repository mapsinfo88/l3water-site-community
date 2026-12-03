/**
 * 全站占位配置：只需要改这一个文件。
 * 仓库名、公司名、域名、Giscus 类别 ID 都在这里集中管理。
 */
export const siteConfig = {
  /** 公司/组织正式名称（页脚、关于页、版权） */
  company: "北京迈普思科技有限公司",
  /** 产品名 */
  product: "L3Water",
  /** 公开仓所在 GitHub 组织或用户（用于 Pages 地址、editLink、Giscus）
   *  2026-12-02 P1：mapsinfo88；与私有源码仓同组织，但公开仓名带 -community 后缀 */
  githubOrg: "mapsinfo88",
  /** 公开仓名（P1：社区版公开站仓；私有 l3water 仓保持原名不动） */
  githubRepo: "l3water-site-community",
  /** 主分支 */
  branch: "main",
  /** 官网域名：备案暂缓，G3 前留空，canonical 回退到 pagesBase。
   *  备案通过后填回真实域名，并同步 public/robots.txt 与 VitePress canonical */
  domain: "",
  /** GitHub Pages 默认地址（G3 前唯一对外基址；canonical/sitemap/editLink 共用） */
  pagesBase: "https://mapsinfo88.github.io/l3water-site-community/",
  /** Giscus 的 category 名称（Discussions 里建一个 General 分类） */
  giscusCategory: "General",
  /** 下面两项从 https://giscus.app 根据仓库生成，填好后评论自动启用；留空则不加载 */
  giscusRepoId: "",
  giscusCategoryId: "",
  /** Giscus 主题：light / dark / preferred_color_scheme */
  giscusTheme: "light",
  /** 技术交流群：群号与群名称，社区页/关于页共用 */
  qqGroup: "689525760",
  qqGroupName: "l3water智慧水务技术交流群",
  /** 订阅入口：拿到 Buttondown/Mailchimp 链接后替换；为空时显示 GitHub Watch 引导 */
  subscribeUrl: "",
  /** 商业联系方式：邮箱或表单地址 */
  contactEmail: "contract@mapsinfo.net",
  /** 安全反馈邮箱（2026-12-02 已确认）：对应 SECURITY.md */
  securityEmail: "security@mapsinfo.net"
};

export const repoUrl = `https://github.com/${siteConfig.githubOrg}/${siteConfig.githubRepo}`;
export const discussionsUrl = `${repoUrl}/discussions`;
export const contactEmail = siteConfig.contactEmail;
export const securityEmail = siteConfig.securityEmail;
/** canonical 基址：备案暂缓期间回退到 pagesBase */
export const canonicalBase = siteConfig.domain
  ? `https://${siteConfig.domain}/`
  : siteConfig.pagesBase;
