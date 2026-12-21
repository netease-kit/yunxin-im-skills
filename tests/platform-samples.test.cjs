const assert = require('node:assert/strict')
const { test } = require('node:test')
const { EventEmitter } = require('node:events')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

// These tests verify example control flow without connecting test accounts.
// Native compilation and SDK interoperability require target-device testing.
function fixture(platform, { initCode = 0, failLogin = false, weixin = false } = {}) {
  const calls = []
  const events = new EventEmitter()
  const nim = {
    V2NIMMessageService: events,
    messageService: events,
    V2NIMMessageCreator: {
      createTextMessage(text) { calls.push('create'); return { text } }
    },
    init(options) { calls.push(['init', options]); return initCode },
    uninit() { calls.push('uninit') }
  }
  nim.messageCreator = nim.V2NIMMessageCreator
  nim.loginService = nim.V2NIMLoginService = {
    async login(accountId, token) {
      calls.push(['login', accountId, token])
      if (failLogin) throw new Error('login rejected')
    },
    async logout() { calls.push('logout') }
  }
  events.sendMessage = async (message, conversationId) => {
    calls.push(['send', message.text, conversationId])
    return { message }
  }

  const context = { module: { exports: {} } }
  let source
  if (platform === 'electron') {
    source = fs.readFileSync(path.join(__dirname, '../im/sdk/assets/electron/im-session.cjs'), 'utf8')
    context.require = (id) => {
      assert.equal(id, 'node-nim')
      return { V2NIMClient: function () { return nim } }
    }
  } else {
    source = fs.readFileSync(path.join(__dirname, '../im/sdk/assets/uniapp/im-session.js'), 'utf8')
    source = source.replace(/^import V2NIM from [^\n]+\n/, '')
      .replace('export async function connectIM', 'async function connectIM')
      + '\nmodule.exports = { connectIM }\n'
    context.V2NIM = {
      getInstance(options, services) { calls.push(['init', options, services]); return nim }
    }
    context.uni = { getSystemInfoSync: () => ({ uniPlatform: weixin ? 'mp-weixin' : 'app' }) }
  }
  vm.runInNewContext(source, context, { filename: `${platform}-example` })
  return { connectIM: context.module.exports.connectIM, calls, events }
}

for (const platform of ['electron', 'uniapp']) {
  const eventName = platform === 'electron' ? 'receiveMessages' : 'onReceiveMessages'
  test(`${platform} validates credentials before creating the SDK`, async () => {
    const f = fixture(platform)
    await assert.rejects(f.connectIM({ appKey: '', accountId: 'a', token: 'test', onMessages() {} }), /Provide/)
    assert.equal(f.calls.length, 0)
  })

  test(`${platform} logs in, sends, receives and removes the same listener`, async () => {
    const f = fixture(platform)
    const received = []
    const session = await f.connectIM({
      appKey: 'test-app', accountId: 'a', token: 'test-token',
      onMessages: (messages) => received.push(messages)
    })
    assert.equal(f.calls[0][0], 'init')
    assert.equal(f.calls[1][0], 'login')
    assert.equal(f.events.listenerCount(eventName), 1)
    await session.sendText('a|1|b', 'round-trip marker')
    assert.deepEqual(f.calls.at(-1), ['send', 'round-trip marker', 'a|1|b'])
    f.events.emit(eventName, [{ text: 'reply marker' }])
    assert.equal(received[0][0].text, 'reply marker')
    session.detach()
    session.detach()
    assert.equal(f.events.listenerCount(eventName), 0)
    await session.logout()
    assert.equal(f.calls.at(-1), 'logout')
    if (platform === 'electron') {
      session.uninit()
      assert.equal(f.calls.at(-1), 'uninit')
    }
  })

  test(`${platform} removes listeners when login fails`, async () => {
    const f = fixture(platform, { failLogin: true })
    await assert.rejects(f.connectIM({
      appKey: 'test-app', accountId: 'a', token: 'invalid-test-token', onMessages() {}
    }), /login rejected/)
    assert.equal(f.events.listenerCount(eventName), 0)
    if (platform === 'electron') assert.equal(f.calls.at(-1), 'uninit')
  })
}

test('Electron stops after a nonzero initialization result', async () => {
  const f = fixture('electron', { initCode: 17 })
  await assert.rejects(f.connectIM({
    appKey: 'test-app', accountId: 'a', token: 'test-token', onMessages() {}
  }), /initialization failed \(17\)/)
  assert.equal(f.calls.length, 1)
  assert.equal(f.events.listenerCount('receiveMessages'), 0)
})

test('uni-app chooses the WeChat mini-program endpoint', async () => {
  const f = fixture('uniapp', { weixin: true })
  await f.connectIM({ appKey: 'test-app', accountId: 'a', token: 'test-token', onMessages() {} })
  const options = f.calls[0][2].V2NIMLoginServiceConfig
  assert.equal(options.linkUrl, 'wlnimsc0.netease.im')
  assert.equal(options.lbsUrls[0], 'https://lbs.netease.im/lbs/wxwebconf.jsp')
})
