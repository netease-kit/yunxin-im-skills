# Electron UIKit 接入与 Demo 验证

需要现成会话列表、聊天和通讯录时读取本页面。底层 Electron SDK 的最小 Demo 与生命周期示例见 [SDK 接入](../../../sdk/reference/node/integration.md)。

## 官方入口

- [UIKit 源码](https://github.com/netease-kit/nim-uikit-electron)
- [集成文档](https://doc.yunxin.163.com/messaging-uikit/guide/DM1NjMzNjA?platform=electron)
- [现有初始化参考](initialization.md)、[自定义消息](send_custom_message.md)、[账号切换](switch_account_login.md)

## 运行完整示例

```bash
git clone https://github.com/netease-kit/nim-uikit-electron.git
cd nim-uikit-electron
npm install
npm run dev
```

当前仓库支持在登录表单里填写 AppKey、account、token。也可把 `.env.example` 复制为 `.env` 后配置 `VITE_NIM_APP_KEY`、`VITE_NIM_ACCOUNT`、`VITE_NIM_TOKEN`。前端环境变量会进入客户端产物，仅用于测试账号，App Secret 保留在服务端。

以本次 checkout 的 `package.json`、锁文件和 README 为准，保留安装的版本组合。示例当前依赖 `node-nim`，进入 SDK 层查询时读取 `framework=node` 的参考文档。

## 集成与验证

复用项目中的 `NEUIKit` 与 `NEUIKitBridge` 结构，在主进程注册相应 IPC 处理器，在 UI 侧调用该版本的 `initIMUIKit`。具体导出、路径和顺序使用 [现有初始化参考](initialization.md) 并对照源码。业务已经初始化 SDK 时复用同一实例。

在 Windows / macOS 对应开发环境确认登录页、会话列表和聊天窗口可见，再通过 A、B 两个测试账号完成文本双向收发、未读更新、退出与重登。打包后重复执行，验证原生 SDK 架构、文件和 ASAR 规则。

Electron 编译鸿蒙属于另一种桌面产物，按仓库 `build:ohos`、构建配置和签名指引单独验证。
