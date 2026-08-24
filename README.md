# Bubble Lab

为 ChatGPT 和 DeepSeek 用户消息提供一套完整设计的聊天气泡皮肤。

## 功能

- 单一签名皮肤 `Sorbet`
- 固定珊瑚色气泡和非对称圆角
- 仅提供启用开关，不开放外观配置
- 仅修改用户消息，不影响 AI 消息、代码块、输入框和操作按钮
- 不使用阴影或发光效果

## 开发

```bash
npm install
npm run dev
```

在 Chrome 扩展管理页加载 `.output/chrome-mv3-dev`。

## 结构

- `skins/sorbet.ts`：Sorbet 气泡的完整设计
- `skins/index.ts`：当前启用的皮肤入口
- `utils/bubble-settings.ts`：启用状态存储
- `entrypoints/content/`：内容脚本入口、站点适配、气泡标记与皮肤注入
- `entrypoints/content/adapters/`：每个聊天网站一个独立适配器
- `entrypoints/popup/`：配置界面
