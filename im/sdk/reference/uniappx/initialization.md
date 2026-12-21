# uni-app x 初始化

入口为 `initNIMSDKJson(options: UTSJSONObject)`，返回 `Promise<NIMResult<UTSJSONObject>>`。初始化参数名为 `appKey`。先等待初始化成功，再创建服务、注册监听和登录。

```uts
import { initNIMSDKJson, V2NIMLoginService } from '@/uni_modules/nim-uts-sdk'

const initResult = await initNIMSDKJson({
  appKey: 'YOUR_APP_KEY',
  enableV2CloudConversation: false
} as UTSJSONObject)

if (initResult.code == 200) {
  const loginService = new V2NIMLoginService()
  const loginResult = await loginService.login('TEST_ACCOUNT_A', 'TEST_TOKEN_A', {
    authType: 0,
    syncLevel: 0
  })
  if (loginResult.code != 200) {
    // 展示脱敏错误码。不要将完整登录结果或 token 写入日志。
    console.error('IM login failed', loginResult.code)
  }
} else {
  console.error('IM init failed', initResult.code)
}
```

该片段放在异步方法内。完整可复制页面见 [ImSmoke.uvue](../../assets/uniappx/ImSmoke.uvue)。

`enableV2CloudConversation` 默认 `false`。启用云端会话需要同时确认云信控制台的开通状态与插件版本。Vapor 模式使用 JSON 初始化入口，避免配置对象中的嵌套回调经过桥接后无法转换。

官方示例有时将初始化和登录分别放在两个并行 Promise 中。组合为接入代码时应串联，初始化失败时结束流程。SDK 生命周期状态只对当前进程有效，不要将“已初始化”持久化后用于跳过下次启动的初始化。

参考 [官方初始化文档](https://doc.yunxin.163.com/messaging2/guide/jQ4NjQ4NTY?platform=client)。
