# uni-app x UI 接入范围

本次核实的官方 uni-app x 资源为 [UTS SDK/API Demo](https://github.com/netease-kit/nim-sdk-uts-demo) 和 [SDK 集成说明](https://doc.yunxin.163.com/messaging2/guide/zQ0MDk1MTI?platform=client)。它们提供初始化、登录、消息、会话等能力的验证页面，本参考不承诺完整官方 uni-app x UIKit 已经发布。

用户要使用 uni-app x 构建聊天界面时，先读取 [SDK 接入与验证](../../../sdk/reference/uniappx/integration.md)，可复制 [ImSmoke.uvue](../../../sdk/assets/uniappx/ImSmoke.uvue) 与 [sdk-state.uts](../../../sdk/assets/uniappx/sdk-state.uts) 验证底层链路，再根据用户实际项目实现会话与聊天界面。

传统 uni-app 的 `.vue`、JavaScript Store 和页面组件应经过 UTS 兼容性适配才能用于 `.uvue` 工程。若用户已有 uni-app x UIKit 源码，先查看其依赖、插件版本和公开导出，再在该工程内接入。

本地 `uniappx` 目录承担平台识别与接入范围说明。调用 MCP 前检查实际 schema，未支持该平台时使用本地文档与插件类型，不向工具传入猜测的平台枚举。
