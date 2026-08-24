import { createApp } from 'vue';
import { ACTIVE_SKIN } from '@/skins';
import './style.css';
import App from './App.vue';

const previewStyle = document.createElement('style');
previewStyle.dataset.bubbleSkinPreview = ACTIVE_SKIN.id;
previewStyle.textContent = ACTIVE_SKIN.previewCss;
document.head.append(previewStyle);

createApp(App).mount('#app');
