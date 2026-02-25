import { useState } from 'react'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import Avatar from '../UI/Avatar'
import styles from './ChatArea.module.css'

export default function ChatArea({
  activeChannel,
  isDM,
  messages,
  currentUser,
  isStarred,
  onToggleStar,
  onSend,
  onReact,
  onOpenCommandPalette,
}) {
  const [search, setSearch] = useState('')

  const displayed = search
    ? messages.filter(m =>
        m.content?.toLowerCase().includes(search.toLowerCase()) ||
        m.user.name.toLowerCase().includes(search.toLowerCase())
      )
    : messages

  return (
    <div className={styles.area}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          {isDM
            ? <Avatar name={activeChannel.name} size={22} status={activeChannel.status} />
            : <span className={styles.hash}>#</span>
          }
          <span className={styles.channelName}>{activeChannel.name}</span>
          {!isDM && <span className={styles.channelDesc}>{activeChannel.details}</span>}
        </div>

        <div className={styles.headerRight}>
          {/* Search */}
          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              className={styles.searchInput}
              placeholder="Search messages..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Star */}
          {!isDM && (
            <button
              className={styles.iconBtn}
              onClick={onToggleStar}
              style={{ color: isStarred ? '#f59e0b' : 'var(--text-secondary)' }}
            >
              <svg width="15" height="15" fill={isStarred ? '#f59e0b' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </button>
          )}

          {/* Members */}
          <button className={styles.iconBtn}>
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <MessageList
        messages={displayed}
        currentUser={currentUser}
        channelId={activeChannel.id}
        onReact={onReact}
      />

      {/* Input */}
      <MessageInput
        channelName={activeChannel.name}
        isDM={isDM}
        onSend={(content) => onSend(activeChannel.id, content, currentUser)}
      />
    </div>
  )
}
