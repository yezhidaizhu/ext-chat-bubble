import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  manifest: {
    name: 'Bubble Lab',
    description: 'A signature message bubble skin for ChatGPT and DeepSeek.',
    permissions: ['storage'],
    action: {
      default_title: 'Bubble Lab',
    },
  },
});
