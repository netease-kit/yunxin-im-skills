---
name: "yunxin-im-uikit"
description: "IMUIKit (UI) skill with SDK fallback. Invoke when user asks UI pages/components/routing; may call IMSDK docs and API signatures when needed."
---

# YunXin IMUIKit Skill（UI 组件 + 必要的 SDK 补充）

适用：用户问“页面/组件/路由/会话列表 UI/聊天 UI/通讯录 UI/如何集成 UIKit”。

本 Skill 以 **IMUIKit（UI 层）为主**，并在需要“接口签名/参数/返回值/具体 SDK 调用”时，自动下钻到 IMSDK 与 API Reference。

默认优先使用本仓库的文档镜像（可在无 MCP 场景下工作）：

- `im/uikit/reference/<platform>/<topic>.md`

## 必须触发（关键词）

中文：

- IMUIKit、UIKit、UI 组件、页面、组件、路由、会话列表、聊天页面、通讯录、搜索、仅集成聊天、功能开关、权限、混淆

English:

- IMUIKit, UIKit, UI components, pages, routing, conversation list, chat UI, contacts UI, search, standalone chat, feature flags, permission, proguard

## 主路径：UI 文档（优先）

执行顺序：

1) 读取文档镜像：`im/uikit/reference/<platform>/<topic>.md`
2) 若检测到 MCP 可用且需要复核，可再调用 `imuikit_doc(platform=..., topic=...)`

参数名防呆：

- `imuikit_doc` 用 `platform`
- 不要把 SDK 的 `framework` 传给 `imuikit_doc`

参数：

- 本地目录：android / ios / react / flutter / vue / h5_vue3 / h5_react / miniapp_wx / electron / uniapp / harmony / uniappx
- MCP 的 platform 参数以工具实际 schema 为准。新增本地文档不扩展服务端枚举。
- `topic`：integration / initialization / login_logout / conversation / chat / contact / kit_config / faq（以及平台特有 topic）

平台映射（用户口语 → platform / framework）：

- 用户说 Web/H5/Vue3：UI 用 `platform=vue` 或 `platform=h5_vue3`；SDK 用 `framework=web`
- 用户说 uni-app：UI 先读 [接入文档](reference/uniapp/integration.md)，SDK 先读本地 `uniapp`，通用能力用 `web`。
- 用户说 小程序/微信小程序：UI 用 `platform=miniapp_wx`；SDK 用 `framework=web`
- 用户说 Electron：UI 先读 [接入文档](reference/electron/integration.md)；依赖 `node-nim` 时 SDK 用 `node`。
- 用户说 HarmonyOS / 鸿蒙原生 / ArkTS：UI 先读 [接入文档](reference/harmony/integration.md)，SDK 用 `harmony`。
- 用户说 uni-app x / uniappx / UTS / `.uvue`：先读 [UI 接入范围](reference/uniappx/integration.md)，再转本地 `sdk/reference/uniappx`。先核实已有 UI 工程，避免把 SDK/API 测试页描述成完整 UIKit。

英文示例问句：

- "How to integrate IMUIKit on Android?"
- "How to add conversation list UI and chat UI?"
- "How to integrate contacts UI in IMUIKit?"
- "How to integrate standalone chat page on H5 Vue3 / UniApp?"

## 下钻路径：SDK 文档（当用户问能力实现/流程细节时）

触发条件（任一满足即下钻）：

- 用户问“能力怎么做/接口怎么调用/历史消息/未读/会话/消息收发/好友/黑名单”等实现细节
- UI 文档里出现需要进一步解释的 SDK 能力点（例如云端会话/多端已读/历史消息删除等）

执行顺序：

1) 读取文档镜像：`im/sdk/reference/<framework>/<topic>.md`
2) 若检测到 MCP 可用且需要复核，可再调用 `imsdk_doc(framework=..., topic=...)`

参数名防呆：

- `imsdk_doc` 用 `framework`
- 不要把 UI 的 `platform` 传给 `imsdk_doc`

参数：

- `framework`：android / ios / web / flutter / node / pc / harmony
- `topic`：initialization / login_logout / local_conversation / history_message / send_receive_message / cloud_conversation / user_status_subscription / user_profile / friend_relationship / block_list / api_reference

## 签名查询与代码依据

需要精确签名且 MCP schema 支持目标框架时，按顺序调用：

1) `nim_sdk_search_symbols`（先找到类/成员）
2) `nim_sdk_list_members`（列出类的 methods/fields，拿到准确签名）

参数：

- `framework`：android / flutter / web / ios
- `with_docs`：默认 false

歧义兜底（强制）：

- MCP 支持目标框架时用 `nim_sdk_search_symbols` → `nim_sdk_list_members` 复核。
- 目标框架不在工具 schema 内或 MCP 不可用时，使用同平台文档、示例和本地类型声明，明确尚未确认的接口。避免用其他框架签名拼接代码。
- HarmonyOS、uni-app、Electron、uni-app x 的接入先读 [平台索引](../reference/platform-integration.md)。代码可基于已确认的来源提供，设备验证状态单独说明。

Service 文档集合召回策略（无 MCP 时使用）：

- 优先返回同 `framework` 下的：`send_receive_message`、`history_message`、`local_conversation`、`cloud_conversation`、`login_logout`、`initialization`

英文示例问句：

- "What is the signature of V2NIMLoginService.login on Web?"
- "Show me the initialize method signature in Flutter NimCore."

## 输出规范

- 先给 UI 集成路径（平台 + topic）
- 需要实现细节时再给 IMSDK topic
- 需要代码时按上述依据复核接口，再给最小示例，并说明实际完成的验证。
