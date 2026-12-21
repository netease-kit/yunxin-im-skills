---
name: "yunxin-im-sdk"
description: "IMSDK (SDK + API reference) skill. Invoke when user asks capabilities/APIs/signatures without UI components."
---

# YunXin IMSDK Skill（底层能力 + API 签名）

适用：用户问“接口/能力如何实现/历史消息/未读/收发消息/会话管理/好友/黑名单/用户资料/在线状态”等，不涉及 UI 组件集成。

默认优先使用本仓库的文档镜像（可在无 MCP 场景下工作）：

- `im/sdk/reference/<framework>/<topic>.md`

## 必须触发（关键词）

中文：

- IMSDK、NIM SDK、V2NIM、会话、消息、历史消息、未读、已读、收发消息、云端会话、本地会话、好友、黑名单、用户资料、在线状态、接口签名、参数、返回值

English:

- IMSDK, NIM SDK, V2NIM, conversation, message, history message, unread, read receipt, send/receive, cloud conversation, local conversation, friend, block list, user profile, online status, API signature

## SDK 文档（能力实现）

执行顺序：

1) 读取文档镜像：`im/sdk/reference/<framework>/<topic>.md`
2) 若检测到 MCP 可用且需要复核，可再调用 `imsdk_doc(framework=..., topic=...)`

参数名防呆：

- `imsdk_doc` 用 `framework`
- 不要把 UI 的 `platform` 传给 `imsdk_doc`

参数：

- 本地文档目录：android / ios / web / flutter / node / pc / harmony / uniapp / uniappx
- `imsdk_doc` 的 framework 以运行时 schema 为准，现有约定为 android / ios / web / flutter / node / pc / harmony。新增本地目录不自动扩展 MCP。
- `topic`：initialization / login_logout / local_conversation / history_message / send_receive_message / cloud_conversation / user_status_subscription / user_profile / friend_relationship / block_list / api_reference

平台映射（用户口语 → framework）：

- Web/H5/Vue/小程序使用 `web`。
- HarmonyOS / 鸿蒙原生 / ArkTS 使用 `harmony`，先读 [接入文档](reference/harmony/integration.md)。
- uni-app 使用本地 `uniapp`，先读 [接入文档](reference/uniapp/integration.md)，需要服务能力时下钻 `web`，MCP 文档查询映射 `framework=web`。
- Electron 的 `node-nim` 使用 `node`，先读 [接入文档](reference/node/integration.md)，初始化 topic 为 `electron_initialization`。仅当项目实际采用 Web SDK 时走 `web`。
- uni-app x / uniappx / uni-app-x / UTS 使用本地 `uniappx`，先读 [接入文档](reference/uniappx/integration.md)。依赖为 `@/uni_modules/nim-uts-sdk`，按插件类型查签名，不映射成 Web SDK。
- Windows/macOS 原生 C++ 使用 `pc`。Electron / Flutter / uni-app 编译成桌面端时按实际框架路由。

英文示例问句：

- "How to initialize IMSDK and login on iOS?"
- "How to query and clear history messages in Flutter?"
- "How to send custom messages on Android?"
- "How to manage friend relationship and block list on Node?"

## 签名查询与代码依据

需要精确签名且 MCP 的 schema 支持目标框架时，按顺序调用：

1) `nim_sdk_search_symbols`（先找到类/成员）
2) `nim_sdk_list_members`（列出类的 methods/fields，拿到准确签名）

参数：

- `framework`：android / flutter / web / ios
- `with_docs`：默认 false

歧义兜底（强制）：

- 若用户提到“页面/组件/路由/IMUIKit”，先提示这是 UI 组件问题并引导到 IMUIKit Skill；本 Skill 仅处理底层接口与签名。
- MCP 支持目标框架时，通过 `nim_sdk_search_symbols` → `nim_sdk_list_members` 复核签名。
- MCP 不支持或不可用时，使用同平台 Service 文档、随附示例和所选依赖的类型声明。可基于已确认的接口给出接入代码。
- 不把 `harmony`、`node`、`uniappx` 传给当前仅接受 android / flutter / web / ios 的签名工具，也不以 Android / Web 签名替代 UTS 桥接签名。仍有不确定接口时明确说明具体项目，不阻塞已核实的安装与初始化步骤。
- 接入请求给出实际仓库、依赖、凭据配置位置、启动方式和验证结果。初始化成功后再登录；只有完成设备上的收发验证才能报告运行成功。

Service 文档集合召回策略（无 MCP 时使用）：

1) 主召回（按能力域）：`send_receive_message`、`history_message`、`local_conversation`、`cloud_conversation`
2) 流程召回（按生命周期）：`initialization`、`login_logout`
3) 关系类（按用户问题命中）：`friend_relationship`、`block_list`、`user_profile`、`user_status_subscription`
4) 只在用户问“怎么查签名/接口列表”时才返回：`api_reference`

英文示例问句：

- "What is the signature of V2NIMLoginService.login on Web?"
- "Find sendMessage API signature on Android."
- "List methods of iOS V2NIMMessageService."

## 输出规范

- 结论：给出应使用的 IMSDK topic 与关键接口名
- 需要具体调用时：
  - MCP 支持目标框架时复核签名，再给最小代码。
  - 其他情况用同平台文档、示例和依赖类型提供已确认代码，并标注尚未验证的运行环境。
- 四个平台的示例与官方工程见 [平台接入索引](../reference/platform-integration.md)。
