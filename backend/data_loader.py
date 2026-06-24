import pandas as pd
import numpy as np
import json
from config import PROCESSED_DATA_DIR

print("Loading processed datasets...")

# Load all new processed files
historical_caw_df = None
district_ipc_df = None
rape_state_2023_df = None
rape_state_2022_df = None
rape_victim_age_2023_df = None
police_disposal_caw_2023_df = None
rape_offender_relation_2023_df = None
pocso_court_disposal_2024_df = None
dashboard_summary = None

try:
    path = PROCESSED_DATA_DIR / "historical_caw_trends.csv"
    if path.exists():
        historical_caw_df = pd.read_csv(path, low_memory=False)
        print(f"  Loaded historical_caw_trends.csv: {len(historical_caw_df)} rows")
except Exception as e:
    print(f"  Error loading historical_caw_trends.csv: {e}")

try:
    path = PROCESSED_DATA_DIR / "district_ipc_trends.csv"
    if path.exists():
        district_ipc_df = pd.read_csv(path, low_memory=False)
        print(f"  Loaded district_ipc_trends.csv: {len(district_ipc_df)} rows")
except Exception as e:
    print(f"  Error loading district_ipc_trends.csv: {e}")

try:
    path = PROCESSED_DATA_DIR / "rape_state_2023.csv"
    if path.exists():
        rape_state_2023_df = pd.read_csv(path, low_memory=False)
        print(f"  Loaded rape_state_2023.csv: {len(rape_state_2023_df)} rows")
except Exception as e:
    print(f"  Error loading rape_state_2023.csv: {e}")

try:
    path = PROCESSED_DATA_DIR / "rape_state_2022.csv"
    if path.exists():
        rape_state_2022_df = pd.read_csv(path, low_memory=False)
        print(f"  Loaded rape_state_2022.csv: {len(rape_state_2022_df)} rows")
except Exception as e:
    print(f"  Error loading rape_state_2022.csv: {e}")

try:
    path = PROCESSED_DATA_DIR / "rape_victim_age_2023.csv"
    if path.exists():
        rape_victim_age_2023_df = pd.read_csv(path, low_memory=False)
        print(f"  Loaded rape_victim_age_2023.csv: {len(rape_victim_age_2023_df)} rows")
except Exception as e:
    print(f"  Error loading rape_victim_age_2023.csv: {e}")

try:
    path = PROCESSED_DATA_DIR / "police_disposal_caw_2023.csv"
    if path.exists():
        police_disposal_caw_2023_df = pd.read_csv(path, low_memory=False)
        print(f"  Loaded police_disposal_caw_2023.csv: {len(police_disposal_caw_2023_df)} rows")
except Exception as e:
    print(f"  Error loading police_disposal_caw_2023.csv: {e}")

try:
    path = PROCESSED_DATA_DIR / "rape_offender_relation_2023.csv"
    if path.exists():
        rape_offender_relation_2023_df = pd.read_csv(path, low_memory=False)
        print(f"  Loaded rape_offender_relation_2023.csv: {len(rape_offender_relation_2023_df)} rows")
except Exception as e:
    print(f"  Error loading rape_offender_relation_2023.csv: {e}")

try:
    path = PROCESSED_DATA_DIR / "pocso_court_disposal_2024.csv"
    if path.exists():
        pocso_court_disposal_2024_df = pd.read_csv(path, low_memory=False)
        print(f"  Loaded pocso_court_disposal_2024.csv: {len(pocso_court_disposal_2024_df)} rows")
except Exception as e:
    print(f"  Error loading pocso_court_disposal_2024.csv: {e}")

try:
    path = PROCESSED_DATA_DIR / "dashboard_latest_summary.json"
    if path.exists():
        with open(path) as f:
            dashboard_summary = json.load(f)
        print(f"  Loaded dashboard_latest_summary.json")
except Exception as e:
    print(f"  Error loading dashboard_latest_summary.json: {e}")


