# uni-app 初始化

先读 [接入与验证](integration.md)。传统 uni-app 使用 Web 系列 V2 SDK 的 uni-app 产物。

```javascript
import V2NIM from 'nim-web-sdk-ng/dist/v2/NIM_UNIAPP_SDK'

const isWeixin = uni.getSystemInfoSync().uniPlatform === 'mp-weixin'
const nim = V2NIM.getInstance(
  { appkey: 'YOUR_APP_KEY', apiVersion: 'v2' },
  {
    V2NIMLoginServiceConfig: {
      lbsUrls: [isWeixin
        ? 'https://lbs.netease.im/lbs/wxwebconf.jsp'
        : 'https://lbs.netease.im/lbs/webconf.jsp'],
      linkUrl: isWeixin ? 'wlnimsc0.netease.im' : 'weblink.netease.im'
    }
  }
)

await nim.V2NIMLoginService.login('TEST_ACCOUNT_A', 'TEST_TOKEN_A')
```

实例由应用统一持有。已经使用 UIKit 初始化时，复用 UIKit 持有的实例。此处的 `appkey` 是 Web 系列参数名，uni-app x 插件使用 `appKey`，不能直接替换包名后复用同一段代码。

引用依据为 [官方初始化文档](https://doc.yunxin.163.com/messaging2/guide/zY4OTcyODQ?platform=client) 和 [现有 UIKit 初始化示例](../../../uikit/reference/uniapp/initialization.md)。
