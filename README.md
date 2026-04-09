<div align="center">

# 💬 ChatterUp

### A real-time group chat application powered by Node.js, Socket.io & MongoDB

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen?style=for-the-badge&logo=vercel)](https://chatter-up-0usi.onrender.com/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/Abhay-Mishra-2712/Chatter-Up)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=node.js)](https://nodejs.org)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.8.3-010101?style=for-the-badge&logo=socket.io)](https://socket.io)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb)](https://mongodb.com)

> **Jump in. Start chatting. No signup required.**

</div>

---

## 🔗 Live Demo

👉 [Click here to view the app] (https://chatter-up-0usi.onrender.com/)

---

## 📸 Screenshots

![App Screenshot](https://github.com/Abhay-Mishra-2712/expense-tracker/blob/main/public/screenshots/app.png)

---


## ✨ What is ChatterUp?

ChatterUp is a **lightweight, real-time group chat app** where anyone can join a room, pick a name, and instantly start chatting with everyone online. Messages are persisted in MongoDB so new joiners can catch up on the full conversation history the moment they connect.

---

## 🚀 Features

| Feature                           | Description                                                            |
| --------------------------------- | ---------------------------------------------------------------------- |
| ⚡ **Real-time messaging**        | Instant message delivery to all connected users via WebSockets         |
| 💾 **Persistent chat history**    | All messages saved in MongoDB — new users see the full history on join |
| 👥 **Live online users**          | Sidebar shows everyone currently in the chat with live count           |
| ✍️ **Typing indicators**          | See when someone is typing in real-time                                |
| 🟢 **Join / Leave notifications** | System messages when users enter or exit the chat                      |
| 🎭 **Auto-generated avatars**     | Unique avatar for every username via `ui-avatars.com`                  |
| 🧠 **Session memory**             | Username stored in `localStorage` — no re-entry needed on refresh      |
| 📱 **Clean responsive UI**        | Dark-themed interface that works on any screen size                    |

---

## 🛠️ Tech Stack

### Backend

| Technology      | Role                                            |
| --------------- | ----------------------------------------------- |
| **Node.js**     | JavaScript runtime                              |
| **Express 5**   | HTTP server & static file serving               |
| **Socket.io 4** | Real-time bidirectional WebSocket communication |
| **Mongoose 9**  | MongoDB ODM for message persistence             |
| **dotenv**      | Environment variable management                 |

### Frontend

| Technology             | Role                                       |
| ---------------------- | ------------------------------------------ |
| **Vanilla JavaScript** | Client-side socket logic, DOM manipulation |
| **Socket.io Client**   | WebSocket connection from browser          |
| **CSS3**               | Dark-themed responsive styling             |
| **ui-avatars.com**     | Dynamic avatar generation from username    |

### Database

| Technology  | Role                               |
| ----------- | ---------------------------------- |
| **MongoDB** | NoSQL database for message storage |

---

## 📁 Project Structure

```
chatterup/
├── server.js              # Entry point — HTTP server, Socket.io events
├── app.js                 # Express app setup, static file serving
├── config/
│   └── db.js              # MongoDB connection via Mongoose
├── models/
│   └── message.model.js   # Message schema: username, avatar, text, timestamps
├── public/
│   ├── index.html         # Single-page chat UI
│   ├── main.js            # Client-side socket logic
│   └── style.css          # Dark UI styles
├── .env                   # Environment variables (PORT, MONGO_URI)
└── package.json
```

---

## ⚙️ How It Works

```
Browser                         Server (Node.js + Socket.io)          MongoDB
  │                                       │                               │
  │── join-chat { name, avatar } ────────>│                               │
  │                                       │── Message.find() ────────────>│
  │<── chat-history (all messages) ───────│<─────────────────────────────│
  │<── system-message "X joined" ─────── │ (broadcast to others)         │
  │<── users-update (online list) ─────── │ (to everyone)                │
  │                                       │                               │
  │── send-message { text } ─────────────>│                               │
  │                                       │── Message.create() ──────────>│
  │<── new-message (to all) ──────────────│<─────────────────────────────│
  │                                       │                               │
  │── typing / stop-typing ──────────────>│                               │
  │<── user-typing / user-stop-typing ────│ (broadcast to others)        │
  │                                       │                               │
  │── disconnect ─────────────────────── >│                               │
  │<── system-message "X left" ───────────│ (broadcast to others)        │
  │<── users-update (updated list) ───────│ (to everyone)                │
```

---

## 🗄️ Data Model

```js
// models/message.model.js
{
  username: String,   // required — display name of sender
  avatar:   String,   // required — avatar URL from ui-avatars.com
  text:     String,   // required — message content
  createdAt: Date,    // auto — message timestamp
  updatedAt: Date     // auto — last update
}
```

---

## 🔌 Socket.io Events

### Client → Server

| Event          | Payload                      | Description              |
| -------------- | ---------------------------- | ------------------------ |
| `join-chat`    | `{ name, avatar }`           | User joins the chat room |
| `send-message` | `{ username, avatar, text }` | User sends a message     |
| `typing`       | `username`                   | User started typing      |
| `stop-typing`  | `username`                   | User stopped typing      |

### Server → Client

| Event              | Payload              | Description                                 |
| ------------------ | -------------------- | ------------------------------------------- |
| `chat-history`     | `Message[]`          | Full message history (to joining user only) |
| `new-message`      | `Message`            | New message (broadcast to all)              |
| `system-message`   | `{ text, type }`     | Join/leave notification                     |
| `users-update`     | `{ users[], count }` | Updated online user list (to all)           |
| `user-typing`      | `username`           | Typing indicator (broadcast to others)      |
| `user-stop-typing` | `username`           | Typing stopped (broadcast to others)        |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **MongoDB** running locally or a MongoDB Atlas connection string

### 1. Clone the repository

```bash
git clone https://github.com/Abhay-Mishra-2712/Chatter-Up
cd chatterup
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/chatterup
```

> For MongoDB Atlas, replace with your connection string:
> `MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/chatterup`

### 4. Start the server

```bash
# Development (with auto-restart)
npx nodemon server.js

# Production
npm start
```

### 5. Open in browser

```
http://localhost:3000
```

Enter your name → Click **Join Chat** → Start messaging! 🎉

---

## ☁️ Deployment

### Deploy to Render (Recommended for Node.js)

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repository
4. Set the following:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables:
   ```
   MONGO_URI = your_mongodb_atlas_uri
   PORT = 3000
   ```
6. Click **Deploy** → Get your live URL!

### Deploy to Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

Add `MONGO_URI` in the Railway dashboard under Variables.

---

## 🔧 Environment Variables

| Variable    | Description               | Example                               |
| ----------- | ------------------------- | ------------------------------------- |
| `PORT`      | Port the server runs on   | `3000`                                |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/chatterup` |

---


| Onboarding                                                    | Chat Room                                                   | Typing Indicator                                                     |
| ------------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------- |
| ![Join](https://via.placeholder.com/280x180?text=Join+Screen) | ![Chat](https://via.placeholder.com/280x180?text=Chat+Room) | ![Typing](https://via.placeholder.com/280x180?text=Typing+Indicator) |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---


## 👨‍💻 Author

Abhay Mishra
🔗 LinkedIn: (https://www.linkedin.com/in/abhaymishra2712/)
💻 GitHub: (https://github.com/Abhay-Mishra-2712)

---

<div align="center">

**Built with ❤️ using Node.js · Socket.io · MongoDB**

⭐ Star this repo if you found it helpful!

</div>