def get_summary_stats():
    # Add more stats from historical data and POCSO
    kidnapping_cases = 0
    dowry_deaths = 0
    total_pocso_courts = 0
    
    # Get latest historical total for kidnapping and dowry deaths
    if historical_caw_df is not None:
        # Get latest year
        historical_caw_df["year_num"] = pd.to_numeric(historical_caw_df["year"], errors="coerce")
        max_hist_year = historical_caw_df["year_num"].max()
        if not pd.isna(max_hist_year):
            latest_hist = historical_caw_df[historical_caw_df["year_num"] == max_hist_year].copy()
            # Sum for crime types
            for _, row in latest_hist.iterrows():
                crime_head = str(row["crime_head"]).strip().lower()
                cases = int(row["cases"])
                if "kidnapping" in crime_head:
                    kidnapping_cases += cases
                if "dowry" in crime_head:
                    dowry_deaths += cases
    
    # Get total POCSO courts
    if pocso_court_disposal_2024_df is not None:
        total_pocso_courts = int(pocso_court_disposal_2024_df["exclusive_pocso_courts"].sum())
    
    if dashboard_summary:
        return {
            "total_crimes_women": dashboard_summary["total_crimes_against_women_2023"],
            "rape_cases": dashboard_summary["rape_cases_2023"],
            "kidnapping_cases": kidnapping_cases,
            "dowry_deaths": dowry_deaths,
            "total_pocso_courts": total_pocso_courts,
            "harassment_cases": 0,
            "cyber_crimes": 0,
            "conviction_rate": dashboard_summary["conviction_rate"],
            "conviction_rate_note": dashboard_summary["conviction_rate_note"],
            "chargesheeting_rate": dashboard_summary["chargesheeting_rate_2023"],
            "investigation_pendency_rate": dashboard_summary["investigation_pendency_rate_2023"],
            "latest_year": dashboard_summary["latest_crime_year"],
            "telangana_note": dashboard_summary["telangana_note"]
        }
    
    # Fallback
    return {
        "total_crimes_women": 0,
        "rape_cases": 0,
        "kidnapping_cases": 0,
        "dowry_deaths": 0,
        "total_pocso_courts": 0,
        "harassment_cases": 0,
        "cyber_crimes": 0,
        "conviction_rate": None,
        "latest_year": 2023
    }


def get_trends_data():
    trends = []
    
    # Historical CAW trends (2001-2014)
    if historical_caw_df is not None:
        df = historical_caw_df.copy()
        df["year_num"] = pd.to_numeric(df["year"], errors="coerce")
        df = df.dropna(subset=["year_num"])
        
        yearly = df.groupby("year_num", as_index=False)["cases"].sum()
        yearly.columns = ["year", "total_crimes_women"]
        
        for _, row in yearly.iterrows():
            trends.append({
                "year": int(row["year"]),
                "total_crimes_women": int(row["total_crimes_women"]),
                "source": "historical"
            })
    
    # Add 2022 and 2023 rape data for recent trend
    if rape_state_2022_df is not None:
        total_2022 = rape_state_2022_df[~rape_state_2022_df["state"].astype(str).str.contains("Total")]["rape_cases"].sum()
        trends.append({
            "year": 2022,
            "total_crimes_women": int(total_2022),
            "source": "rape_only"
        })
    
    if dashboard_summary:
        trends.append({
            "year": 2023,
            "total_crimes_women": dashboard_summary["total_crimes_against_women_2023"],
            "source": "latest"
        })
    
    # Sort by year
    trends = sorted(trends, key=lambda x: x["year"])
    return trends


def get_states_list():
    states = set()
    
    if rape_state_2023_df is not None:
        for state in rape_state_2023_df["state"].astype(str).str.strip():
            if state and "total" not in state.lower():
                states.add(state)
    
    if pocso_court_disposal_2024_df is not None:
        for state in pocso_court_disposal_2024_df["state"].astype(str).str.strip():
            if state and "total" not in state.lower():
                states.add(state)
    
    if historical_caw_df is not None:
        for state in historical_caw_df["state"].astype(str).str.strip():
            if state and "total" not in state.lower():
                states.add(state)
    
    return sorted(list(states))


