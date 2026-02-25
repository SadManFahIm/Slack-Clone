// ============================================================
// MOCK DATA — Firebase/Supabase দিয়ে replace করো পরে
// ============================================================

export const MOCK_USER = {
  uid: 'user_001',
  displayName: 'Rahim Ahmed',
  email: 'rahim@nexchat.io',
  photoURL: null,
  status: 'online',
}

export const MOCK_CHANNELS = [
  { id: 'ch_001', name: 'general',       details: 'General discussion',  isPrivate: false, unread: 3 },
  { id: 'ch_002', name: 'design',        details: 'UI/UX discussion',    isPrivate: false, unread: 0 },
  { id: 'ch_003', name: 'backend',       details: 'Backend dev',         isPrivate: false, unread: 7 },
  { id: 'ch_004', name: 'announcements', details: 'Team announcements',  isPrivate: false, unread: 1 },
]

export const MOCK_DMS = [
  { id: 'dm_001', name: 'Karim Hassan', status: 'online',  unread: 2 },
  { id: 'dm_002', name: 'Nadia Islam',  status: 'away',    unread: 0 },
  { id: 'dm_003', name: 'Arif Hossain', status: 'offline', unread: 0 },
]

export const MOCK_MESSAGES = {
  ch_001: [
    { id: 'm1', content: 'Good morning everyone! 👋',
      user: { id: 'u2', name: 'Karim Hassan', avatar: null },
      timestamp: Date.now() - 3600000 * 3,
      reactions: [{ emoji: '👋', count: 3 }] },

    { id: 'm2', content: 'Hey team! Quick update — deploy is done ✅',
      user: { id: 'u3', name: 'Nadia Islam', avatar: null },
      timestamp: Date.now() - 3600000 * 2,
      reactions: [] },

    { id: 'm3', content: 'Nice! Let me check the staging environment.',
      user: { id: 'user_001', name: 'Rahim Ahmed', avatar: null },
      timestamp: Date.now() - 3600000,
      reactions: [{ emoji: '🔥', count: 2 }] },

    { id: 'm4', content: 'The new dashboard looks absolutely clean 🎨 Great work @Nadia!',
      user: { id: 'u2', name: 'Karim Hassan', avatar: null },
      timestamp: Date.now() - 1800000,
      reactions: [{ emoji: '❤️', count: 5 }, { emoji: '🎉', count: 2 }] },

    { id: 'm5', content: 'Thanks! Spent the whole weekend on it 😅 The color system is now fully tokenized.',
      user: { id: 'u3', name: 'Nadia Islam', avatar: null },
      timestamp: Date.now() - 900000,
      reactions: [] },
  ],
  ch_002: [
    { id: 'm6', content: 'Should we switch to a design token approach?',
      user: { id: 'u3', name: 'Nadia Islam', avatar: null },
      timestamp: Date.now() - 7200000,
      reactions: [] },
    { id: 'm7', content: '100% yes. Figma Variables + CSS custom properties = 🔥',
      user: { id: 'user_001', name: 'Rahim Ahmed', avatar: null },
      timestamp: Date.now() - 5400000,
      reactions: [{ emoji: '💯', count: 4 }] },
  ],
  ch_003: [
    { id: 'm8', content: 'PostgreSQL migration is ready for review',
      user: { id: 'u2', name: 'Karim Hassan', avatar: null },
      timestamp: Date.now() - 10800000,
      reactions: [] },
    { id: 'm9', content: 'Will review by EOD 👍',
      user: { id: 'user_001', name: 'Rahim Ahmed', avatar: null },
      timestamp: Date.now() - 9000000,
      reactions: [] },
  ],
  ch_004: [],
  dm_001: [
    { id: 'm10', content: 'Hey! Can you review my PR when you get a chance?',
      user: { id: 'dm_001', name: 'Karim Hassan', avatar: null },
      timestamp: Date.now() - 1200000,
      reactions: [] },
    { id: 'm11', content: 'Sure! Sending it now.',
      user: { id: 'user_001', name: 'Rahim Ahmed', avatar: null },
      timestamp: Date.now() - 600000,
      reactions: [] },
  ],
  dm_002: [],
  dm_003: [],
}
