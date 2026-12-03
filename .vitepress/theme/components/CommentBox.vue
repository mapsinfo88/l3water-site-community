<script setup lang="ts">
import { onMounted, ref } from "vue";
import { siteConfig, discussionsUrl } from "../../../site.config.mts";

const ready = ref(false);
const enabled = ref(Boolean(siteConfig.giscusRepoId && siteConfig.giscusCategoryId));
const notice = enabled.value
  ? ""
  : "评论尚未启用：在 site.config.mts 填 giscusRepoId / giscusCategoryId 后重新构建。";

onMounted(() => {
  if (!enabled.value) return;
  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.setAttribute("data-repo", `${siteConfig.githubOrg}/${siteConfig.githubRepo}`);
  script.setAttribute("data-repo-id", siteConfig.giscusRepoId!);
  script.setAttribute("data-category", siteConfig.giscusCategory);
  script.setAttribute("data-category-id", siteConfig.giscusCategoryId!);
  script.setAttribute("data-mapping", "pathname");
  script.setAttribute("data-reactions-enabled", "1");
  script.setAttribute("data-emit-metadata", "0");
  script.setAttribute("data-theme", siteConfig.giscusTheme);
  script.setAttribute("data-lang", "zh-CN");
  script.crossOrigin = "anonymous";
  script.async = true;
  script.onload = () => (ready.value = true);
  document.body.appendChild(script);
});
</script>

<template>
  <section class="comment-box">
    <h2>讨论</h2>
    <p v-if="!enabled" class="hint">{{ notice }}</p>
    <p v-else-if="!ready" class="hint">正在加载评论…</p>
    <p class="hint">
      也可以直接在
      <a :href="discussionsUrl" target="_blank" rel="noreferrer">GitHub Discussions</a>
      提问（GitHub 账号即可）。
    </p>
    <div id="giscus-thread" />
  </section>
</template>

<style scoped>
.comment-box {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider);
}
.comment-box h2 {
  margin-top: 0;
}
.hint {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
</style>
