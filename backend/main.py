from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import RiskPredictionRequest, RiskPredictionResponse
from data_loader import (
    get_summary_stats,
    get_trends_data,
    get_states_list,
    get_state_data,
    get_justice_gap_data,
    get_all_states_comparison,
    get_dataset_status
)
from risk_model import calculate_risk_score
from explanation_engine import generate_explanation
from config import APP_HOST, APP_PORT, PROJECT_ROOT, DATASETS_DIR, PROCESSED_DATA_DIR, FRONTEND_ORIGINS

app = FastAPI(title="Women Safety Intelligence Dashboard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=FRONTEND_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "message": "Women Safety Intelligence Dashboard API",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/api/summary")
async def get_summary():
    return get_summary_stats()


@app.get("/api/trends")
async def get_trends():
    return get_trends_data()


@app.get("/api/states")
async def get_states():
    return get_states_list()


@app.get("/api/state/{state_name}")
async def get_state(state_name: str):
    return get_state_data(state_name)


@app.get("/api/states-comparison")
async def get_states_comparison():
    return get_all_states_comparison()


@app.get("/api/justice-gap")
async def get_justice_gap():
    return get_justice_gap_data()


@app.get("/api/dataset-status")
async def get_dataset_status_endpoint():
    status = get_dataset_status()
    status["project_root"] = str(PROJECT_ROOT)
    status["datasets_dir"] = str(DATASETS_DIR)
    status["processed_dir"] = str(PROCESSED_DATA_DIR)
    return status


@app.post("/api/predict-risk", response_model=RiskPredictionResponse)
async def predict_risk(request: RiskPredictionRequest):
    data = request.model_dump()
    risk_score, risk_level, risk_factors = calculate_risk_score(data)
    explanation, main_factors, recommendation = generate_explanation(data, risk_score, risk_level, risk_factors)
    
    return RiskPredictionResponse(
        risk_score=risk_score,
        risk_level=risk_level,
        explanation=explanation,
        main_factors=main_factors,
        recommendation=recommendation
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host=APP_HOST, port=APP_PORT)
