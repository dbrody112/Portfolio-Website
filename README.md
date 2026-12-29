# Dan Brody | Portfolio Website

A personal portfolio showcasing my software engineering, machine learning, and research projects. Built with React and Vite, the site includes an AI assistant that helps visitors explore my background, technical work, and experience.

## Features

- **Project pages:** Research and engineering projects with context, methodology, results, and visuals.
- **AI portfolio assistant:** Answers questions about my work using a document-backed knowledge base.
- **Conversation context:** Supports follow-up questions within a chat session.
- **Suggested questions:** Quick prompts for summaries of my background, projects, and research.
- **One-query document uploads:** Visitors can provide PDF, DOCX, or TXT files as temporary context.
- **Job-description matching:** Compares an uploaded or pasted job description with documented experience, without inventing qualifications.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, React Markdown |
| Backend | Python, FastAPI, Uvicorn |
| AI | OpenAI Responses API, file search, vector store |
| Document processing | pypdf, python-docx |

## Run locally

### Prerequisites

- Node.js and npm
- Python 3.10+ (or a compatible version for your dependencies)
- An OpenAI API key and a configured vector store

### Frontend

From the directory containing the frontend `package.json`:

```bash
npm install
```

Create a `.env` file in that directory:

```dotenv
VITE_API_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

### Backend

From the directory containing `main.py` and `requirements.txt`:

```bash
python -m pip install -r requirements.txt
```

Create a backend `.env` file:

```dotenv
OPENAI_API_KEY=your_api_key
OPENAI_VECTOR_STORE_ID=your_vector_store_id
OPENAI_MODEL=gpt-4.1-mini
```

Start FastAPI:

```bash
python -m uvicorn main:app --reload
```

The API should be available at `http://localhost:8000`. Visit `http://localhost:8000/docs` for its interactive API documentation.

> **Note:** The backend CORS configuration must allow the frontend's origin. Update it for your deployed domain.

## How the assistant works

The React interface sends messages and recent conversation history to the FastAPI endpoint (`/api/chat`). The backend calls the OpenAI Responses API and uses file search to ground answers in portfolio documents. Optional attachments are processed as context for a single request rather than added to the permanent knowledge base.

The assistant is intended to represent my documented experience accurately. It distinguishes research prototypes, ongoing work, and completed accomplishments, and does not treat uploaded job descriptions as evidence of my qualifications.

## Privacy and security

- API keys stay on the backend; never expose them through `VITE_` environment variables.
- `.env` files and local dependencies should be excluded from Git.
- Uploaded files are processed for the current request and are not added to the permanent vector store.
- Uploaded text is sent to the AI API for processing; avoid submitting sensitive documents.
- Publicly displayed website images can be accessed by visitors. Keep private originals outside the deployed assets.

## Project status

This is an actively maintained personal portfolio. Research results and project descriptions reflect the scope and validation documented on their respective pages.

## Author

**Dan Brody**
