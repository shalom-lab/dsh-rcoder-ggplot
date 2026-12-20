export function uuid() {
  return globalThis.crypto?.randomUUID?.() ?? `rcoder-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function createConversations() {
  const store = new Map()
  const trim = (conversation) => {
    if (conversation.messages.length > 60) conversation.messages = conversation.messages.slice(-60)
    let plotsKept = 0
    for (let i = conversation.messages.length - 1; i >= 0; i--) {
      const message = conversation.messages[i]
      if (message.run?.plots?.length) {
        if (plotsKept >= 3) message.run = { ...message.run, plots: [] }
        else plotsKept += 1
      }
    }
    let imagesKept = 0
    for (let i = conversation.messages.length - 1; i >= 0; i--) {
      const message = conversation.messages[i]
      if (message.images?.length) {
        if (imagesKept >= 6) message.images = []
        else imagesKept += 1
      }
    }
  }
  return {
    get(id) {
      return store.get(id)
    },
    ensure(id) {
      let conversation = store.get(id)
      if (!conversation) {
        conversation = { id, messages: [], createdAt: Date.now(), updatedAt: Date.now() }
        store.set(id, conversation)
        if (store.size > 12) {
          const oldest = [...store.values()].sort((a, b) => a.updatedAt - b.updatedAt)[0]
          if (oldest) store.delete(oldest.id)
        }
      }
      return conversation
    },
    append(id, message) {
      const conversation = this.ensure(id)
      conversation.messages.push({ id: uuid(), time: Date.now(), ...message })
      conversation.updatedAt = Date.now()
      trim(conversation)
      return conversation
    },
    reset(id) {
      store.delete(id)
    },
    list() {
      return [...store.values()]
        .map((conversation) => {
          const firstUser = conversation.messages.find((message) => message.role === 'user' && message.text)
          const last = [...conversation.messages].reverse().find((message) => message.text)
          return {
            id: conversation.id,
            title: (firstUser?.text || '新对话').replace(/\s+/g, ' ').trim().slice(0, 60),
            preview: (last?.text || '').replace(/\s+/g, ' ').trim().slice(0, 120),
            createdAt: conversation.createdAt,
            updatedAt: conversation.updatedAt,
            messageCount: conversation.messages.length,
          }
        })
        .sort((a, b) => b.updatedAt - a.updatedAt)
    },
  }
}
