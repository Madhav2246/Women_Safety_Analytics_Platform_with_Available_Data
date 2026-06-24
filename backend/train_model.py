import os
import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from data_loader import load_women_safety_data

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(BASE_DIR, "models")


def train_and_save_model():
    df = load_women_safety_data()
    
    le_state = LabelEncoder()
    le_district = LabelEncoder()
    le_risk = LabelEncoder()
    
    df["state_encoded"] = le_state.fit_transform(df["state"])
    df["district_encoded"] = le_district.fit_transform(df["district"])
    df["risk_encoded"] = le_risk.fit_transform(df["risk_label"])
    
    features = [
        "state_encoded", "district_encoded", "year",
        "rape_cases", "assault_modesty", "insult_modesty",
        "cyber_crimes", "conviction_rate", "pendency_rate",
        "population", "crime_rate_per_lakh"
    ]
    
    X = df[features]
    y = df["risk_encoded"]
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    os.makedirs(MODELS_DIR, exist_ok=True)
    
    joblib.dump(model, os.path.join(MODELS_DIR, "risk_model.pkl"))
    joblib.dump(le_state, os.path.join(MODELS_DIR, "le_state.pkl"))
    joblib.dump(le_district, os.path.join(MODELS_DIR, "le_district.pkl"))
    joblib.dump(le_risk, os.path.join(MODELS_DIR, "le_risk.pkl"))
    
    print("Model trained and saved successfully!")


if __name__ == "__main__":
    train_and_save_model()
