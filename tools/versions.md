# 版本查询

输入版本号，查看该版本的变更摘要与升级注意。数据来自公开仓的 `CHANGELOG`，本站只读展示。

<div class="ver-wrap">
  <input v-model="q" placeholder="输入版本号，如 0.8" class="ver-input" />
  <p v-if="filtered.length === 0" class="ver-empty">没有匹配的版本。可试试 "0.8" 或留空看全部。</p>
  <div v-for="v in filtered" :key="v.version" class="ver-item">
    <div class="ver-head">
      <span class="ver-tag">{{ v.version }}</span>
      <span class="ver-date">{{ v.date }}</span>
      <span v-if="v.tag" class="ver-flag">{{ v.tag }}</span>
    </div>
    <p>{{ v.summary }}</p>
    <p v-if="v.note" class="ver-note">升级注意：{{ v.note }}</p>
  </div>
</div>

<script setup>
import { ref, computed } from 'vue'
const q = ref('')
const releases = [
  { version: '0.8.2', date: '2026-11-14', tag: '当前', summary: '事件审计与附件、报警受理分页；工单补批次号与接单人过滤。', note: '写鉴权规则随本版生效，升级后需重新核对角色授权。' },
  { version: '0.8.0', date: '2026-11-04', tag: '里程碑', summary: '并入系统管理、流程管理、绩效分析与设施维护；统一网关入口。', note: '菜单顶层改由服务端下发，升级前请备份既有菜单配置。' },
  { version: '0.7.0', date: '2026-10-30', tag: '', summary: '前端契约收口，整段接口前缀交给网关；身份改为 Bearer 令牌。', note: '旧直连调用方需迁移到网关。' }
]
const filtered = computed(() => {
  const key = q.value.trim()
  return key ? releases.filter(r => r.version.includes(key)) : releases
})
</script>

<style scoped>
.ver-wrap { margin: 20px 0; }
.ver-input { width: 100%; max-width: 320px; padding: 9px 12px; border: 1px solid var(--vp-c-divider); border-radius: 6px; background: var(--vp-c-bg); color: var(--vp-c-text-1); }
.ver-empty { color: var(--vp-c-text-2); font-size: 14px; }
.ver-item { padding: 16px 0; border-bottom: 1px solid var(--vp-c-divider); }
.ver-head { display: flex; align-items: center; gap: 10px; }
.ver-tag { font-weight: 500; font-size: 16px; }
.ver-date { color: var(--vp-c-text-3); font-size: 13px; }
.ver-flag { font-size: 11px; padding: 2px 8px; border-radius: 10px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.ver-item p { margin: 8px 0 0; color: var(--vp-c-text-2); font-size: 14px; }
.ver-note { color: var(--vp-c-warning-1) !important; }
</style>

<SubscribeBox />
