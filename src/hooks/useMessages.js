import { useState, useCallback } from 'react'
import { MOCK_MESSAGES } from '../lib/mockData'
import { generateId } from '../lib/utils'

export function useMessages() {
  const [messages, setMessages] = useState(MOCK_MESSAGES)

  const sendMessage = useCallback((channelId, content, user) => {
    if (!content.trim()) return
    const newMsg = {
      id: generateId(),
      content: content.trim(),
      user: { id: user.uid, name: user.displayName, avatar: user.photoURL },
      timestamp: Date.now(),
      reactions: [],
    }
    setMessages(prev => ({
      ...prev,
      [channelId]: [...(prev[channelId] || []), newMsg],
    }))
  }, [])

  const addReaction = useCallback((channelId, messageId, emoji) => {
    setMessages(prev => ({
      ...prev,
      [channelId]: prev[channelId].map(m => {
        if (m.id !== messageId) return m
        const existing = m.reactions.find(r => r.emoji === emoji)
        if (existing) {
          return { ...m, reactions: m.reactions.map(r => r.emoji === emoji ? { ...r, count: r.count + 1 } : r) }
        }
        return { ...m, reactions: [...m.reactions, { emoji, count: 1 }] }
      }),
    }))
  }, [])

  const getMessages = useCallback((channelId) => {
    return messages[channelId] || []
  }, [messages])

  return { messages, sendMessage, addReaction, getMessages }
}
