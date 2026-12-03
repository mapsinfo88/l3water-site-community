<script setup lang="ts">
import { ref } from "vue";
import { siteConfig } from "../../../site.config.mts";

const copied = ref(false);

async function copyGroup() {
  try {
    await navigator.clipboard.writeText(siteConfig.qqGroup);
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 2000);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <aside class="qq-group-box">
    <div class="qq-head">
      <span class="qq-title">技术交流群</span>
      <span class="qq-name">{{ siteConfig.qqGroupName }}</span>
    </div>
    <p class="qq-body">
      群号 <code>{{ siteConfig.qqGroup }}</code>，加群请注明来意与使用场景。
    </p>
    <button class="qq-copy" type="button" @click="copyGroup">
      {{ copied ? "已复制" : "复制群号" }}
    </button>
  </aside>
</template>

<style scoped>
.qq-group-box {
  margin: 24px 0;
  padding: 16px 20px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.qq-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.qq-title {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
.qq-name {
  font-weight: 500;
}
.qq-body {
  margin: 0 0 12px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.qq-body code {
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 600;
}
.qq-copy {
  cursor: pointer;
  padding: 6px 14px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  transition: opacity 0.2s;
}
.qq-copy:hover {
  opacity: 0.8;
}
</style>
