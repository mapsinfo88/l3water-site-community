# API 契约

平台的接口定义放在公开仓 `contracts/` 目录，采用 OpenAPI 3 描述，是前后端共同遵循的真源。

## 使用方式

```bash
# 查看全部契约
ls contracts/*.openapi.yaml

# 前端从契约生成类型
pnpm contract:gen

# 校验实现与契约是否一致
pnpm contract:check
```

## 约定

| 项 | 约定 |
|---|---|
| 前缀 | 全部接口挂在 `/vdms/**`，由网关统一路由 |
| 认证 | `Authorization: Bearer <token>`，不依赖 cookie |
| 信封 | `{ code, msg, data }`，`code = 0` 表示成功 |
| 分页 | `page` 从 1 开始，`pageSize` 有上限，越界自动收敛 |
| 错误 | 业务错误返回 `code != 0`，HTTP 状态保持 200；认证失败返回 401 |
| 兼容 | 同一接口保留 `.do` / `.mvc` 别名，便于既有调用方迁移 |

## 领域划分

| 契约 | 覆盖 |
|---|---|
| `dispatch.openapi.yaml` | 事件、工单、报警、附件、审计 |
| `gis.openapi.yaml` | 图层、底图、空间查询 |
| `mobile.openapi.yaml` | 移动任务与上报 |
| `system.openapi.yaml` | 组织、角色、菜单、字典 |
| `monitor.openapi.yaml` | 实时数据、曲线、统计 |

具体字段与示例以 YAML 原文为准，本站不复刻，避免出现两处定义不一致。

<SubscribeBox />
<CommentBox />
