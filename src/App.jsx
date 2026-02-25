import { useEffect, useState } from 'react'
import AuthScreen from './components/Auth/AuthScreen'
import Sidebar from './components/Sidebar/Sidebar'
import ChatArea from './components/Messages/ChatArea'
import CommandPalette from './components/UI/CommandPalette'
import { useAuth } from './hooks/useAuth'
import { useChannels } from './hooks/useChannels'
import { useMessages } from './hooks/useMessages'

export default function App() {
  const { user, loading, error, login, register, logout } = useAuth()
  const {
    channels, dms, activeChannel, isDM,
    starred, selectChannel, toggleStar, isStarred,
  } = useChannels()
  const { getMessages, sendMessage, addReaction } = useMessages()

  const [showPalette, setShowPalette] = useState(false)

  // ⌘K shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setShowPalette(p => !p)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Not logged in → Auth screen
  if (!user) {
    return (
      <AuthScreen
        onLogin={login}
        onRegister={register}
        loading={loading}
        error={error}
      />
    )
  }

  const messages = getMessages(activeChannel.id)

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Command Palette */}
      {showPalette && (
        <CommandPalette
          channels={channels}
          dms={dms}
          onSelect={(ch, dm) => selectChannel(ch, dm)}
          onClose={() => setShowPalette(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        currentUser={user}
        channels={channels}
        dms={dms}
        activeChannel={activeChannel}
        isDM={isDM}
        starred={starred}
        onSelectChannel={selectChannel}
        onToggleStar={toggleStar}
        onOpenCommandPalette={() => setShowPalette(true)}
        onLogout={logout}
      />

      {/* Chat */}
      <ChatArea
        activeChannel={activeChannel}
        isDM={isDM}
        messages={messages}
        currentUser={user}
        isStarred={isStarred(activeChannel.id)}
        onToggleStar={() => toggleStar(activeChannel.id)}
        onSend={sendMessage}
        onReact={addReaction}
        onOpenCommandPalette={() => setShowPalette(true)}
      />
    </div>
  )
}
