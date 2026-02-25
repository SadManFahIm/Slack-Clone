import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// MOCK DATA & STATE (Firebase replace করা হবে Supabase দিয়ে)
// ============================================================
const MOCK_USER = {
  uid: "user_001",
  displayName: "Rahim Ahmed",
  email: "rahim@nexchat.io",
  photoURL: null,
  status: "online",
};

const MOCK_CHANNELS = [
  {
    id: "ch_001",
    name: "general",
    details: "General discussion",
    isPrivate: false,
    unread: 3,
  },
  {
    id: "ch_002",
    name: "design",
    details: "UI/UX discussion",
    isPrivate: false,
    unread: 0,
  },
  {
    id: "ch_003",
    name: "backend",
    details: "Backend dev",
    isPrivate: false,
    unread: 7,
  },
  {
    id: "ch_004",
    name: "announcements",
    details: "Team announcements",
    isPrivate: false,
    unread: 1,
  },
];

const MOCK_DMS = [
  { id: "dm_001", name: "Karim Hassan", status: "online", unread: 2 },
  { id: "dm_002", name: "Nadia Islam", status: "away", unread: 0 },
  { id: "dm_003", name: "Arif Hossain", status: "offline", unread: 0 },
];

const MOCK_MESSAGES = {
  ch_001: [
    {
      id: "m1",
      content: "Good morning everyone! 👋",
      user: { id: "u2", name: "Karim Hassan", avatar: null },
      timestamp: Date.now() - 3600000 * 3,
      reactions: [{ emoji: "👋", count: 3 }],
    },
    {
      id: "m2",
      content: "Hey team! Quick update — deploy is done ✅",
      user: { id: "u3", name: "Nadia Islam", avatar: null },
      timestamp: Date.now() - 3600000 * 2,
      reactions: [],
    },
    {
      id: "m3",
      content: "Nice! Let me check the staging environment.",
      user: { id: "user_001", name: "Rahim Ahmed", avatar: null },
      timestamp: Date.now() - 3600000,
      reactions: [{ emoji: "🔥", count: 2 }],
    },
    {
      id: "m4",
      content: "The new dashboard looks absolutely clean 🎨 Great work @Nadia!",
      user: { id: "u2", name: "Karim Hassan", avatar: null },
      timestamp: Date.now() - 1800000,
      reactions: [
        { emoji: "❤️", count: 5 },
        { emoji: "🎉", count: 2 },
      ],
    },
    {
      id: "m5",
      content:
        "Thanks! Spent the whole weekend on it 😅 The color system is now fully tokenized.",
      user: { id: "u3", name: "Nadia Islam", avatar: null },
      timestamp: Date.now() - 900000,
      reactions: [],
    },
  ],
  ch_002: [
    {
      id: "m6",
      content: "Should we switch to a design token approach?",
      user: { id: "u3", name: "Nadia Islam", avatar: null },
      timestamp: Date.now() - 7200000,
      reactions: [],
    },
    {
      id: "m7",
      content: "100% yes. Figma Variables + CSS custom properties = 🔥",
      user: { id: "user_001", name: "Rahim Ahmed", avatar: null },
      timestamp: Date.now() - 5400000,
      reactions: [{ emoji: "💯", count: 4 }],
    },
  ],
  ch_003: [
    {
      id: "m8",
      content: "PostgreSQL migration is ready for review",
      user: { id: "u2", name: "Karim Hassan", avatar: null },
      timestamp: Date.now() - 10800000,
      reactions: [],
    },
    {
      id: "m9",
      content: "Will review by EOD 👍",
      user: { id: "user_001", name: "Rahim Ahmed", avatar: null },
      timestamp: Date.now() - 9000000,
      reactions: [],
    },
  ],
  ch_004: [],
  dm_001: [
    {
      id: "m10",
      content: "Hey! Can you review my PR when you get a chance?",
      user: { id: "dm_001", name: "Karim Hassan", avatar: null },
      timestamp: Date.now() - 1200000,
      reactions: [],
    },
    {
      id: "m11",
      content: "Sure! Sending it now.",
      user: { id: "user_001", name: "Rahim Ahmed", avatar: null },
      timestamp: Date.now() - 600000,
      reactions: [],
    },
  ],
};

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
function timeAgo(timestamp) {
  const diff = Date.now() - timestamp;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

function getInitials(name) {
  return (
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "?"
  );
}

function getAvatarColor(name) {
  const colors = [
    "#6366f1",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#ef4444",
    "#14b8a6",
  ];
  let hash = 0;
  for (let c of name || "") hash = c.charCodeAt(0) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

// ============================================================
// AVATAR COMPONENT
// ============================================================
function Avatar({ name, size = 32, status }) {
  const color = getAvatarColor(name);
  const statusColors = {
    online: "#22c55e",
    away: "#f59e0b",
    offline: "#6b7280",
  };
  return (
    <div
      style={{ position: "relative", display: "inline-flex", flexShrink: 0 }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: size * 0.38,
          fontWeight: 700,
          color: "#fff",
          fontFamily: "inherit",
          letterSpacing: "-0.02em",
        }}
      >
        {getInitials(name)}
      </div>
      {status && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: size * 0.32,
            height: size * 0.32,
            borderRadius: "50%",
            background: statusColors[status] || statusColors.offline,
            border: "2px solid #0f0f13",
          }}
        />
      )}
    </div>
  );
}

