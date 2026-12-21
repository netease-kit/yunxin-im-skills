# uni-app x 登录与登出

先完成 [初始化](initialization.md)，再创建 `V2NIMLoginService`。

```uts
const service = new V2NIMLoginService()
const result = await service.login(accountId, token, { authType: 0, syncLevel: 0 })
if (result.code == 200) {
  // 登录成功后才开放消息收发。
}

const logoutResult = await service.logout()
if (logoutResult.code != 200) {
  console.error('IM logout failed', logoutResult.code)
}
```

以上片段需要从 `@/uni_modules/nim-uts-sdk` 导入 `V2NIMLoginService`，放入异步方法，并提供业务账号变量。

| 参数 / 结果 | 含义 |
| --- | --- |
| `authType: 0` | 静态 token 登录 |
| `syncLevel: 0` | 完全同步，具体枚举以当前插件定义为准 |
| `result.code == 200` | 调用成功 |
| `result.data` | 返回的数据，类型按调用方法确定 |

`loginWithProviders` 是动态 token / 登录扩展数据的入口，当前官方说明 provider 回调仅在 Android / HarmonyOS 可用，iOS 传非 null provider 会返回 `2003`。iOS 的最小示例使用静态 token，不将异步请求函数强行塞入同步 provider。

服务方法可能以 `code != 200` 表示业务失败，也可能出现 Promise 异常；业务页面需要同时处理两者。测试不同平台时分别记录结果。

参考 [官方集成文档](https://doc.yunxin.163.com/messaging2/guide/zQ0MDk1MTI?platform=client) 和 [官方 IM 初始化页面](https://github.com/netease-kit/nim-sdk-uts-demo/blob/main/pages/im/im-init.uvue)。
