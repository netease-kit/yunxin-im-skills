# 平台接入与示例索引

接入请求先确认 SDK / UIKit、工程框架与编译目标。只加载目标平台的文档和示例。SDK 安装、设备启动、登录、消息双向收发与 UI 首屏分别报告实际验证结果。

## 四个平台入口

| 工程框架 | SDK 接入与验证 | UIKit / UI 接入 | 官方源码 |
| --- | --- | --- | --- |
| HarmonyOS / ArkTS | [harmony/integration](../sdk/reference/harmony/integration.md) | [harmony/integration](../uikit/reference/harmony/integration.md) | [SDK API Demo](https://github.com/netease-im/nim-harmony-demo)、[UIKit](https://github.com/netease-kit/nim-uikit-harmony) |
| uni-app / uniapp | [uniapp/integration](../sdk/reference/uniapp/integration.md) | [uniapp/integration](../uikit/reference/uniapp/integration.md) | [Vue2 / Vue3 UIKit Demo](https://github.com/netease-kit/nim-uikit-uniapp) |
| Electron + node-nim | [node/integration](../sdk/reference/node/integration.md) | [electron/integration](../uikit/reference/electron/integration.md) | [最小 SDK Demo](https://github.com/netease-im/nim-electron-quick-start)、[UIKit](https://github.com/netease-kit/nim-uikit-electron) |
| uni-app x / uniappx / uni-app-x / UTS | [uniappx/integration](../sdk/reference/uniappx/integration.md) | [UI 接入范围](../uikit/reference/uniappx/integration.md) | [SDK/API Demo](https://github.com/netease-kit/nim-sdk-uts-demo) |

编译到 HarmonyOS 的 uni-app / uni-app x 工程分别走对应框架，原生 HarmonyOS 工程走 ArkTS 路径。uni-app x 的 SDK/API Demo 不等同于已经核实的完整 UIKit 产品。

## 随附代码

| 平台 | 示例 | 使用方式 |
| --- | --- | --- |
| HarmonyOS | [ImSession.ets](../sdk/assets/harmony/ImSession.ets) | 放入已配置 `@nimsdk/*` 的 ArkTS 模块，使用 UIAbilityContext 创建一次 |
| uni-app | [im-session.js](../sdk/assets/uniapp/im-session.js) | 放入现有 uni-app 项目，安装 `nim-web-sdk-ng` 后调用 |
| Electron | [im-session.cjs](../sdk/assets/electron/im-session.cjs) | 在 Electron 主进程安装并引入 `node-nim` 后调用 |
| uni-app x | [ImSmoke.uvue](../sdk/assets/uniappx/ImSmoke.uvue)、[sdk-state.uts](../sdk/assets/uniappx/sdk-state.uts) | 复制到同一页面目录，注册路由并安装匹配的 UTS 插件 |

这些文件提供可复制的接入示例。HarmonyOS、uni-app、Electron 示例是嵌入已有工程的模块；uni-app x 是可嵌入工程的页面。需要完整应用骨架时，按各平台接入文档运行官方 Demo。没有设备和测试账号时，明确报告尚未完成真实登录与消息验证。

## 一次接入交付应包含的信息

1. 平台、SDK / UIKit 选择、依赖版本、官方来源和示例路径。
2. 安装命令，AppKey / accountId / token 的配置位置，应用启动方式。
3. 初始化、监听注册、登录、文本发送、消息接收与监听清理的调用顺序。
4. 同一 AppKey 下测试账号 A、B 的双向消息结果；有 UI 时再记录会话首屏和未读刷新。
5. 未完成的验证与实际原因，如插件版本不匹配、没有原生工具链或尚未提供测试账号。

App Secret 在服务端使用，示例使用运行时提供的测试凭据。文档来源与依赖版本冲突时，先核对目标工程锁定的版本、公开导出和 API 类型，再生成代码。

## MCP 参数映射

本地平台目录与 MCP 参数分别维护。先检查运行时工具 schema。

| 本地路径 | 文档工具的现有映射 | 精确签名查询 |
| --- | --- | --- |
| SDK `harmony` | `imsdk_doc(framework=harmony)`，以 schema 为准 | schema 未支持时用 HarmonyOS 文档与依赖类型 |
| SDK `uniapp` | `imsdk_doc(framework=web)` | 可查 Web 系列，再核对 uni-app 专用入口 |
| SDK `node` | `imsdk_doc(framework=node)` | schema 未支持时用 Node 类型与官方示例 |
| SDK `uniappx` | 无预设映射 | 用 UTS 插件公开导出与类型，避免套用原生/Web 签名 |
| UI `harmony` / `uniappx` | 新增本地参考不代表工具已有同名枚举 | 使用相应本地接入文档 |

## 路由检查示例

| 用户请求 | 应读取的入口 |
| --- | --- |
| “鸿蒙 ArkTS 工程接消息收发” | `sdk/reference/harmony/integration.md` |
| “鸿蒙 UIKit 要会话列表和聊天页” | `uikit/reference/harmony/integration.md` |
| “uniapp Vue3 接 IM” | 根据用户是否需要 UI 选择 `sdk/reference/uniapp` 或 `uikit/reference/uniapp` |
| “Electron Demo 源码，只要 SDK” | `sdk/reference/node/integration.md`，提供 `nim-electron-quick-start` |
| “uniappx 编译鸿蒙，UTS 该怎么接” | `sdk/reference/uniappx/integration.md` |
| “uni-app x UIKit 怎么接” | 先读 `uikit/reference/uniappx/integration.md`，确认实际 UI 资源 |