// ============================================================
// AUTH SCREEN
// ============================================================
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    email: "demo@nexchat.io",
    password: "demo123",
    name: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("সব field পূরণ করুন");
      return;
    }
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      onLogin(MOCK_USER);
    }, 1000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f13",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Outfit', 'Inter', sans-serif",
        backgroundImage:
          "radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.1) 0%, transparent 50%)",
      }}
    >
      <div style={{ width: "100%", maxWidth: 420, padding: "0 24px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              background: "rgba(99,102,241,0.12)",
              borderRadius: 16,
              border: "1px solid rgba(99,102,241,0.25)",
              marginBottom: 24,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect x="2" y="2" width="10" height="10" rx="3" fill="#6366f1" />
              <rect
                x="16"
                y="2"
                width="10"
                height="10"
                rx="3"
                fill="#8b5cf6"
                opacity="0.7"
              />
              <rect
                x="2"
                y="16"
                width="10"
                height="10"
                rx="3"
                fill="#8b5cf6"
                opacity="0.7"
              />
              <rect
                x="16"
                y="16"
                width="10"
                height="10"
                rx="3"
                fill="#6366f1"
              />
            </svg>
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#fff",
                letterSpacing: "-0.04em",
              }}
            >
              NexChat
            </span>
          </div>
          <p style={{ color: "#6b7280", fontSize: 14, margin: 0 }}>
            Your modern team workspace
          </p>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            background: "#1a1a24",
            borderRadius: 12,
            padding: 4,
            marginBottom: 28,
          }}
        >
          {["login", "register"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                flex: 1,
                padding: "10px 0",
                borderRadius: 9,
                border: "none",
                cursor: "pointer",
                background: mode === m ? "#6366f1" : "transparent",
                color: mode === m ? "#fff" : "#6b7280",
                fontWeight: 600,
                fontSize: 14,
                transition: "all 0.2s",
                fontFamily: "inherit",
              }}
            >
              {m === "login" ? "Sign In" : "Create Account"}
            </button>
          ))}
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 14 }}
        >
          {mode === "register" && (
            <input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={inputStyle}
            />
          )}
          <input
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={inputStyle}
          />
          {error && (
            <p style={{ color: "#ef4444", fontSize: 13, margin: 0 }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "13px 0",
              background: loading
                ? "#4c4f7a"
                : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              fontSize: 15,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "inherit",
              boxShadow: loading ? "none" : "0 4px 24px rgba(99,102,241,0.4)",
              transition: "all 0.2s",
              marginTop: 4,
            }}
          >
            {loading
              ? "Signing in..."
              : mode === "login"
                ? "Sign In →"
                : "Create Account →"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            color: "#4b5563",
            fontSize: 12,
            marginTop: 28,
          }}
        >
          Demo: demo@nexchat.io / demo123
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px 16px",
  background: "#1a1a24",
  border: "1px solid #2d2d3d",
  borderRadius: 10,
  color: "#e5e7eb",
  fontSize: 14,
  outline: "none",
  fontFamily: "'Outfit', sans-serif",
  transition: "border-color 0.2s",
  width: "100%",
  boxSizing: "border-box",
};

