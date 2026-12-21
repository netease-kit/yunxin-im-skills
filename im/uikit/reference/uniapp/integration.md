# uni-app UIKit 接入与 Demo 验证

适用于传统 uni-app Vue2 / Vue3 工程。uni-app x 读取 [对应说明](../uniappx/integration.md)。只需要 SDK 能力时读取 [uni-app SDK 接入](../../../sdk/reference/uniapp/integration.md)。

## 官方入口

- [UIKit 源码](https://github.com/netease-kit/nim-uikit-uniapp)
- [Vue3 接入文档](https://doc.yunxin.163.com/messaging-uikit/guide/jQyNzk0Nzk?platform=uniapp)
- [运行 Demo](https://doc.yunxin.163.com/messaging-uikit/guide/jgwMDI2NTU?platform=uniapp)
- 现有参考覆盖 [初始化](initialization.md)、[聊天](chat.md)、[全局状态](store.md)、[自定义消息](custom_message.md)、[发送前钩子](send_msg_before.md)、[账号切换](switch_account.md)。

## 运行现有 Demo

```bash
git clone https://github.com/netease-kit/nim-uikit-uniapp.git
cd nim-uikit-uniapp/im-uniapp-ui-vue3
npm install
```

用 HBuilderX 导入 `im-uniapp-ui-vue3` 目录，修改 `App.vue` 中 `initIMUIKit` 的 `appkey`、`account`、`token`，然后选择实际目标运行。Vue2 用户导入仓库中的 `im-uniapp-ui-vue2`，按该子工程 README 安装需要的依赖。

当前 Vue3 示例调用如下，导入路径以该子工程为准。

```vue
<script>
import {
  initIMUIKit,
  onIMUIKitShow,
  onIMUIKitHide
} from './components/NEUIKit/utils/init.ts'

export default {
  onLaunch() {
    initIMUIKit({ appkey: 'YOUR_APP_KEY', account: 'TEST_ACCOUNT_A', token: 'TEST_TOKEN_A' })
  },
  onShow() { onIMUIKitShow() },
  onHide() { onIMUIKitHide() }
}
</script>
```

项目自己的登录、路由、全局样式和生命周期仍需保留，复制时合并到已有 `App.vue`。前后台钩子用于通知唤起和前台状态维护。

## 集成到现有工程

先选择 Vue2 / Vue3 子工程，再按对应版本组件目录、`package.json`、路由配置和静态资源复制。当前 Vue3 入口为 `components/NEUIKit`，部分旧镜像使用 `pages/NEUIKit`。按本次 checkout 的目录与导航工具保持一致。

SDK 与 Store 由 UIKit 初始化流程统一持有。新项目优先复用该版本 `initIMUIKit` 的依赖与配置，避免业务层创建第二个 NIM 实例。

## 验证

1. 确认登录后能展示会话列表、聊天和通讯录入口。
2. 同一 AppKey 下 A、B 两个账号双向发送带唯一标记的文本，核对聊天列表与未读数。
3. 切后台并回到前台，检查状态恢复。通知跳转按推送流程单独验证。
4. 分别记录 H5、Android、iOS、小程序或鸿蒙目标的结果。只测试其中一个时，其他平台保留“未验证”状态。
