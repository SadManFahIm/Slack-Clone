import { getInitials, getAvatarColor } from '../../lib/utils'
import styles from './Avatar.module.css'

const STATUS_COLORS = {
  online:  'var(--status-online)',
  away:    'var(--status-away)',
  offline: 'var(--status-offline)',
}

export default function Avatar({ name, size = 32, status }) {
  const bg = getAvatarColor(name)

  return (
    <div className={styles.wrapper} style={{ width: size, height: size }}>
      <div
        className={styles.avatar}
        style={{ background: bg, fontSize: size * 0.38, width: size, height: size }}
      >
        {getInitials(name)}
      </div>
      {status && (
        <div
          className={styles.status}
          style={{
            background: STATUS_COLORS[status] || STATUS_COLORS.offline,
            width: size * 0.32,
            height: size * 0.32,
          }}
        />
      )}
    </div>
  )
}
