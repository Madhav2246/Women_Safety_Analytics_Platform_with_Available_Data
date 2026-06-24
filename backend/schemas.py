from pydantic import BaseModel
from typing import List


class RiskPredictionRequest(BaseModel):
    state: str
    district: str
    year: int
    area_type: str
    time_of_day: str
    lighting: str
    crowd_density: str
    past_incident_level: str


class RiskPredictionResponse(BaseModel):
    risk_score: int
    risk_level: str
    explanation: str
    main_factors: List[str]
    recommendation: str
