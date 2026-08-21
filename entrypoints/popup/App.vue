<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue';
import { browser } from 'wxt/browser';
import {
  cloneSettings,
  DEFAULT_SETTINGS,
  normalizeSettings,
  SETTINGS_STORAGE_KEY,
  SIGNATURE_SKIN,
} from '@/utils/bubble-theme';

const settings = ref(cloneSettings(DEFAULT_SETTINGS));
const ready = ref(false);
const saved = ref(false);

const signatureStyle = {
  '--fold-surface': SIGNATURE_SKIN.surface,
  '--fold-ink': SIGNATURE_SKIN.text,
  '--fold-border': SIGNATURE_SKIN.border,
};

onMounted(async () => {
  const stored = await browser.storage.local.get(SETTINGS_STORAGE_KEY);
  settings.value = normalizeSettings(stored[SETTINGS_STORAGE_KEY]);
  ready.value = true;
});

watch(
  () => settings.value.enabled,
  async () => {
    if (!ready.value) return;
    saved.value = false;
    await browser.storage.local.set({ [SETTINGS_STORAGE_KEY]: normalizeSettings(settings.value) });
    saved.value = true;
  },
);
</script>

<template>
  <main class="panel">
    <header class="topbar">
      <div class="brand">
        <img src="/icon/48.png" alt="" width="36" height="36" />
        <div>
          <h1>Bubble Lab</h1>
          <p>Signature 01</p>
        </div>
      </div>

      <label class="switch">
        <input v-model="settings.enabled" type="checkbox" />
        <span class="switch-track" aria-hidden="true"><span></span></span>
        <span class="sr-only">启用 Sorbet 皮肤</span>
      </label>
    </header>

    <section class="showcase" aria-label="Sorbet 皮肤预览">
      <div class="showcase-heading">
        <span>Sorbet</span>
        <span :class="['state', { active: settings.enabled }]">
          {{ settings.enabled ? 'ACTIVE' : 'PAUSED' }}
        </span>
      </div>

      <div class="conversation">
        <p class="assistant-message">今天想留下些什么？</p>
        <p class="signature-bubble" :style="signatureStyle">
          今天的想法有点甜，但不需要太吵。
        </p>
      </div>
    </section>

    <footer>
      <div class="palette" aria-label="皮肤配色">
        <i :style="{ background: SIGNATURE_SKIN.surface }"></i>
        <i :style="{ background: SIGNATURE_SKIN.accent }"></i>
        <i :style="{ background: SIGNATURE_SKIN.text }"></i>
      </div>
      <span aria-live="polite">{{ saved ? '已保存' : 'SORBET / 01' }}</span>
    </footer>
  </main>
</template>
