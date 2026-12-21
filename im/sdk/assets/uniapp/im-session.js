import V2NIM from 'nim-web-sdk-ng/dist/v2/NIM_UNIAPP_SDK'

// Call from an existing uni-app application with its own test credentials.
export async function connectIM({ appKey, accountId, token, onMessages }) {
  if (!appKey || !accountId || !token || typeof onMessages !== 'function') {
    throw new Error('Provide appKey, accountId, token and onMessages')
  }
  const isWeixin = uni.getSystemInfoSync().uniPlatform === 'mp-weixin'
  const nim = V2NIM.getInstance(
    { appkey: appKey, apiVersion: 'v2' },
    {
      V2NIMLoginServiceConfig: {
        lbsUrls: [isWeixin
          ? 'https://lbs.netease.im/lbs/wxwebconf.jsp'
          : 'https://lbs.netease.im/lbs/webconf.jsp'],
        linkUrl: isWeixin ? 'wlnimsc0.netease.im' : 'weblink.netease.im'
      }
    }
  )
  let listening = true
  const detach = () => {
    if (listening) {
      nim.V2NIMMessageService.off('onReceiveMessages', onMessages)
      listening = false
    }
  }
  nim.V2NIMMessageService.on('onReceiveMessages', onMessages)
  try {
    await nim.V2NIMLoginService.login(accountId, token)
  } catch (error) {
    detach()
    throw error
  }
  return {
    nim,
    detach,
    async sendText(conversationId, text) {
      const message = nim.V2NIMMessageCreator.createTextMessage(text)
      return nim.V2NIMMessageService.sendMessage(message, conversationId)
    },
    async logout() {
      detach()
      await nim.V2NIMLoginService.logout()
    }
  }
}
