import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  manifest: {
    name: 'Bubble Lab for ChatGPT',
    description: 'Configurable message bubble skins for ChatGPT.',
    permissions: ['storage'],
    action: {
      default_title: 'Bubble Lab for ChatGPT',
    },
  },
});
