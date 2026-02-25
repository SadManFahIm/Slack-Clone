import { useEffect, useRef } from 'react'
import MessageItem from './MessageItem'
import styles from './MessageList.module.css'

export default function MessageList({ messages, currentUser, channelId, onReact }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>💬</div>
        <p>Start the conversation!</p>
      </div>
    )
  }

  return (
    <div className={styles.list}>
      {messages.map((msg, idx) => {
        const prev = messages[idx - 1]
        const compact =
          prev &&
          prev.user.id === msg.user.id &&
          msg.timestamp - prev.timestamp < 300000

        return (
          <MessageItem
            key={msg.id}
            message={msg}
            currentUser={currentUser}
            compact={compact}
            onReact={(emoji) => onReact(channelId, msg.id, emoji)}
          />
        )
      })}
      <div ref={bottomRef} />
    </div>
  )
}
