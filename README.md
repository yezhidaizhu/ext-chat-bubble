# Bubble Lab for ChatGPT

为 ChatGPT 用户消息提供完整设计的聊天气泡皮肤。

## 功能

- 首套签名皮肤 `Sorbet`
- 固定珊瑚色气泡和非对称圆角
- 内置透明 SVG，不依赖外部素材
- 仅修改用户消息，不影响 AI 消息、代码块、输入框和操作按钮
- 不使用阴影或发光效果

## 开发

```bash
npm install
npm run dev
```

在 Chrome 扩展管理页加载 `.output/chrome-mv3-dev`。

## 结构

- `utils/bubble-theme.ts`：主题配置、预设和 SVG 装饰
- `utils/site-adapters.ts`：网站 DOM 适配配置
- `entrypoints/content.ts`：ChatGPT DOM 适配与样式注入
- `entrypoints/popup/`：配置界面
