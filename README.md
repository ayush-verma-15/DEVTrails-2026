# GigShield Project

An open-source, AI-powered parametric insurance platform for gig economy workers. Paid out instantly via verified weather analytics with zero paperwork.

## Project Structure
This app uses a separated structure for logic and deployment:
- **/frontend:** React/Vite web application providing the user interface and worker portal.
- **/backend:** FastAPI Python server running ML algorithms to verify telemetric authenticity and authorize payouts.
- **/database:** Setup schemas and configuration for the database.

## Prerequisites
- Node.js & NPM
- Python 3.10+
- Docker & Docker Compose (optional for standalone environments)

## Development Quick Start
You run both the Vite frontend and the Python backend concurrently:

```bash
npm install
npm run install:all
npm run dev
```

The frontend runs locally at `http://localhost:5173/`
The backend API listens successfully at `http://localhost:8000/`
