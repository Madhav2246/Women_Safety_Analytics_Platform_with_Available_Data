# Women Safety Statistical Analysis and Justice Gap Dashboard

Evidence-based dashboard module for the CausalGuard project. It turns public crime and justice datasets into an explainable frontend dashboard plus a FastAPI backend for demo, analysis, and hackathon storytelling.

## What This Project Includes

- Women safety statistics dashboard
- Crime trend analysis
- State-wise comparison views
- Justice gap analysis
- Risk prediction API and UI
- Processed public datasets for demo-ready usage

## Tech Stack

### Backend

- Python 3.10+
- FastAPI
- pandas
- scikit-learn
- joblib
- Uvicorn

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Recharts

## Project Structure

```text
.
|-- backend/
|-- datasets/
|   |-- processed/
|-- frontend/
|-- models/
|-- notebooks/
|-- reports/
|-- requirements.txt
`-- README.md
```

## Local Setup

### 1. Backend setup

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Optional backend env file:

```bash
copy backend\.env.example backend\.env
```

Run the backend:

```bash
cd backend
uvicorn main:app --reload
```

Backend default URL: `http://localhost:8000`

### 2. Frontend setup

Open a second terminal:

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Frontend default URL: `http://localhost:5173`

## Environment Variables

### Frontend

`frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:8000
```

### Backend

`backend/.env`

```env
FRONTEND_ORIGINS=http://localhost:5173,http://localhost:5174,http://localhost:3000
HOST=0.0.0.0
PORT=8000
```

## Useful Commands

### Regenerate processed datasets

```bash
cd backend
python process_data.py
```

### Train the optional model

```bash
cd backend
python train_model.py
```

### Frontend production build

```bash
cd frontend
npm run build
```

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Health check |
| `/api/summary` | GET | Dashboard summary stats |
| `/api/trends` | GET | Year-wise trend data |
| `/api/states` | GET | State list |
| `/api/state/{state_name}` | GET | State-specific analytics |
| `/api/states-comparison` | GET | Cross-state comparison |
| `/api/justice-gap` | GET | Justice gap metrics |
| `/api/dataset-status` | GET | Dataset and path status |
| `/api/predict-risk` | POST | Risk prediction |

## GitHub Push Steps

When you are ready to publish:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

If you use GitHub CLI instead:

```bash
gh repo create YOUR_REPO --public --source=. --remote=origin --push
```

## Deployment Notes For Later

- Frontend now supports `VITE_API_BASE_URL`, so it can point to a deployed backend.
- Backend now supports `FRONTEND_ORIGINS`, `HOST`, and `PORT`.
- `.gitignore` excludes `venv`, `node_modules`, logs, and local env files.
- Keep `datasets/processed/` in the repo if you want demo data available immediately after deploy.

## Notes

- This project is intended for hackathon/demo usage.
- Use responsible wording around justice, safety, and predictive claims.
- Treat the predictor as a decision-support demo, not a real-world safety guarantee.
