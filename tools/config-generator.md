<script setup>
import { ref, computed } from 'vue'

const host = ref('127.0.0.1')
const port = ref('3306')
const businessDb = ref('business')
const alarmDb = ref('alarm')
const user = ref('app')
const cors = ref('http://localhost:5273')
const secret = ref('')

const jdbc = (db) => 'jdbc:' + 'mysql://' + host.value + ':' + port.value + '/' + db + '?useUnicode=true&characterEncoding=UTF-8&useSSL=false&serverTimezone=Asia/Shanghai'

const output = computed(() => [
  '# L3Water 连接配置 — 由在线工具生成，请自行保管口令',
  'L3_DB_USER=' + user.value,
  'L3_DB_PWD=<在此填入口令，不要提交到版本库>',
  'L3_AUTH_DB_URL=' + jdbc(businessDb.value),
  'L3_DISPATCH_DB_URL=' + jdbc(businessDb.value),
  'L3_SYSTEM_DB_URL=' + jdbc(businessDb.value),
  'L3_ALARM_DB_URL=' + jdbc(alarmDb.value),
  'L3_ALARM_DB_USER=' + user.value,
  'L3_ALARM_DB_PWD=<在此填入口令>',
  'L3_CORS_ORIGINS=' + cors.value,
  'L3_JWT_SECRET=' + (secret.value || '<请生成一个 32 位以上随机字符串>')
].join('\n'))

const copied = ref(false)
async function copy() {
  try { await navigator.clipboard.writeText(output.value); copied.value = true; setTimeout(() => copied.value = false, 1500) } catch (e) { copied.value = false }
}
</script>

# 配置生成器

填几个参数，生成一套服务连接配置。所有计算都在你的浏览器里完成，**输入不会被上传**。

<div class="cfg-form">
  <label>数据库主机 <input v-model="host" placeholder="127.0.0.1" /></label>
  <label>端口 <input v-model="port" placeholder="3306" /></label>
  <label>业务库名 <input v-model="businessDb" placeholder="business" /></label>
  <label>报警库名 <input v-model="alarmDb" placeholder="alarm" /></label>
  <label>数据库账号 <input v-model="user" placeholder="app" /></label>
  <label>允许的前端来源 <input v-model="cors" placeholder="http://localhost:5273" /></label>
  <label>JWT 密钥 <input v-model="secret" type="password" placeholder="留空则显示占位符" /></label>
</div>

<button class="copy-btn" @click="copy">{{ copied ? '已复制' : '复制配置' }}</button>

<pre class="cfg-output">{{ output }}</pre>

::: warning
口令不会、也不应该写进配置文件提交到版本库。上面刻意留了占位符，请在内网环境里用密钥管理工具注入。JWT 密钥请每次部署重新生成。
:::

<style scoped>
.cfg-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin: 20px 0; }
.cfg-form label { display: flex; flex-direction: column; font-size: 13px; color: var(--vp-c-text-2); }
.cfg-form input { margin-top: 6px; padding: 8px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px; background: var(--vp-c-bg); color: var(--vp-c-text-1); }
.copy-btn { padding: 8px 18px; border: 0; border-radius: 6px; background: var(--vp-c-brand-1); color: #fff; cursor: pointer; }
.cfg-output { margin-top: 16px; padding: 16px; border-radius: 8px; background: var(--vp-c-bg-soft); overflow-x: auto; font-size: 13px; }
</style>

<SubscribeBox />
