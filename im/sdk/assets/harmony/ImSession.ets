import { common } from '@kit.AbilityKit'
import {
  NIMInitializeOptions,
  NIMInterface,
  V2NIMMessage,
  V2NIMProvidedServiceType
} from '@nimsdk/base'
import { NIMSdk } from '@nimsdk/nim'
import { V2NIMClientAntispamUtil, V2NIMMessageServiceImpl } from '@nimsdk/message'

// Copy into an ArkTS module with matching @nimsdk/* dependencies.
// Keep one session per application lifecycle. Call start once, then sendText.
export class ImSession {
  private nim: NIMInterface
  private listening: boolean = false
  private onMessages: (messages: V2NIMMessage[]) => void

  constructor(context: common.UIAbilityContext, appKey: string,
    onMessages: (messages: V2NIMMessage[]) => void) {
    NIMSdk.registerCustomServices(
      V2NIMProvidedServiceType.V2NIM_PROVIDED_SERVICE_MESSAGE,
      (core, serviceName, serviceConfig) =>
        new V2NIMMessageServiceImpl(core, serviceName, serviceConfig))
    NIMSdk.registerCustomServices(
      V2NIMProvidedServiceType.V2NIM_PROVIDED_SERVICE_CLIENT_ANTISPAM_UTIL,
      (core, serviceName, serviceConfig) =>
        new V2NIMClientAntispamUtil(core, serviceName, serviceConfig))
    const options: NIMInitializeOptions = { appkey: appKey }
    this.nim = NIMSdk.newInstance(context, options)
    this.onMessages = onMessages
  }

  async start(accountId: string, token: string): Promise<void> {
    if (!this.listening) {
      this.nim.messageService.on('onReceiveMessages', this.onMessages)
      this.listening = true
    }
    try {
      await this.nim.loginService.login(accountId, token)
    } catch (error) {
      this.detach()
      throw error
    }
  }

  async sendText(conversationId: string, text: string): Promise<void> {
    const message = this.nim.messageCreator.createTextMessage(text)
    await this.nim.messageService.sendMessage(message, conversationId)
  }

  detach(): void {
    if (this.listening) {
      this.nim.messageService.off('onReceiveMessages', this.onMessages)
      this.listening = false
    }
  }

  async logout(): Promise<void> {
    this.detach()
    await this.nim.loginService.logout()
  }
}
