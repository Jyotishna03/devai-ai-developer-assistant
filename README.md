# DevAI — AI-Powered Developer Productivity Platform

DevAI is a full-stack AI developer assistant that helps you chat about code, debug errors, review code quality, generate test cases, and generate documentation — all backed by a locally-running LLM (Ollama + Mistral), with persisted history, a usage dashboard, and per-user rate limiting.

## Features

- **AI Chat** — ask coding questions, get explanations, with full conversation history
- **AI Debugger** — paste an error + code, get a structured Problem → Why → Where → Fix → Prevention breakdown
- **Code Reviewer** — scored analysis of bugs, code quality, performance, security, and maintainability
- **Test Case Generator** — normal/edge/invalid-input test cases plus runnable sample test code
- **Documentation Generator** — parameter docs, usage examples, and a ready-to-paste README section
- **Monaco Editor** — VS Code-style code input with syntax highlighting and file upload
- **Dashboard** — live usage stats and recent activity
- **JWT Authentication** — secure register/login with bcrypt password hashing
- **Rate limiting** — configurable daily request limit per user
- **Persisted history** — every chat and analysis is saved to MongoDB and browsable later
- **Fully containerized** — one command spins up the entire stack with Docker Compose

## Tech stack

**Frontend:** React (Vite), React Router, Monaco Editor, custom CSS (dark IDE-style theme)

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

**AI:** Ollama running Mistral locally, behind a modular AI service layer (swappable for OpenAI or another provider without touching route logic)

**Infra:** Docker, Docker Compose

## Architecture

```
React (Vite) ── Axios/fetch ── Express ── MongoDB
                                   │
                             AI Service Layer
                                   │
                            Ollama (Mistral)
```

## Running with Docker (recommended)

This is the fastest way to get the full stack running — MongoDB, the Express backend, and the React frontend all spin up in containers with one command.

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Ollama](https://ollama.com) installed and running natively on your machine (not containerized), with a model pulled:

```bash
brew install ollama
brew services start ollama
ollama pull mistral
```

### Setup

1. Clone the repo:

```bash
git clone https://github.com/Jyotishna03/devai-ai-developer-assistant.git
cd devai-ai-developer-assistant
```

2. Create a `.env` file in the project root (used by Docker Compose for the JWT secret):

```bash
echo "JWT_SECRET=your_secret_here" > .env
```

3. Build and start everything:

```bash
docker compose up --build
```

4. Visit `http://localhost:5173`, register an account, and start using DevAI.

The backend runs on `http://localhost:5000`, MongoDB on `localhost:27017`, and the frontend on `http://localhost:5173`. The backend container reaches your host machine's Ollama instance via `host.docker.internal`.

To stop everything:

```bash
docker compose down
```

Your MongoDB data persists in a named Docker volume between runs. To wipe it entirely:

```bash
docker compose down -v
```

## Running without Docker (manual setup)

### Prerequisites

- Node.js and npm
- MongoDB running locally (or a connection string to a remote instance)
- Ollama installed, with a model pulled (`ollama pull mistral`)

### Backend

```bash
cd server
npm install
```

Create `server/.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devai
JWT_SECRET=your_secret_here
```

```bash
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Visit `http://localhost:5173`.

## API overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in, receive a JWT |
| GET | `/api/auth/me` | Get the current user (protected) |
| PUT | `/api/auth/profile` | Update profile (protected) |
| POST | `/api/chat` | Send a chat message (protected, rate-limited) |
| GET | `/api/chat` | List past conversations (protected) |
| GET | `/api/chat/:id` | Get a single conversation (protected) |
| POST | `/api/debug` | Run the AI debugger (protected, rate-limited) |
| POST | `/api/review` | Run the code reviewer (protected, rate-limited) |
| POST | `/api/testgen` | Run the test generator (protected, rate-limited) |
| POST | `/api/docsgen` | Run the docs generator (protected, rate-limited) |
| GET | `/api/dashboard/stats` | Get usage stats and recent activity (protected) |

## Project structure

```
DevAI/
├── docker-compose.yml
├── client/          React frontend
│   ├── Dockerfile
│   └── src/
├── server/          Express backend
│   ├── Dockerfile
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── services/
```

## License

MIT
