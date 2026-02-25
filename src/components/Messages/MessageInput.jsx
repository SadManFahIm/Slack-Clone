import { useState, useRef } from 'react'
import styles from './MessageInput.module.css'

export default function MessageInput({ channelName, isDM, onSend }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  const handleSend = () => {
    if (!value.trim()) return
    onSend(value)
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = (e) => {
    e.target.style.height = 'auto'
    e.target.style.height = Math.min(e.target.scrollHeight, 160) + 'px'
  }

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder={`Message ${isDM ? '' : '#'}${channelName}`}
          className={styles.textarea}
        />
        <div className={styles.actions}>
          <button className={styles.iconBtn} title="Attach file">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
            </svg>
          </button>
          <button className={styles.iconBtn} title="Emoji">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M8 13s1.5 2 4 2 4-2 4-2"/>
              <line x1="9" x2="9.01" y1="9" y2="9"/>
              <line x1="15" x2="15.01" y1="9" y2="9"/>
            </svg>
          </button>
          <button
            className={`${styles.sendBtn} ${value.trim() ? styles.sendActive : ''}`}
            disabled={!value.trim()}
            onClick={handleSend}
          >
            Send
          </button>
        </div>
      </div>
      <p className={styles.hint}>
        Enter to send · Shift+Enter for new line ·{' '}
        <kbd className={styles.kbd}>⌘K</kbd> to search
      </p>
    </div>
  )
}