def get_state_data(state_name):
    state_name_lower = state_name.strip().lower()
    result = {
        "state": state_name,
        "latest_year": 2023,
        "total_crimes_women": 0,
        "rape_cases": 0,
        "kidnapping_cases": 0,
        "dowry_deaths": 0,
        "assault_modesty": 0,
        "cruelty_by_husband": 0,
        "insult_modesty": 0,
        "harassment_cases": 0,
        "cyber_crimes": 0,
        "conviction_rate": None,
        "pendency_rate": 0,
        "crime_rate_per_lakh": 0,
        "risk_label": "Medium",
        "yearly_data": [],
        "notes": []
    }
    
    # Get 2023 rape cases
    if rape_state_2023_df is not None:
        df = rape_state_2023_df.copy()
        match = df[df["state"].astype(str).str.strip().str.lower() == state_name_lower]
        if len(match) > 0:
            result["rape_cases_2023"] = int(match.iloc[0]["rape_cases"])
            result["rape_cases"] = int(match.iloc[0]["rape_cases"])
    
    # Get historical data
    if historical_caw_df is not None:
        df = historical_caw_df.copy()
        mask = df["state"].astype(str).str.strip().str.lower() == state_name_lower
        state_hist = df[mask].copy()
        
        if len(state_hist) > 0:
            # Check max year for historical
            state_hist.loc[:, "year_num"] = pd.to_numeric(state_hist["year"], errors="coerce")
            max_hist_year = state_hist["year_num"].max()
            
            # Set total_crimes_women to the latest historical year
            latest_hist_year = state_hist[state_hist["year_num"] == max_hist_year]
            if len(latest_hist_year) > 0:
                result["total_crimes_women"] = int(latest_hist_year["cases"].sum())
            
            # Extract specific crime types from latest historical year
            for _, row in latest_hist_year.iterrows():
                crime_head = str(row["crime_head"]).strip().lower()
                cases = int(row["cases"])
                if "rape" in crime_head:
                    result["rape_cases_historical"] = cases
                elif "kidnapping" in crime_head:
                    result["kidnapping_cases"] = cases
                elif "dowry" in crime_head:
                    result["dowry_deaths"] = cases
                elif "assault" in crime_head:
                    result["assault_modesty"] = cases
                elif "cruelty" in crime_head:
                    result["cruelty_by_husband"] = cases
                elif "insult" in crime_head:
                    result["insult_modesty"] = cases
            
            # Add notes about Telangana
            if "telangana" in state_name_lower and max_hist_year < 2014:
                result["notes"].append("Telangana separate data starts from 2014 in uploaded datasets.")
            
            # Add yearly historical data
            yearly_hist = state_hist.groupby("year_num", as_index=False)["cases"].sum()
            for _, row in yearly_hist.iterrows():
                result["yearly_data"].append({
                    "year": int(row["year_num"]),
                    "total_crimes": int(row["cases"])
                })
    
    # Get POCSO court data if available
    if pocso_court_disposal_2024_df is not None:
        df = pocso_court_disposal_2024_df.copy()
        match = df[df["state"].astype(str).str.strip().str.lower() == state_name_lower]
        if len(match) > 0:
            result["pocso_courts"] = int(match.iloc[0]["exclusive_pocso_courts"]) if "exclusive_pocso_courts" in match.columns else 0
            # Handle NaN/inf values for JSON serialization
            disposal_rate = match.iloc[0]["disposal_rate"]
            if pd.isna(disposal_rate) or not np.isfinite(disposal_rate):
                result["pocso_disposal_rate"] = None
            else:
                result["pocso_disposal_rate"] = float(disposal_rate)
    
    # Simple risk calculation
    if result["rape_cases"] > 0:
        score = min(100, result["rape_cases"] / 50)
        if score < 30:
            result["risk_label"] = "Low"
        elif score < 70:
            result["risk_label"] = "Medium"
        else:
            result["risk_label"] = "High"
    
    return result


def get_all_states_comparison():
    comparison = []
    states = get_states_list()
    for state in states:
        comparison.append(get_state_data(state))
    return comparison


def get_justice_gap_data():
    result = {
        "latest_year": 2023,
        "registered_cases": 0,
        "chargesheeted_cases": 0,
        "trial_completed": 0,
        "convicted": 0,
        "acquitted": 0,
        "pending_trial": 0,
        "conviction_rate": None,
        "conviction_rate_note": "Conviction rate is not available in uploaded datasets. Police chargesheeting and pendency rates are from 2023 police disposal data.",
        "chargesheeting_rate": 0,
        "investigation_pendency_rate": 0,
        "state_wise": []
    }
    
    if police_disposal_caw_2023_df is not None:
        df = police_disposal_caw_2023_df.copy()
        total_row = df[df["crime_head"].astype(str).str.strip().str.lower().str.contains("total crime against women")]
        if len(total_row) > 0:
            result["registered_cases"] = int(total_row.iloc[0]["cases_reported"])
            result["chargesheeted_cases"] = int(total_row.iloc[0]["cases_chargesheeted"])
            result["chargesheeting_rate"] = float(total_row.iloc[0]["chargesheeting_rate"])
            result["investigation_pendency_rate"] = float(total_row.iloc[0]["investigation_pendency_rate"])
    
    return result


def get_dataset_status():
    status = {
        "datasets_loaded": 0,
        "latest_year_available": 2023,
        "total_rows_processed": 0,
        "datasets_used": [
            "historical_caw_trends.csv",
            "district_ipc_trends.csv",
            "rape_state_2023.csv",
            "rape_state_2022.csv",
            "rape_victim_age_2023.csv",
            "police_disposal_caw_2023.csv",
            "rape_offender_relation_2023.csv",
            "pocso_court_disposal_2024.csv",
            "dashboard_latest_summary.json"
        ],
        "datasets_ignored": [],
        "coverage": {
            "historical": "2001-2014 (CAW trends, district IPC)",
            "rape_latest": "2022-2023",
            "police_disposal": "2023",
            "pocso_courts": "till 05/2024",
            "telangana_available": "from 2014",
            "conviction_data": "not available"
        }
    }
    
    if historical_caw_df is not None:
        status["total_rows_processed"] += len(historical_caw_df)
    if district_ipc_df is not None:
        status["total_rows_processed"] += len(district_ipc_df)
    if rape_state_2023_df is not None:
        status["total_rows_processed"] += len(rape_state_2023_df)
    
    return status
