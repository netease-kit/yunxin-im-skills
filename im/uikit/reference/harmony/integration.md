# HarmonyOS UIKit 接入与 Demo 验证

本页面适用于原生 ArkTS / HarmonyOS UIKit。uni-app 或 uni-app x 编译到鸿蒙的工程按对应跨平台框架接入。

## 官方入口

- [UIKit 源码](https://github.com/netease-kit/nim-uikit-harmony)
- [集成文档](https://doc.yunxin.163.com/messaging-uikit/guide/TU4MTkzNTk?platform=harmonyos)
- [运行 Demo](https://doc.yunxin.163.com/messaging-uikit/guide/jY0MDMxODQ?platform=harmonyos)
- [底层 SDK 接入](../../../sdk/reference/harmony/integration.md)

## 运行完整示例

```bash
git clone https://github.com/netease-kit/nim-uikit-harmony.git
```

1. 在 DevEco Studio 中导入项目根目录，同步工程依赖。
2. 当前工程以 `imkit_sample` 为示例应用模块。修改 `imkit_sample/src/main/ets/constants/AppConfig.ets`，只填自己的测试账号。

   ```typescript
   export class AppConfig {
     public static appKey: string = 'YOUR_APP_KEY'
     public static userId: string = 'TEST_ACCOUNT_A'
     public static userToken: string = 'TEST_TOKEN_A'
   }
   ```

3. 检查当前 `build-profile.json5` 与 `chatkit/oh-package.json5` 的 API、SDK 版本和依赖。较新的 SDK 要求 API 17，旧版文档中的 API 12 配置需要随依赖更新。
4. 确认会话模式与控制台配置一致，云端会话需要在控制台开通。真机运行按 DevEco Studio 配置签名，选择 `imkit_sample` 运行。
5. 登录后检查会话列表、聊天页面、通讯录入口。通过另一个测试客户端发送文本，确认列表、聊天内容及未读数更新。

示例工程使用的依赖、入口和页面随版本更新。当前源码账号字段为 `userId`，部分旧文档写作 `userName`，修改时保留当前 `AppConfig` 的结构与实际字段。接入新项目时以本次 checkout 为准，保留可复现的 commit。

## 集成到现有工程

`corekit`、`common`、`chatkit` 为基础层，页面组件按需引入 `chatkit_ui`、`conversationkit_ui`、`contactkit_ui`、`teamkit_ui` 等模块。本地会话和云端会话组件及服务按需求二选一。

按官方文档注册并初始化 NIM SDK，再调用 `ChatKitClient.init(nim, appKey)` 初始化 UI 层，等待 `nim.loginService.login(accountId, token)` 成功后展示首页。已经由 UIKit 工程持有 SDK 时复用该实例，避免重复初始化覆盖推送配置或监听。

权限与实际能力一起配置。网络权限按业务模块声明，使用相机、麦克风时再合并对应权限和运行时授权。资源字符串、权限 reason 和 ability 名称从当前工程复制并按实际模块调整。

## 验证与排查

分别记录工程同步、设备启动、登录、会话首屏、双向文本、未读刷新和退出结果。聊天页面可见后，仍需验证双向消息与未读同步。

| 表现 | 检查项 |
| --- | --- |
| 找不到组件模块 | 根工程模块清单、`file:` 路径和依赖同步 |
| 登录后会话为空 | 本地 / 云端模式、控制台开通状态、账号是否已有会话 |
| 消息 UI 不刷新 | 是否向 `ChatKitClient` 传入实际登录的同一实例 |
| 真机编译失败 | 签名、API 版本、SDK 版本及字节码 HAR 配置 |
