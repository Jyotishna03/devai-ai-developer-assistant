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
eof
