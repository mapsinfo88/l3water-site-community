<script setup lang="ts">
defineProps<{ title: string; desc: string; link: string; badge?: string }>();
</script>

<template>
  <a class="tool-card" :href="link">
    <div class="tool-head">
      <span class="tool-title">{{ title }}</span>
      <span v-if="badge" class="tool-badge">{{ badge }}</span>
    </div>
    <p>{{ desc }}</p>
    <span class="tool-more">打开 →</span>
  </a>
</template>

<style scoped>
.tool-card {
  display: block;
  padding: 18px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  margin-bottom: 14px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: border-color 0.2s, transform 0.2s;
}
.tool-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}
.tool-head {
  display: flex;
  align-items: center;
  gap: 10px;
}
.tool-title {
  font-weight: 500;
  font-size: 16px;
}
.tool-badge {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.tool-card p {
  margin: 8px 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.tool-more {
  font-size: 13px;
  color: var(--vp-c-brand-1);
}
</style>
