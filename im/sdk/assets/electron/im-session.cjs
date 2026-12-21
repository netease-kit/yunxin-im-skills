const { V2NIMClient } = require('node-nim')

// Execute in the Electron main process after app.whenReady().
async function connectIM({ appKey, accountId, token, onMessages }) {
  if (!appKey || !accountId || !token || typeof onMessages !== 'function') {
    throw new Error('Provide appKey, accountId, token and onMessages')
  }
  const client = new V2NIMClient()
  const code = client.init({ appkey: appKey })
  if (code !== 0) throw new Error(`NIM initialization failed (${code})`)
  let listening = true
  const detach = () => {
    if (listening) {
      client.messageService.off('receiveMessages', onMessages)
      listening = false
    }
  }
  client.messageService.on('receiveMessages', onMessages)
  try {
    await client.loginService.login(accountId, token, {})
  } catch (error) {
    detach()
    client.uninit()
    throw error
  }
  return {
    client,
    detach,
    async sendText(conversationId, text) {
      const message = client.messageCreator.createTextMessage(text)
      return client.messageService.sendMessage(message, conversationId, {}, null)
    },
    async logout() {
      detach()
      await client.loginService.logout()
    },
    uninit() {
      detach()
      client.uninit()
    }
  }
}

module.exports = { connectIM }
