# HarmonyOS SDK 接入与验证

适用于原生 ArkTS / HarmonyOS 工程。用户说“uni-app 编译鸿蒙”时读取 [uni-app 接入](../uniapp/integration.md)，说“uni-app x / UTS 编译鸿蒙”时读取 [uni-app x 接入](../uniappx/integration.md)。

## 入口与环境

- [官方 SDK 集成文档](https://doc.yunxin.163.com/messaging2/guide/DMzMTMxMjM?platform=client)
- [SDK API 示例工程](https://github.com/netease-im/nim-harmony-demo)
- [初始化](initialization.md)、[登录登出](login_logout.md)、[消息收发](send_receive_message.md)
- [可复制的 ArkTS 示例](../../assets/harmony/ImSession.ets)
- 需要现成聊天页面时，读取 [HarmonyOS UIKit 接入](../../../uikit/reference/harmony/integration.md)。

SDK 自 10.10.1 起最低支持 API 17。当前官方 SDK 文档要求 DevEco Studio 6.1.1 及以上，实际以选定版本的 SDK、工程 `build-profile.json5` 和依赖清单为准。部分旧 Demo 文档仍写 API 12，不要据此配置较新的 SDK。

## 先运行官方示例

```bash
git clone https://github.com/netease-im/nim-harmony-demo.git
```

在 DevEco Studio 中导入仓库内的 `NIMApiDemo` 工程，同步依赖，根据该版本工程的配置位置填写自己的测试 AppKey、accountId 和 token，配置签名后选择设备运行。仓库中的旧示例可能使用本地 HAR，升级时要同时核对 HAR 版本和 ArkTS API。

## 集成到现有工程

1. 在业务模块的 `oh-package.json5` 中加入同版本的 `@nimsdk/nim`、`@nimsdk/base`、`@nimsdk/message`。需要持久化会话时，再按业务选择会话模块。
2. 云端会话使用 `@nimsdk/conversation`，需要会话分组时加入 `@nimsdk/conversationgroup`。本地会话使用 `@nimsdk/localconversation`。这两种会话模式互斥，不要同时安装、注册。
3. 使用本地 HAR 时按实际文件位置配置 `file:` 依赖，使用远程依赖时让 `@nimsdk/*` 保持同一版本。官方文档提供 10.10.13 的配置示例，接入已有工程时优先保留工程当前版本。
4. SDK 10.9.10 及以上按官方文档在 `build-profile.json5` 配置 `strictMode.useNormalizedOHMUrl: true`。确认入口模块声明 `ohos.permission.INTERNET`。
5. 将 [ImSession.ets](../../assets/harmony/ImSession.ets) 复制到业务模块，使用有效的 `UIAbilityContext` 创建实例。示例只注册文本收发所需的消息服务和客户端反垃圾工具，会话列表等功能继续按需注册。
6. 依次初始化、注册消息监听、登录。登录成功后，通过当前 SDK 的会话 ID 工具或会话列表取得当前账号的有效会话 ID，构造文本消息并发送。工具成员以所选 SDK 的类型声明为准。
7. 页面退出时取消页面监听，退出账号时 `await nim.loginService.logout()`。同一 SDK 实例由应用持有，不随每次页面显示重复初始化。

AppKey 用于客户端初始化，App Secret 保留在服务端。示例使用测试 token，生产账号的 token 由应用的账号服务下发。

## 验证结果

使用同一 AppKey 下的两个测试账号 A、B，在两台设备或两个客户端登录。A 发送带唯一标记的文本，确认发送 Promise 成功且 B 的 `onReceiveMessages` 收到该标记。然后让 B 回复，确认 A 收到回调。离开并重进页面，单条新消息应只触发一次业务监听。

验证记录分别填写依赖同步、设备启动、登录、双向文本收发、监听清理的结果。只有完成设备验证后，才报告“真机跑通”。

## 常见问题

| 表现 | 优先检查 |
| --- | --- |
| 找不到服务实现类 | 对应 `@nimsdk/*` 模块是否声明，版本是否一致 |
| 实例没有消息能力 | 是否在 `newInstance` 前注册消息服务 |
| 会话服务冲突 | 是否同时注册本地与云端会话 |
| 登录失败 | AppKey、账号和 token 是否属于同一应用，登录策略是否一致 |
| 新版本无法编译 | SDK 最低 API、DevEco 版本和字节码 HAR 配置 |
