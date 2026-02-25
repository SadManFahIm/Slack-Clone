// ============================================================
// Utility Functions
// ============================================================

export function timeAgo(timestamp) {
  const diff = Date.now() - timestamp
  if (diff < 60000)      return 'just now'
  if (diff < 3600000)    return `${Math.floor(diff / 60000)}m ago`
  if (diff < 86400000)   return `${Math.floor(diff / 3600000)}h ago`
  return `${Math.floor(diff / 86400000)}d ago`
}

export function getInitials(name) {
  return name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '?'
}

export function getAvatarColor(name) {
  const colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b',
    '#10b981', '#3b82f6', '#ef4444', '#14b8a6',
  ]
  let hash = 0
  for (const c of (name || '')) hash = c.charCodeAt(0) + ((hash << 5) - hash)
  return colors[Math.abs(hash) % colors.length]
}

export function generateId() {
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}
