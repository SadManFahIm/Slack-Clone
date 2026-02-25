import { useState } from 'react'
import Avatar from '../UI/Avatar'
import { timeAgo } from '../../lib/utils'
import styles from './MessageItem.module.css'

const QUICK_EMOJIS = ['👍', '❤️', '😂', '🔥']

export default function MessageItem({ message, currentUser, compact, onReact }) {
  const [hovering, setHovering] = useState(false)
  const isOwn = message.user.id === currentUser.uid

  return (
    <div
      className={`${styles.wrap} ${compact ? styles.compact : ''}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Avatar or spacer */}
      <div className={styles.avatarCol}>
        {!compact
          ? <Avatar name={message.user.name} size={36} />
          : <span className={styles.compactTime}>{timeAgo(message.timestamp)}</span>
        }
      </div>

      {/* Body */}
      <div className={styles.body}>
        {!compact && (
          <div className={styles.meta}>
            <span className={`${styles.author} ${isOwn ? styles.ownAuthor : ''}`}>
              {message.user.name}
            </span>
            <span className={styles.time}>{timeAgo(message.timestamp)}</span>
          </div>
        )}

        <p className={styles.content}>{message.content}</p>

        {/* Reactions */}
        {message.reactions.length > 0 && (
          <div className={styles.reactions}>
            {message.reactions.map((r, i) => (
              <button key={i} className={styles.reaction} onClick={() => onReact(r.emoji)}>
                {r.emoji} <span>{r.count}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Hover Actions */}
      {hovering && (
        <div className={styles.actions}>
          {QUICK_EMOJIS.map(emoji => (
            <button key={emoji} className={styles.actionBtn} onClick={() => onReact(emoji)}>
              {emoji}
            </button>
          ))}
          <div className={styles.divider} />
          <button className={styles.replyBtn}>↩ Reply</button>
        </div>
      )}
    </div>
  )
}
