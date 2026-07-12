# AI-First CRM HCP Module

## Overview

This project is a prototype of an AI-First Customer Relationship Management (CRM) system for Healthcare Professionals (HCPs). It allows medical representatives to log their interactions with doctors using a conversational AI interface instead of manually filling a form.

The AI extracts important information from the conversation and automatically updates the interaction form.

## Tech Stack

### Frontend
- React
- Redux Toolkit
- Tailwind CSS

### Backend
- FastAPI
- Python

### AI
- LangGraph
- Groq Llama 3.3 70B

### Database
- SQLAlchemy (SQLite)

## Features

- AI-powered interaction logging
- AI-powered interaction editing
- Schedule follow-up actions
- Recommend next best action
- Generate interaction summary
- Automatic form filling using AI
- SQL database storage

## Project Structure

```
frontend/
backend/
```

---

## How to Run

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Workflow

1. User enters interaction details in the AI chat.
2. LangGraph agent processes the request.
3. Groq LLM extracts structured information.
4. FastAPI returns JSON.
5. Redux updates the interaction form.
6. Interaction is stored in the SQL database.

---

## Future Improvements

- MySQL/PostgreSQL integration
- User authentication
- Dashboard for interaction history
- Search and filtering
- Better recommendation engine