// ============================================================
// MAIN APP
// ============================================================
export default function NexChat() {
  const [user, setUser] = useState(null);
  const [channels] = useState(MOCK_CHANNELS);
  const [dms] = useState(MOCK_DMS);
  const [activeChannel, setActiveChannel] = useState(MOCK_CHANNELS[0]);
  const [isDM, setIsDM] = useState(false);
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [messageInput, setMessageInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [starredChannels, setStarredChannels] = useState(["ch_001"]);
  const [sidebarSection, setSidebarSection] = useState({
    starred: true,
    channels: true,
    dms: true,
  });
  const [typingUsers] = useState([]);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [theme] = useState("dark");
  const [showEmojiPicker, setShowEmojiPicker] = useState(null); // message id
  const [showUserMenu, setShowUserMenu] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeChannel]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setShowCommandPalette((p) => !p);
      }
      if (e.key === "Escape") {
        setShowCommandPalette(false);
        setShowUserMenu(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const activeMessages = messages[activeChannel.id] || [];
  const filteredMessages = searchTerm
    ? activeMessages.filter(
        (m) =>
          m.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          m.user.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : activeMessages;

  const sendMessage = useCallback(() => {
    if (!messageInput.trim()) return;
    const newMsg = {
      id: `m_${Date.now()}`,
      content: messageInput.trim(),
      user: { id: user.uid, name: user.displayName, avatar: null },
      timestamp: Date.now(),
      reactions: [],
    };
    setMessages((prev) => ({
      ...prev,
      [activeChannel.id]: [...(prev[activeChannel.id] || []), newMsg],
    }));
    setMessageInput("");
    inputRef.current?.focus();
  }, [messageInput, user, activeChannel]);

  const addReaction = (msgId, emoji) => {
    setMessages((prev) => ({
      ...prev,
      [activeChannel.id]: prev[activeChannel.id].map((m) => {
        if (m.id !== msgId) return m;
        const existing = m.reactions.find((r) => r.emoji === emoji);
        if (existing) {
          return {
            ...m,
            reactions: m.reactions.map((r) =>
              r.emoji === emoji ? { ...r, count: r.count + 1 } : r,
            ),
          };
        }
        return { ...m, reactions: [...m.reactions, { emoji, count: 1 }] };
      }),
    }));
    setShowEmojiPicker(null);
  };

  const toggleStar = (channelId) => {
    setStarredChannels((prev) =>
      prev.includes(channelId)
        ? prev.filter((c) => c !== channelId)
        : [...prev, channelId],
    );
  };

  if (!user) return <AuthScreen onLogin={setUser} />;

  const EMOJIS = ["👍", "❤️", "😂", "🎉", "🔥", "👀", "💯", "🚀"];

  const getTotalUnread = () =>
    [...channels, ...dms].reduce((acc, c) => acc + (c.unread || 0), 0);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: "#0f0f13",
        fontFamily: "'Outfit', 'Inter', sans-serif",
        color: "#e5e7eb",
        overflow: "hidden",
      }}
    >
      {/* ========== COMMAND PALETTE ========== */}
      {showCommandPalette && (
        <div
          onClick={() => setShowCommandPalette(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            zIndex: 1000,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: 120,
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 560,
              background: "#1a1a24",
              borderRadius: 16,
              border: "1px solid #2d2d3d",
              boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "14px 18px",
                borderBottom: "1px solid #2d2d3d",
                gap: 10,
              }}
            >
              <span style={{ fontSize: 16 }}>🔍</span>
              <input
                autoFocus
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
                placeholder="Search channels, messages, people..."
                style={{
                  ...inputStyle,
                  border: "none",
                  background: "transparent",
                  flex: 1,
                  padding: 0,
                  fontSize: 15,
                }}
              />
              <kbd
                style={{
                  background: "#2d2d3d",
                  color: "#9ca3af",
                  padding: "3px 7px",
                  borderRadius: 5,
                  fontSize: 11,
                }}
              >
                ESC
              </kbd>
            </div>
            <div style={{ padding: 8 }}>
              <p
                style={{
                  color: "#4b5563",
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  padding: "6px 10px 4px",
                  margin: 0,
                }}
              >
                Channels
              </p>
              {channels
                .filter(
                  (c) =>
                    !commandQuery ||
                    c.name.includes(commandQuery.toLowerCase()),
                )
                .map((ch) => (
                  <div
                    key={ch.id}
                    onClick={() => {
                      setActiveChannel(ch);
                      setIsDM(false);
                      setShowCommandPalette(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "9px 10px",
                      borderRadius: 8,
                      cursor: "pointer",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#2d2d3d")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <span style={{ color: "#6b7280", fontSize: 15 }}>#</span>
                    <span style={{ fontSize: 14 }}>{ch.name}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* ========== SIDEBAR ========== */}
      <div
        style={{
          width: 260,
          background: "#13131a",
          borderRight: "1px solid #1f1f2e",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
        }}
      >
        {/* Workspace Header */}
        <div
          style={{
            padding: "14px 16px",
            borderBottom: "1px solid #1f1f2e",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div
              style={{
                width: 28,
                height: 28,
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                borderRadius: 7,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                <rect x="2" y="2" width="10" height="10" rx="3" fill="#fff" />
                <rect x="16" y="16" width="10" height="10" rx="3" fill="#fff" />
                <rect
                  x="16"
                  y="2"
                  width="10"
                  height="10"
                  rx="3"
                  fill="rgba(255,255,255,0.5)"
                />
                <rect
                  x="2"
                  y="16"
                  width="10"
                  height="10"
                  rx="3"
                  fill="rgba(255,255,255,0.5)"
                />
              </svg>
            </div>
            <span
              style={{
                fontWeight: 800,
                fontSize: 15,
                letterSpacing: "-0.02em",
              }}
            >
              NexChat
            </span>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button
              onClick={() => setShowCommandPalette(true)}
              title="⌘K"
              style={iconBtnStyle}
            >
              <svg
                width="14"
                height="14"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#9ca3af"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button style={iconBtnStyle} title="New channel">
              <svg
                width="14"
                height="14"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#9ca3af"
                strokeWidth="2.5"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Nav */}
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
          {/* Starred */}
          {starredChannels.length > 0 && (
            <SidebarSection
              label="Starred"
              open={sidebarSection.starred}
              onToggle={() =>
                setSidebarSection((p) => ({ ...p, starred: !p.starred }))
              }
            >
              {channels
                .filter((c) => starredChannels.includes(c.id))
                .map((ch) => (
                  <SidebarItem
                    key={ch.id}
                    label={ch.name}
                    prefix="#"
                    active={activeChannel.id === ch.id && !isDM}
                    unread={ch.unread}
                    onClick={() => {
                      setActiveChannel(ch);
                      setIsDM(false);
                    }}
                  />
                ))}
            </SidebarSection>
          )}

          {/* Channels */}
          <SidebarSection
            label="Channels"
            open={sidebarSection.channels}
            onToggle={() =>
              setSidebarSection((p) => ({ ...p, channels: !p.channels }))
            }
          >
            {channels.map((ch) => (
              <SidebarItem
                key={ch.id}
                label={ch.name}
                prefix="#"
                active={activeChannel.id === ch.id && !isDM}
                unread={ch.unread}
                onClick={() => {
                  setActiveChannel(ch);
                  setIsDM(false);
                }}
              />
            ))}
          </SidebarSection>

          {/* Direct Messages */}
          <SidebarSection
            label="Direct Messages"
            open={sidebarSection.dms}
            onToggle={() => setSidebarSection((p) => ({ ...p, dms: !p.dms }))}
          >
            {dms.map((dm) => (
              <div
                key={dm.id}
                onClick={() => {
                  setActiveChannel({ ...dm, isPrivate: true });
                  setIsDM(true);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "5px 16px",
                  cursor: "pointer",
                  borderRadius: 6,
                  margin: "1px 6px",
                  background:
                    activeChannel.id === dm.id && isDM
                      ? "rgba(99,102,241,0.15)"
                      : "transparent",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (!(activeChannel.id === dm.id && isDM))
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
                onMouseLeave={(e) => {
                  if (!(activeChannel.id === dm.id && isDM))
                    e.currentTarget.style.background = "transparent";
                }}
              >
                <Avatar name={dm.name} size={20} status={dm.status} />
                <span
                  style={{
                    fontSize: 13.5,
                    flex: 1,
                    color: dm.unread ? "#e5e7eb" : "#9ca3af",
                    fontWeight: dm.unread ? 600 : 400,
                  }}
                >
                  {dm.name}
                </span>
                {dm.unread > 0 && (
                  <span
                    style={{
                      background: "#6366f1",
                      color: "#fff",
                      borderRadius: 99,
                      padding: "1px 6px",
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    {dm.unread}
                  </span>
                )}
              </div>
            ))}
          </SidebarSection>
        </div>

        {/* User Panel */}
        <div style={{ borderTop: "1px solid #1f1f2e", padding: "12px 14px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              position: "relative",
            }}
            onClick={() => setShowUserMenu((p) => !p)}
          >
            <Avatar name={user.displayName} size={32} status="online" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#e5e7eb",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {user.displayName}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "#22c55e",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#22c55e",
                  }}
                />
                Online
              </div>
            </div>
            <button style={iconBtnStyle} title="Settings">
              <svg
                width="13"
                height="13"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#9ca3af"
                strokeWidth="2"
              >
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
            {showUserMenu && (
              <div
                style={{
                  position: "absolute",
                  bottom: "110%",
                  left: 0,
                  right: 0,
                  background: "#1a1a24",
                  border: "1px solid #2d2d3d",
                  borderRadius: 10,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                  zIndex: 100,
                  overflow: "hidden",
                }}
              >
                {[
                  { icon: "👤", label: "View Profile" },
                  { icon: "⚙️", label: "Preferences" },
                  { icon: "🌙", label: "Set Status" },
                  {
                    icon: "🚪",
                    label: "Sign Out",
                    danger: true,
                    action: () => setUser(null),
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    onClick={item.action}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 14px",
                      cursor: "pointer",
                      fontSize: 13,
                      color: item.danger ? "#ef4444" : "#e5e7eb",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#2d2d3d")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <span>{item.icon}</span> {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========== MAIN CONTENT ========== */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          minWidth: 0,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "0 20px",
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #1f1f2e",
            background: "#13131a",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {isDM ? (
                <Avatar
                  name={activeChannel.name}
                  size={22}
                  status={activeChannel.status}
                />
              ) : (
                <span
                  style={{ color: "#6b7280", fontSize: 18, fontWeight: 300 }}
                >
                  #
                </span>
              )}
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 15,
                  letterSpacing: "-0.01em",
                }}
              >
                {activeChannel.name}
              </span>
            </div>
            {!isDM && (
              <span style={{ color: "#4b5563", fontSize: 12 }}>
                {activeChannel.details}
              </span>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search messages..."
                style={{
                  ...inputStyle,
                  padding: "7px 12px 7px 32px",
                  fontSize: 13,
                  width: 180,
                  borderRadius: 8,
                }}
              />
              <svg
                style={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                }}
                width="12"
                height="12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#6b7280"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            {/* Star button */}
            {!isDM && (
              <button
                onClick={() => toggleStar(activeChannel.id)}
                style={{
                  ...iconBtnStyle,
                  color: starredChannels.includes(activeChannel.id)
                    ? "#f59e0b"
                    : "#6b7280",
                }}
              >
                <svg
                  width="15"
                  height="15"
                  fill={
                    starredChannels.includes(activeChannel.id)
                      ? "#f59e0b"
                      : "none"
                  }
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            )}
            <button style={iconBtnStyle}>
              <svg
                width="15"
                height="15"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#9ca3af"
                strokeWidth="2"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 20px 8px",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {filteredMessages.length === 0 && (
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}
            >
              <div style={{ fontSize: 48 }}>💬</div>
              <p style={{ color: "#4b5563", fontSize: 14 }}>
                {searchTerm
                  ? "No messages found"
                  : `Start the conversation in #${activeChannel.name}`}
              </p>
            </div>
          )}

          {filteredMessages.map((msg, idx) => {
            const isOwn = msg.user.id === user.uid;
            const prevMsg = filteredMessages[idx - 1];
            const isSameUser =
              prevMsg &&
              prevMsg.user.id === msg.user.id &&
              msg.timestamp - prevMsg.timestamp < 300000;

            return (
              <div
                key={msg.id}
                style={{
                  display: "flex",
                  gap: 10,
                  padding: "3px 6px",
                  borderRadius: 8,
                  marginTop: isSameUser ? 0 : 8,
                  position: "relative",
                  group: true,
                }}
                onMouseEnter={(e) =>
                  e.currentTarget.querySelector(".msg-actions")?.style &&
                  (e.currentTarget.querySelector(".msg-actions").style.opacity =
                    "1")
                }
                onMouseLeave={(e) =>
                  e.currentTarget.querySelector(".msg-actions")?.style &&
                  (e.currentTarget.querySelector(".msg-actions").style.opacity =
                    "0")
                }
              >
                {/* Avatar or spacer */}
                <div style={{ width: 36, flexShrink: 0 }}>
                  {!isSameUser && <Avatar name={msg.user.name} size={36} />}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  {!isSameUser && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 8,
                        marginBottom: 3,
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: 14,
                          color: isOwn ? "#818cf8" : "#e5e7eb",
                        }}
                      >
                        {msg.user.name}
                      </span>
                      <span style={{ fontSize: 11, color: "#4b5563" }}>
                        {timeAgo(msg.timestamp)}
                      </span>
                    </div>
                  )}
                  <div
                    style={{
                      fontSize: 14,
                      color: "#d1d5db",
                      lineHeight: 1.6,
                      wordBreak: "break-word",
                    }}
                  >
                    {msg.content}
                  </div>

                  {/* Reactions */}
                  {msg.reactions.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 4,
                        marginTop: 4,
                      }}
                    >
                      {msg.reactions.map((r, i) => (
                        <button
                          key={i}
                          onClick={() => addReaction(msg.id, r.emoji)}
                          style={{
                            background: "rgba(99,102,241,0.12)",
                            border: "1px solid rgba(99,102,241,0.25)",
                            borderRadius: 6,
                            padding: "2px 7px",
                            cursor: "pointer",
                            fontSize: 12,
                            color: "#e5e7eb",
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                            transition: "background 0.15s",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background =
                              "rgba(99,102,241,0.25)")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background =
                              "rgba(99,102,241,0.12)")
                          }
                        >
                          {r.emoji}{" "}
                          <span style={{ fontWeight: 600 }}>{r.count}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Hover Actions */}
                <div
                  className="msg-actions"
                  style={{
                    position: "absolute",
                    right: 8,
                    top: -10,
                    opacity: 0,
                    transition: "opacity 0.15s",
                    display: "flex",
                    gap: 2,
                    background: "#1a1a24",
                    border: "1px solid #2d2d3d",
                    borderRadius: 8,
                    padding: "3px 4px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  }}
                >
                  {["👍", "❤️", "😂", "🔥"].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => addReaction(msg.id, emoji)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "2px 4px",
                        borderRadius: 4,
                        fontSize: 14,
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#2d2d3d")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "none")
                      }
                    >
                      {emoji}
                    </button>
                  ))}
                  <div
                    style={{
                      width: 1,
                      background: "#2d2d3d",
                      margin: "2px 2px",
                    }}
                  />
                  <button
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "2px 4px",
                      borderRadius: 4,
                      fontSize: 11,
                      color: "#9ca3af",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#2d2d3d")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "none")
                    }
                  >
                    ↩ Reply
                  </button>
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {typingUsers.length > 0 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "4px 52px",
                color: "#9ca3af",
                fontSize: 13,
              }}
            >
              <div style={{ display: "flex", gap: 3 }}>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#6366f1",
                      animation: `bounce 1.4s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
              {typingUsers.map((u) => u.name).join(", ")} is typing...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div style={{ padding: "12px 20px 16px", flexShrink: 0 }}>
          <div
            style={{
              background: "#1a1a24",
              border: "1px solid #2d2d3d",
              borderRadius: 12,
              padding: "8px 12px",
              display: "flex",
              alignItems: "flex-end",
              gap: 8,
              transition: "border-color 0.2s",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            <textarea
              ref={inputRef}
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder={`Message ${isDM ? "" : "#"}${activeChannel.name}`}
              rows={1}
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#e5e7eb",
                fontSize: 14,
                resize: "none",
                fontFamily: "'Outfit', sans-serif",
                lineHeight: 1.6,
                maxHeight: 160,
                overflowY: "auto",
              }}
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height =
                  Math.min(e.target.scrollHeight, 160) + "px";
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                flexShrink: 0,
              }}
            >
              <button
                style={{ ...iconBtnStyle, padding: "6px" }}
                title="Attach file"
              >
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="#9ca3af"
                  strokeWidth="2"
                >
                  <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </button>
              <button style={{ ...iconBtnStyle, padding: "6px" }} title="Emoji">
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="#9ca3af"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 13s1.5 2 4 2 4-2 4-2" />
                  <line x1="9" x2="9.01" y1="9" y2="9" />
                  <line x1="15" x2="15.01" y1="9" y2="9" />
                </svg>
              </button>
              <button
                onClick={sendMessage}
                disabled={!messageInput.trim()}
                style={{
                  padding: "6px 14px",
                  background: messageInput.trim()
                    ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                    : "#2d2d3d",
                  border: "none",
                  borderRadius: 8,
                  color: messageInput.trim() ? "#fff" : "#6b7280",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: messageInput.trim() ? "pointer" : "not-allowed",
                  transition: "all 0.2s",
                  fontFamily: "inherit",
                  letterSpacing: "-0.01em",
                }}
              >
                Send
              </button>
            </div>
          </div>
          <p
            style={{
              color: "#374151",
              fontSize: 11,
              marginTop: 6,
              textAlign: "center",
            }}
          >
            Enter to send · Shift+Enter for new line ·{" "}
            <kbd
              style={{
                background: "#1f1f2e",
                padding: "1px 5px",
                borderRadius: 3,
                fontSize: 10,
              }}
            >
              ⌘K
            </kbd>{" "}
            to search
          </p>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2d2d3d; border-radius: 99px; }
        ::-webkit-scrollbar-thumb:hover { background: #6366f1; }
        input::placeholder, textarea::placeholder { color: #4b5563; }
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

// ============================================================
// SIDEBAR HELPERS
// ============================================================
function SidebarSection({ label, open, onToggle, children }) {
  return (
    <div style={{ marginBottom: 4 }}>
      <button
        onClick={onToggle}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          width: "100%",
          padding: "5px 16px",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#9ca3af",
          fontSize: 11,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          fontFamily: "inherit",
          transition: "color 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#e5e7eb")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
      >
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="currentColor"
          style={{
            transform: open ? "rotate(90deg)" : "rotate(0)",
            transition: "transform 0.2s",
          }}
        >
          <path d="M3 2l4 3-4 3z" />
        </svg>
        {label}
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

function SidebarItem({ label, prefix, active, unread, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "5px 16px",
        cursor: "pointer",
        borderRadius: 6,
        margin: "1px 6px",
        background: active ? "rgba(99,102,241,0.15)" : "transparent",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) => {
        if (!active)
          e.currentTarget.style.background = "rgba(255,255,255,0.04)";
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.background = "transparent";
      }}
    >
      <span
        style={{
          color: active ? "#818cf8" : "#6b7280",
          fontSize: 14,
          fontWeight: 300,
          lineHeight: 1,
        }}
      >
        {prefix}
      </span>
      <span
        style={{
          fontSize: 13.5,
          flex: 1,
          color: unread ? "#e5e7eb" : active ? "#a5b4fc" : "#9ca3af",
          fontWeight: unread ? 600 : 400,
        }}
      >
        {label}
      </span>
      {unread > 0 && (
        <span
          style={{
            background: "#6366f1",
            color: "#fff",
            borderRadius: 99,
            padding: "1px 6px",
            fontSize: 10,
            fontWeight: 700,
          }}
        >
          {unread}
        </span>
      )}
    </div>
  );
}

const iconBtnStyle = {
  background: "none",
  border: "none",
  cursor: "pointer",
  padding: "5px",
  borderRadius: 6,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "background 0.15s",
  color: "#9ca3af",
};
