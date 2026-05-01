# AI-First CRM HCP Module – Log Interaction Screen

## Overview

An AI-powered CRM system for Healthcare Professionals (HCP) that allows field representatives to log interactions via a structured form or conversational AI chat interface.

## Tech Stack

- **Frontend:** React.js + Redux
- **Backend:** Python + FastAPI
- **AI Agent:** LangGraph
- **LLM:** Groq (llama-3.3-70b-versatile)
- **Database:** MySQL

## Features

- Log HCP interactions via form or AI chat
- 5 LangGraph AI tools
- Real-time AI responses
- MySQL database storage

## How to Run

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## LangGraph Tools

1. **log_interaction** - Logs new HCP interactions
2. **edit_interaction** - Edits existing interactions
3. **get_hcp_history** - Retrieves HCP history
4. **suggest_follow_up** - AI-powered follow-up suggestions
5. **analyze_sentiment** - Analyzes interaction sentiment
