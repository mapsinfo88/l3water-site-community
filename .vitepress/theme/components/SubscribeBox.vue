<script setup lang="ts">
import { siteConfig, discussionsUrl } from "../../../site.config.mts";
</script>

<template>
  <aside class="subscribe-box">
    <div class="title">订阅更新</div>
    <p v-if="siteConfig.subscribeUrl">
      每周一篇技术文章，每月一份版本摘要。
      <a :href="siteConfig.subscribeUrl" target="_blank" rel="noreferrer">订阅邮件 →</a>
    </p>
    <p v-else>
      订阅功能待配置。也可
      <a :href="discussionsUrl" target="_blank" rel="noreferrer">Watch GitHub Discussions</a>
      获取更新提醒。
    </p>
  </aside>
</template>

<style scoped>
.subscribe-box {
  margin: 24px 0;
  padding: 16px 20px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.title {
  font-weight: 500;
  margin-bottom: 6px;
}
.subscribe-box p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
</style>
