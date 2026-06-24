from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_all_endpoints():
    print("Testing API endpoints...")

    # Test root endpoint
    response = client.get("/")
    assert response.status_code == 200
    print("[OK] / endpoint")

    # Test summary endpoint
    response = client.get("/api/summary")
    assert response.status_code == 200
    summary = response.json()
    print("[OK] /api/summary")
    print(f"  Total crimes: {summary['total_crimes_women']}")
    print(f"  Latest year: {summary['latest_year']}")

    # Test trends endpoint
    response = client.get("/api/trends")
    assert response.status_code == 200
    trends = response.json()
    print("[OK] /api/trends")
    print(f"  Found {len(trends)} years of trends")

    # Test states endpoint
    response = client.get("/api/states")
    assert response.status_code == 200
    states = response.json()
    print("[OK] /api/states")
    print(f"  Found {len(states)} states")

    # Test state endpoint
    if states:
        state_name = states[0]
        response = client.get(f"/api/state/{state_name}")
        assert response.status_code == 200
        state_data = response.json()
        print(f"[OK] /api/state/{state_name}")

    # Test states comparison endpoint
    response = client.get("/api/states-comparison")
    assert response.status_code == 200
    print("[OK] /api/states-comparison")

    # Test justice gap endpoint
    response = client.get("/api/justice-gap")
    assert response.status_code == 200
    print("[OK] /api/justice-gap")

    # Test dataset status endpoint
    response = client.get("/api/dataset-status")
    assert response.status_code == 200
    status = response.json()
    print("[OK] /api/dataset-status")
    print(f"  Datasets loaded: {status['datasets_loaded']}")
    print(f"  Total rows processed: {status['total_rows_processed']}")

    # Test predict risk endpoint
    test_data = {
        "state": "Maharashtra",
        "district": "Mumbai",
        "year": 2014,
        "area_type": "urban",
        "time_of_day": "night",
        "lighting": "poor",
        "crowd_density": "low",
        "past_incident_level": "medium"
    }
    response = client.post("/api/predict-risk", json=test_data)
    assert response.status_code == 200
    prediction = response.json()
    print("[OK] /api/predict-risk")
    print(f"  Risk score: {prediction['risk_score']}")
    print(f"  Risk level: {prediction['risk_level']}")

    print("\nAll tests passed! API is working correctly with real datasets!")


if __name__ == "__main__":
    test_all_endpoints()
