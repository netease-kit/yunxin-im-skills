# Electron SDK 接入与验证

适用于 Electron 主进程 / Node.js 使用 `node-nim`。Electron 中的浏览器 SDK 工程应按其实际依赖选择 Web 路径，不能仅根据 `.vue` 文件判断。

## 官方入口

- [最小 SDK Demo](https://github.com/netease-im/nim-electron-quick-start)
- [集成 Electron SDK](https://doc.yunxin.163.com/messaging2/guide/DQ3OTM0MTM?platform=client)
- [SDK 仓库](https://github.com/netease-im/node-nim)
- [初始化](electron_initialization.md)、[登录登出](login_logout.md)、[消息收发](send_receive_message.md)
- [可复制的 SDK 示例](../../assets/electron/im-session.cjs)
- 需要完整聊天界面时读取 [Electron UIKit 接入](../../../uikit/reference/electron/integration.md)。

## 先运行官方最小 Demo

```bash
git clone https://github.com/netease-im/nim-electron-quick-start.git
cd nim-electron-quick-start
npm install
npm start
```

使用页面输入框填写测试 AppKey、accountId 和 token，依次执行 Init、Login。这个最小工程演示初始化、登录与登出，双向消息验证还需要加入下述消息代码或使用另一台已接入 IM 的客户端。运行环境以仓库当前 `package.json` 和 `node-nim` 对应版本为准。

## 加入自己的工程

安装 `node-nim`，将 [im-session.cjs](../../assets/electron/im-session.cjs) 复制到 Electron 主进程代码目录。

```javascript
const { connectIM } = require('./im-session.cjs')

// 在 app.whenReady() 后执行，凭据由业务登录流程提供。
const session = await connectIM({
  appKey: 'YOUR_APP_KEY',
  accountId: 'TEST_ACCOUNT_A',
  token: 'TEST_TOKEN_A',
  onMessages(messages) {
    // 可通过固定的 IPC 通道把需要展示的字段交给渲染进程。
  }
})

await session.sendText('YOUR_CONVERSATION_ID', 'Electron IM smoke check')
// 退出账号时调用，退出进程前再执行 session.uninit()。
await session.logout()
session.uninit()
```

代码使用 `new V2NIMClient()`。SDK 自 10.9.40 起不再自动提供全局 `v2`，不要继续复制 `const { v2 } = require('node-nim')` 的旧初始化方式。

`node-nim` 是原生模块。打包时确认目标操作系统、CPU 架构、二进制下载和 ASAR 解包规则与选定版本一致。主进程持有 SDK 时，通过 preload 的 `contextBridge` 暴露有限业务方法，在主进程校验 IPC 发送方和参数，保留渲染进程隔离。官方最小 Demo 的渲染进程配置仅用于演示接入。

## 验证与排查

初始化成功码为 `0`，登录与发送通过 Promise 成功返回。消息事件使用 Node SDK 的 `receiveMessages`，Web / uni-app 的事件名为 `onReceiveMessages`，两者不能混用。

使用同一 AppKey 下的账号 A、B 完成双向文本收发。退出登录后检查监听清理，重新登录后确认一条消息只触发一次回调。在目标平台的安装包中重复验证，开发环境成功不代表打包后二进制可以加载。

| 表现 | 检查项 |
| --- | --- |
| `v2` 为 undefined | 是否创建了 `V2NIMClient` 实例 |
| 原生模块加载失败 | 操作系统、架构、安装日志和打包时原生文件处理 |
| 登录成功但没有消息事件 | 是否使用 `receiveMessages`，监听是否注册在同一实例 |
| 初始化失败 | 先检查 `init()` 返回值，再调用登录 |
