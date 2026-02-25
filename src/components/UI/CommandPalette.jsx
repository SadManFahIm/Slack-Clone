import { useState, useEffect } from 'react'
import styles from './CommandPalette.module.css'

export default function CommandPalette({ channels, dms, onSelect, onClose }) {
  const [query, setQuery] = useState('')

  // ESC to close
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const filteredChannels = channels.filter(c =>
    !query || c.name.toLowerCase().includes(query.toLowerCase())
  )
  const filteredDMs = dms.filter(d =>
    !query || d.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.panel} onClick={e => e.stopPropagation()}>
        {/* Search input */}
        <div className={styles.searchRow}>
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search channels, people..."
            className={styles.input}
          />
          <kbd className={styles.esc}>ESC</kbd>
        </div>

        {/* Results */}
        <div className={styles.results}>
          {filteredChannels.length > 0 && (
            <div>
              <p className={styles.groupLabel}>Channels</p>
              {filteredChannels.map(ch => (
                <div
                  key={ch.id}
                  className={styles.item}
                  onClick={() => { onSelect(ch, false); onClose() }}
                >
                  <span className={styles.prefix}>#</span>
                  <span>{ch.name}</span>
                </div>
              ))}
            </div>
          )}
          {filteredDMs.length > 0 && (
            <div>
              <p className={styles.groupLabel}>Direct Messages</p>
              {filteredDMs.map(dm => (
                <div
                  key={dm.id}
                  className={styles.item}
                  onClick={() => { onSelect(dm, true); onClose() }}
                >
                  <span className={styles.prefix}>@</span>
                  <span>{dm.name}</span>
                </div>
              ))}
            </div>
          )}
          {filteredChannels.length === 0 && filteredDMs.length === 0 && (
            <p className={styles.empty}>No results for "{query}"</p>
          )}
        </div>
      </div>
    </div>
  )
}
