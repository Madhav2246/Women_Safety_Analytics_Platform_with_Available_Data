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

## GitHub Push

This repo already points to:

```text
https://github.com/Madhav2246/Women_Safety_Analytics_Platform_with_Available_Data.git
```

Push commands:

```bash
git add .
git commit -m "Prepare app for deployment"
git push -u origin main
```

## Deploy On Render

This repo includes a [render.yaml](D:/Hackathons/HackArena/trae_projects/Women_Safety_Analysis/render.yaml:1) blueprint that deploys:

- `women-safety-api` as a Python web service
- `women-safety-frontend` as a static site

### 1. Push the latest code to GitHub

```bash
git add .
git commit -m "Prepare app for deployment"
git push -u origin main
```

### 2. Create the services in Render

1. Open Render.
2. Choose `New +`.
3. Choose `Blueprint`.
4. Connect the GitHub repository.
5. Select this repo and continue.

### 3. Set the required environment variables in Render

For `women-safety-api`:

```env
FRONTEND_ORIGINS=https://YOUR-FRONTEND-URL.onrender.com
```

For `women-safety-frontend`:

```env
VITE_API_BASE_URL=https://YOUR-BACKEND-URL.onrender.com
```

### 4. Deploy order

1. Let Render create both services.
2. Copy the generated backend URL.
3. Set that backend URL as `VITE_API_BASE_URL` on the frontend service.
4. Copy the generated frontend URL.
5. Set that frontend URL as `FRONTEND_ORIGINS` on the backend service.
6. Redeploy both services once after updating the URLs.

## Deployment Notes

- Frontend supports `VITE_API_BASE_URL`, so it can point to any deployed backend.
- Backend supports `FRONTEND_ORIGINS`, `HOST`, and `PORT`.
- `render.yaml` includes SPA rewrites for React Router.
- `.gitignore` excludes `venv`, `node_modules`, logs, and local env files.
- Keeping `datasets/processed/` in the repo makes the dashboard usable immediately after deploy.

## Notes

- This project is intended for hackathon/demo usage.
- Use responsible wording around justice, safety, and predictive claims.
- Treat the predictor as a decision-support demo, not a real-world safety guarantee.
