# AI Law Advisor 🇮🇳⚖️

An AI-powered legal advisor specialized in **Indian Law** only. Built as a college project using React, Node.js, MongoDB, and Groq LLM.

## Features

- 🤖 **AI-Powered Legal Advice** - Uses Groq LLM (free & fast)
- 🇮🇳 **Indian Law Specialist** - IPC, CrPC, IT Act, and more
- 💬 **Chat History** - Stores conversations in MongoDB
- 🏷️ **Law Classification** - Auto-categorizes into 8 law types:
  - Criminal Law, Civil Law, Cyber Law, Family Law
  - Labour Law, Consumer Law, Property Law, Constitutional Law
- 🎨 **Premium Dark UI** - Beautiful gold-accented theme

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | MongoDB Atlas |
| AI/LLM | Groq API (Llama 3.1) |

## Setup Instructions

### 1. Get API Keys

**MongoDB Atlas** (Free):
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string

**Groq API** (Free):
1. Go to [console.groq.com/keys](https://console.groq.com/keys)
2. Sign up and create an API key

### 2. Backend Setup

```bash
cd backend

# Create .env file (copy from example)
copy .env.example .env

# Edit .env with your keys:
# MONGODB_URI=mongodb+srv://...
# GROQ_API_KEY=gsk_...

# Install dependencies
npm install

# Start server
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

### 4. Open in Browser

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Project Structure

```
ai law advisor/
├── backend/
│   ├── models/
│   │   └── Chat.js          # MongoDB schema
│   ├── routes/
│   │   └── chat.js          # API endpoints
│   ├── services/
│   │   └── groqService.js   # Groq LLM integration
│   ├── server.js            # Express server
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ChatWindow.jsx
    │   │   ├── ChatWindow.css
    │   │   ├── Sidebar.jsx
    │   │   └── Sidebar.css
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat/message` | Send message, get AI response |
| GET | `/api/chat/history` | Get all chat sessions |
| GET | `/api/chat/:sessionId` | Get specific chat |
| DELETE | `/api/chat/:sessionId` | Delete a chat |

## Legal Disclaimer

⚠️ This AI provides **general legal information only** and does NOT constitute legal advice. The responses should not be relied upon as a substitute for professional legal counsel. For advice specific to your situation, please consult a qualified lawyer.

## License

MIT License - Free for educational use

---

Made with ❤️ for College Project
