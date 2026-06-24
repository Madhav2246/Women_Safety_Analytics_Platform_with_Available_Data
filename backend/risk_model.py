import os
import joblib
import pandas as pd
from data_loader import (
    historical_caw_df,
    district_ipc_df,
    rape_state_2023_df,
    rape_state_2022_df,
    rape_victim_age_2023_df,
    police_disposal_caw_2023_df,
    rape_offender_relation_2023_df,
    pocso_court_disposal_2024_df,
    dashboard_summary
)
from config import MODELS_DIR


def calculate_risk_score(data):
    avg_crime_rate = 50
    avg_harassment = 50
    avg_cyber = 30
    avg_justice_gap = 40

    # Get state data from 2023 rape stats
    if rape_state_2023_df is not None:
        state_name = data.get("state", "")
        state_data = rape_state_2023_df[
            rape_state_2023_df["state"].fillna("").astype(str).str.strip().str.lower() ==
            state_name.strip().lower()
        ].copy()

        if len(state_data) > 0:
            rape = state_data["rape_cases"].iloc[0]
            avg_crime_rate = min(100, (rape / 500))

    time_risk_map = {
        "morning": 20,
        "afternoon": 15,
        "evening": 50,
        "night": 90
    }

    lighting_risk_map = {
        "good": 10,
        "medium": 50,
        "poor": 90
    }

    crowd_risk_map = {
        "high": 10,
        "medium": 40,
        "low": 85
    }

    past_incident_map = {
        "low": 20,
        "medium": 50,
        "high": 90
    }

    time_risk = time_risk_map.get(data.get("time_of_day", "evening"), 50)
    lighting_risk = lighting_risk_map.get(data.get("lighting", "medium"), 50)
    crowd_risk = crowd_risk_map.get(data.get("crowd_density", "medium"), 50)
    past_incident = past_incident_map.get(data.get("past_incident_level", "medium"), 50)

    environment_risk = (lighting_risk + crowd_risk) / 2

    risk_score = (
        0.30 * avg_crime_rate +
        0.20 * avg_harassment +
        0.15 * avg_cyber +
        0.15 * avg_justice_gap +
        0.10 * time_risk +
        0.10 * environment_risk
    )

    risk_score = max(0, min(100, int(round(risk_score))))

    if risk_score <= 35:
        risk_level = "Low"
    elif risk_score <= 70:
        risk_level = "Medium"
    else:
        risk_level = "High"

    return risk_score, risk_level, {
        "crime_rate_score": avg_crime_rate,
        "harassment_score": avg_harassment,
        "cyber_crime_score": avg_cyber,
        "justice_gap_score": avg_justice_gap,
        "time_risk": time_risk,
        "lighting_risk": lighting_risk,
        "crowd_risk": crowd_risk,
        "past_incident": past_incident,
        "environment_risk": environment_risk
    }
