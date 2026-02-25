import { useState } from 'react'
import Avatar from '../UI/Avatar'
import styles from './Sidebar.module.css'

export default function Sidebar({
  currentUser,
  channels,
  dms,
  activeChannel,
  isDM,
  starred,
  onSelectChannel,
  onToggleStar,
  onOpenCommandPalette,
  onLogout,
}) {
  const [sections, setSections] = useState({ starred: true, channels: true, dms: true })
  const [showUserMenu, setShowUserMenu] = useState(false)

  const starredChannels = channels.filter(c => starred.includes(c.id))

  const toggle = (key) => setSections(prev => ({ ...prev, [key]: !prev[key] }))

  return (
    <div className={styles.sidebar}>
      {/* Workspace Header */}
      <div className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
              <rect x="2" y="2" width="10" height="10" rx="3" fill="#fff"/>
              <rect x="16" y="2" width="10" height="10" rx="3" fill="rgba(255,255,255,0.5)"/>
              <rect x="2" y="16" width="10" height="10" rx="3" fill="rgba(255,255,255,0.5)"/>
              <rect x="16" y="16" width="10" height="10" rx="3" fill="#fff"/>
            </svg>
          </div>
          <span className={styles.logoText}>NexChat</span>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.iconBtn} onClick={onOpenCommandPalette} title="Search (⌘K)">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button className={styles.iconBtn} title="New channel">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        {/* Starred */}
        {starredChannels.length > 0 && (
          <Section label="Starred" open={sections.starred} onToggle={() => toggle('starred')}>
            {starredChannels.map(ch => (
              <ChannelItem
                key={ch.id}
                channel={ch}
                active={activeChannel.id === ch.id && !isDM}
                starred
                onClick={() => onSelectChannel(ch, false)}
              />
            ))}
          </Section>
        )}

        {/* Channels */}
        <Section label="Channels" open={sections.channels} onToggle={() => toggle('channels')}>
          {channels.map(ch => (
            <ChannelItem
              key={ch.id}
              channel={ch}
              active={activeChannel.id === ch.id && !isDM}
              starred={starred.includes(ch.id)}
              onClick={() => onSelectChannel(ch, false)}
              onStar={() => onToggleStar(ch.id)}
            />
          ))}
        </Section>

        {/* Direct Messages */}
        <Section label="Direct Messages" open={sections.dms} onToggle={() => toggle('dms')}>
          {dms.map(dm => (
            <div
              key={dm.id}
              className={`${styles.dmItem} ${activeChannel.id === dm.id && isDM ? styles.dmActive : ''}`}
              onClick={() => onSelectChannel({ ...dm, isPrivate: true }, true)}
            >
              <Avatar name={dm.name} size={20} status={dm.status} />
              <span className={`${styles.dmName} ${dm.unread ? styles.dmUnread : ''}`}>{dm.name}</span>
              {dm.unread > 0 && <span className={styles.badge}>{dm.unread}</span>}
            </div>
          ))}
        </Section>
      </nav>

      {/* User Panel */}
      <div className={styles.userPanel}>
        <div className={styles.userInfo} onClick={() => setShowUserMenu(p => !p)}>
          <Avatar name={currentUser.displayName} size={32} status="online" />
          <div className={styles.userText}>
            <div className={styles.userName}>{currentUser.displayName}</div>
            <div className={styles.userStatus}>
              <div className={styles.onlineDot} /> Online
            </div>
          </div>
          <button className={styles.iconBtn}>
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </button>
        </div>

        {showUserMenu && (
          <div className={styles.userMenu}>
            {[
              { icon: '👤', label: 'View Profile' },
              { icon: '⚙️', label: 'Preferences' },
              { icon: '🌙', label: 'Set Status' },
            ].map(item => (
              <div key={item.label} className={styles.menuItem}>
                <span>{item.icon}</span>{item.label}
              </div>
            ))}
            <div className={`${styles.menuItem} ${styles.menuDanger}`} onClick={onLogout}>
              <span>🚪</span>Sign Out
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Section ────────────────────────────────────────────────
function Section({ label, open, onToggle, children }) {
  return (
    <div className={styles.section}>
      <button className={styles.sectionLabel} onClick={onToggle}>
        <svg
          width="10" height="10" viewBox="0 0 10 10" fill="currentColor"
          style={{ transform: open ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.2s' }}
        >
          <path d="M3 2l4 3-4 3z"/>
        </svg>
        {label}
      </button>
      {open && <div>{children}</div>}
    </div>
  )
}

// ── ChannelItem ─────────────────────────────────────────────
function ChannelItem({ channel, active, starred, onClick, onStar }) {
  return (
    <div
      className={`${styles.channelItem} ${active ? styles.channelActive : ''} ${channel.unread ? styles.channelUnread : ''}`}
      onClick={onClick}
    >
      <span className={styles.channelPrefix}>#</span>
      <span className={styles.channelName}>{channel.name}</span>
      {channel.unread > 0 && <span className={styles.badge}>{channel.unread}</span>}
      {starred && <span className={styles.star}>★</span>}
    </div>
  )
}
