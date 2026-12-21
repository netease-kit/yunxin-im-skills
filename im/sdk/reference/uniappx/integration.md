# uni-app x / UTS SDK 接入与验证

适用于 `.uvue`、`.uts`、UTS 插件及 uni-app x 编译到 Android、iOS、HarmonyOS 的工程。本仓库为它使用本地目录名 `uniappx`。

## 官方入口

- [SDK 集成文档](https://doc.yunxin.163.com/messaging2/guide/zQ0MDk1MTI?platform=client)
- [初始化文档](https://doc.yunxin.163.com/messaging2/guide/jQ4NjQ4NTY?platform=client)
- [更新日志](https://doc.yunxin.163.com/messaging2/concept/zY5NTU4MTg?platform=client)
- [官方 API Demo](https://github.com/netease-kit/nim-sdk-uts-demo)
- [DCloud 插件市场](https://ext.dcloud.net.cn/plugin?name=nim-uts-sdk)
- [本地初始化说明](initialization.md)、[登录说明](login_logout.md)、[消息收发](send_receive_message.md)
- [可复制的单页示例](../../assets/uniappx/ImSmoke.uvue) 和 [进程内初始化状态](../../assets/uniappx/sdk-state.uts)

SDK 通过 `@/uni_modules/nim-uts-sdk` 引入。原生依赖在插件 `utssdk/<platform>/config.json` 内声明，HBuilderX 编译时合并。官方集成页当前列出的平台下限是 Android 7.0、iOS 13、HarmonyOS API 17；实际以所安装插件版本为准。uni-app x 引擎能编译的所有平台，不自动等于该 IM 插件都已支持。

## 先运行官方 Demo

```bash
git clone https://github.com/netease-kit/nim-sdk-uts-demo.git
```

1. 用 HBuilderX 导入仓库，确认这是 uni-app x 工程。
2. 检查该次 checkout 的 `README.md`。当前 Demo 忽略了 `uni_modules/nim-uts-sdk`，克隆源码后仍需安装插件。
3. 当前 Demo README 要求 **1.0.3-beta2 及以上的本地插件**，并说明旧市场包可能缺少匹配 API。优先使用 Demo 对应的插件版本。若当前市场包尚未提供相同接口，应明确这一依赖缺口，不要把“已克隆”报告成“安装即跑通”。
4. 已有匹配插件时，在 Demo 根目录创建 `uni_modules`，将插件拷贝至 `uni_modules/nim-uts-sdk`。插件目录应包含自身的 `package.json` 和 `utssdk`，不要多套一层目录。
5. 选择 Android、iOS 或 HarmonyOS 真机目标，按 HBuilderX 提示配置签名、自定义基座和编译环境。修改原生插件后需要重编译基座，热更新页面不能替代原生重编译。
6. 在 IM 初始化页输入自己的测试 AppKey、accountId、token，先初始化，再登录。示例默认配置为空，账号属于同一 AppKey。
7. 从消息测试页进入双向文本验证。独立聊天室是另一条流程，不以 IM 登录成功作为进入独立聊天室的必要条件。

## 复制最小示例到已有工程

将 `ImSmoke.uvue` 和 `sdk-state.uts` 放到同一个页面目录，例如 `pages/im-smoke/`，在现有 `pages.json` 的 `pages` 数组加入以下条目。

```json
{
  "path": "pages/im-smoke/ImSmoke",
  "style": { "navigationBarTitleText": "IM SDK 验证" }
}
```

这段 JSON 是页面条目，合并时保留项目已有页面。示例使用当前 Demo 的 `V2NIMMessageCreate` 类名，请对照安装插件的导出检查，不能按原生 SDK 文档将其自行改成 `V2NIMMessageCreator`。

本示例由一个页面串行执行操作。`sdk-state.uts` 只缓存当前进程的初始化状态，重启应用后会重新初始化。同一进程切换 AppKey 时重启测试应用；已有业务工程应复用自己的 SDK 生命周期管理。示例不把 token 写入 Storage，也不输出 token。

## 验证结果

在两个客户端分别以 A、B 登录。依次确认初始化 `code == 200`、登录 `code == 200`、文本发送 `code == 200`，以及 B 的 `onReceiveMessages` 收到同一文本，再由 B 回复。

记录插件版本、编译模式（标准 / Vapor）、系统、HBuilderX 版本，以及初始化、登录、双向文本和监听清理结果。Android、iOS、HarmonyOS 分别填写结果。未连接设备时只能说明静态检查结果。

## 与其他平台的区别

| 项目 | uni-app x / UTS | 传统 uni-app |
| --- | --- | --- |
| 导入 | `@/uni_modules/nim-uts-sdk` | `nim-web-sdk-ng/dist/v2/NIM_UNIAPP_SDK` |
| 初始化 | `initNIMSDKJson({ appKey })` | `V2NIM.getInstance({ appkey })` |
| 服务 | `new V2NIMLoginService()` | `nim.V2NIMLoginService` |
| 消息监听 | `addMessageListener` / `removeMessageListener` | `on` / `off` |
| 返回值 | 校验 `NIMResult.code == 200` | SDK Promise 成功或抛错 |

当前核实的 uni-app x 入口是 SDK/API Demo，不能据此承诺已经存在完整官方 UIKit。涉及聊天页面产品能力时读取 [uni-app x UI 说明](../../../uikit/reference/uniappx/integration.md)。
