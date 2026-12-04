# 快速开始

本页只演示**社区版**：功能完整，但使用虚构示例数据，不含生产部署所需的数据库基线与安装工具。

## 前置条件

| 项 | 要求 |
|---|---|
| JDK | 17 及以上 |
| 数据库 | MySQL 8.0（示例脚本随仓库提供） |
| Node.js | 20+（仅前端需要） |
| 网络 | 离线可用，不依赖在线瓦片或 CDN |

## 四步跑起来

```bash
# 1. 取源码（G3 发布后填真实 tag；当前为占位，不提供 404 链接）
git clone https://github.com/mapsinfo88/l3water-community.git
git clone https://github.com/mapsinfo88/l3-web-community.git

# 2. 建示例库（虚构表与数据，仅用于演示）
mysql -u root -p < l3water-community/db/example/schema.sql
mysql -u root -p < l3water-community/db/example/seed.sql

# 3. 启动一个后端服务做验证
cd l3water-community
bash scripts/run-l3-svc.sh dispatch 8187

# 4. 启动前端
cd ../l3-web-community
pnpm install
pnpm dev
```

打开 `http://localhost:5273`，使用示例账号登录即可。

## 你现在能看到什么

- **事件工作台**：待立案 / 已立案两套列集，来源筛选，立案弹窗，无坐标时的地图补录小窗；
- **任务工作台**：六类工单列表与详情，主键不在列表展示；
- **报警受理**：按时间窗查询、状态筛选、转事件；
- **地图**：本地底图，零在线瓦片请求。

## 常见问题

**Q：为什么列表能看到数据，但立案后状态没变？**
示例库是同一套库，不会出现这个问题。如果接了自己的库，请检查读写是否指向同一数据源——这是多数据源接入最常见的坑，[这篇博客](/blog/multi-datasource)有分析。

**Q：为什么没有安装包？**
社区版用于评估与学习，不提供生产安装器。生产部署见[商业版说明](/business/)。

**Q：能改源码吗？**
可以。BSL 1.1 明确允许修改，也允许把修改结果作为自有应用的一部分分发（L3Water 非主要价值）。不允许的是把 L3Water 作为主要价值的托管服务，或把与商业版功能实质重叠的独立产品对外销售。完整条款见公开仓 `LICENSE`。

<SubscribeBox />
<CommentBox />
