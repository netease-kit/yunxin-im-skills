# uni-app SDK 接入与验证

本页面向传统 uni-app 的 JavaScript / TypeScript 工程。`.uvue`、UTS、uni-app x 项目读取 [uni-app x 接入](../uniappx/integration.md)。同样编译到 Android、iOS 或鸿蒙，并不代表使用相同的 SDK 入口。

## 入口

- [官方集成文档](https://doc.yunxin.163.com/messaging2/guide/DcyMjA1Njk?platform=client)
- [初始化说明](initialization.md)
- [可复制的 SDK 示例](../../assets/uniapp/im-session.js)
- [Web 系列登录文档](../web/login_logout.md)、[消息文档](../web/send_receive_message.md)
- 需要聊天界面时读取 [uni-app UIKit 接入](../../../uikit/reference/uniapp/integration.md)。

## 集成

在现有 uni-app 项目根目录安装依赖。已有 SDK 版本时先核对锁文件，避免无意升级。

```bash
npm install nim-web-sdk-ng
```

将 [im-session.js](../../assets/uniapp/im-session.js) 复制到工程的 `utils/im-session.js`。该文件使用 uni-app 专用产物 `nim-web-sdk-ng/dist/v2/NIM_UNIAPP_SDK`，注册消息监听后等待登录完成，再返回可发送消息的会话对象。

```javascript
import { connectIM } from '@/utils/im-session.js'

const session = await connectIM({
  appKey: 'YOUR_APP_KEY',
  accountId: 'TEST_ACCOUNT_A',
  token: 'TEST_TOKEN_A',
  onMessages(messages) {
    // 将消息交给页面或状态管理层，按 messageClientId 去重。
  }
})

// 填入当前账号视角的有效 P2P 会话 ID。
await session.sendText('YOUR_CONVERSATION_ID', 'uni-app IM smoke check')
// 退出账号时调用，页面移除时可仅调用 session.detach()。
await session.logout()
```

H5、App 和小程序分别在 HBuilderX 选择目标运行。微信小程序使用微信对应的 LBS / Link 配置，开发者后台的合法域名按官方集成说明配置。不能以 H5 成功推断 App 或小程序已经验证。鸿蒙编译能力也应以所用 uni-app、SDK 和 HBuilderX 版本为准。

## 验证

用同一 AppKey 下的 A、B 两个测试账号完成登录、A→B、B→A 文本收发。接收回调使用 `onReceiveMessages`。重进页面后检查监听是否重复，退出账号后检查登录状态是否清理。

## 常见问题

| 表现 | 检查项 |
| --- | --- |
| 找不到入口或运行时依赖 DOM | 是否误用了浏览器 SDK 入口 |
| 小程序无法连接 | 合法域名、LBS / Link 配置、当前运行目标 |
| 重进页面收到多次回调 | `on` / `off` 是否使用同一个函数引用 |
| 复制 UTS 示例后不能编译 | 当前项目属于 uni-app 还是 uni-app x |
