<div align="center">

<br/>

███╗ ██╗███████╗██╗ ██╗ ██████╗██╗ ██╗ █████╗ ████████╗
████╗ ██║██╔════╝╚██╗██╔╝██╔════╝██║ ██║██╔══██╗╚══██╔══╝
██╔██╗ ██║█████╗ ╚███╔╝ ██║ ███████║███████║ ██║  
██║╚██╗██║██╔══╝ ██╔██╗ ██║ ██╔══██║██╔══██║ ██║  
██║ ╚████║███████╗██╔╝ ██╗╚██████╗██║ ██║██║ ██║ ██║  
╚═╝ ╚═══╝╚══════╝╚═╝ ╚═╝ ╚═════╝╚═╝ ╚═╝╚═╝ ╚═╝ ╚═╝

<br/>

# NexChat

**A Modern Team Workspace — Reimagined for 2026 and Beyond**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)]()

<br/>

</div>

---

## Overview

**NexChat** is a next-generation, Slack-inspired real-time collaboration platform rebuilt from the ground up with a modern architecture and scalable SaaS vision.

This project evolved from a legacy React 16 + Semantic UI + Firebase stack into a performance-focused, extensible, and production-ready system designed to meet modern collaboration standards.

NexChat is not just a clone — it is a structural redesign aimed at performance, clarity, and future scalability.

---

## Why NexChat?

| Legacy Architecture         | NexChat Architecture                 |
| --------------------------- | ------------------------------------ |
| React 16 (Class Components) | React 19 (Hooks-based)               |
| Semantic UI                 | Custom Design System                 |
| Redux-heavy state           | Lightweight State Architecture       |
| Firebase v5                 | Supabase (PostgreSQL-first approach) |
| No TypeScript               | TypeScript-ready architecture        |
| Moment.js                   | Native Intl API                      |

The result:  
Cleaner code.  
Better scalability.  
Modern developer experience.  
SaaS-ready structure.

---

## Core Features (Current)

### Authentication

- Email / Password login & registration
- Demo account access
- Route protection (AuthGuard)

### Real-Time Messaging

- Channel-based conversations
- Direct messaging
- Typing indicators
- User presence (Online / Away / Offline)
- Message grouping by sender

### Interaction Enhancements

- Emoji reactions with counter
- Starred (pinned) channels
- Real-time channel search
- Keyboard-driven navigation (Command Palette)
- Responsive design (Mobile → Desktop)
- Dark theme design system

### UI / UX Enhancements

- Command palette (⌘K / Ctrl+K)
- Structured sidebar layout
- Custom avatar component
- Modern dark-first UI

---

## Roadmap

The platform is structured for expansion into a fully production-grade collaboration suite.

Planned features include:

- Supabase integration (PostgreSQL + Realtime)
- Threaded replies
- File storage integration
- WebRTC video & voice calls
- AI assistant (summaries, smart replies)
- Multi-workspace architecture
- Push notifications (PWA)
- Workspace analytics
- Optional end-to-end encryption

---

## Technology Stack

### Frontend

- React 19 (Hooks architecture)
- Custom CSS-in-JS design system
- Native SVG icons
- Google Fonts (Outfit)

### State Management

- React useState / useReducer
- Zustand (planned for scalable global state)

### Backend (Planned)

- Supabase (PostgreSQL + Auth + Realtime)
- Redis (presence & caching layer)
- S3-compatible storage for file uploads

### Deployment (Planned)

- Vercel (Frontend)
- Supabase Cloud (Backend)

---

## Installation

### Requirements

- Node.js ≥ 18
- npm ≥ 9

### Setup

```bash
git clone https://github.com/yourusername/nexchat.git
cd nexchat
npm install
npm run dev
```

---

## Demo Credentials

```
Email: demo@nexchat.io
Password: demo123
```

---

## Project Structure

```
nexchat/
│
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   ├── Sidebar/
│   │   ├── Messages/
│   │   └── UI/
│   │
│   ├── hooks/
│   ├── store/
│   ├── lib/
│   └── App.jsx
│
├── public/
├── package.json
└── README.md
```

The architecture prioritizes modularity, separation of concerns, and future backend integration.

---

## Design Philosophy

NexChat uses a structured dark-first design system with a focus on:

- Accessibility
- Consistency
- Minimal cognitive load
- Clear information hierarchy
- Performance-first rendering

Color tokens and UI primitives are centrally defined to maintain long-term design scalability.

---

## Keyboard Shortcuts

| Shortcut      | Action                |
| ------------- | --------------------- |
| Ctrl + K      | Open command palette  |
| Enter         | Send message          |
| Shift + Enter | New line              |
| Escape        | Close modal / palette |

---

## Contributing

Contributions are welcome.

```bash
git checkout -b feature/your-feature-name
git commit -m "feat: add new feature"
git push origin feature/your-feature-name
```

Commit Convention:

- feat: new feature
- fix: bug fix
- refactor: code restructuring
- style: UI changes
- docs: documentation
- chore: config or dependency updates

---

## License

MIT License © 2026

You are free to use, modify, and distribute this project under the MIT license.

---

## Inspiration

Inspired by modern collaboration platforms and real-time communication systems, including Slack and Discord.

---

<div align="center">

If you find this project valuable, consider giving it a ⭐

Built with long-term scalability in mind.

</div>
```

---
