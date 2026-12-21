# uni-app x 文本消息收发

本页面以官方 Demo 当前导出的 `V2NIMMessageCreate` 为依据。接入时同步核对插件导出与版本，原生 SDK 的同名能力不代表 UTS 桥接层使用完全相同的类名。

```uts
import {
  V2NIMMessageCreate,
  V2NIMMessageService,
  V2NIMMessageListener,
  V2NIMMessage
} from '@/uni_modules/nim-uts-sdk'

// 初始化、登录完成后执行。
const messageService = new V2NIMMessageService()
const listener: V2NIMMessageListener = {
  onReceiveMessages(messages: V2NIMMessage[]) {
    // 根据 messageClientId 去重并刷新页面。
  }
}
messageService.addMessageListener(listener)

// 在异步方法内发送，conversationId 来自该账号的有效会话。
const message = new V2NIMMessageCreate().createTextMessage('UTS smoke check')
if (message != null) {
  const result = await messageService.sendMessage(message, conversationId, null, null)
  if (result.code != 200) console.error('IM send failed', result.code)
}

// 页面退出时传回同一个 listener 对象。
messageService.removeMessageListener(listener)
```

`createTextMessage` 可能返回 `null`，发送前需检查。`sendMessage` 显式传入 params 与 progress 的 `null`，不要直接套用 Web SDK 的两参数示例。

会话 ID 可从登录账号的会话列表获取，也可使用插件导出的 `V2NIMConversationIdUtils` 的 `p2pConversationId(peerAccountId)` 生成。收件人会话 ID 应由收件人的 SDK 生成，不要把发送人的 ID 直接当作两端通用 ID。

完整示例见 [ImSmoke.uvue](../../assets/uniappx/ImSmoke.uvue)，官方原始调用见 [消息测试页](https://github.com/netease-kit/nim-sdk-uts-demo/blob/main/pages/message/message.uvue)。
