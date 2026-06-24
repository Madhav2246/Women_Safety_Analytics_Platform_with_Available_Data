def generate_explanation(data, risk_score, risk_level, risk_factors):
    factors = []
    explanations = []
    
    if data["time_of_day"] == "night":
        factors.append("night travel")
        explanations.append("travelling at night")
    elif data["time_of_day"] == "evening":
        factors.append("evening travel")
        explanations.append("travelling in the evening")
    
    if data["lighting"] == "poor":
        factors.append("poor lighting")
        explanations.append("poor lighting conditions")
    elif data["lighting"] == "medium":
        factors.append("medium lighting")
        explanations.append("medium lighting conditions")
    
    if data["crowd_density"] == "low":
        factors.append("low crowd density")
        explanations.append("low crowd density")
    elif data["crowd_density"] == "medium":
        factors.append("medium crowd density")
        explanations.append("medium crowd density")
    
    if data["past_incident_level"] == "high":
        factors.append("high past incidents")
        explanations.append("high past incident levels in the area")
    elif data["past_incident_level"] == "medium":
        factors.append("medium past incidents")
        explanations.append("medium past incident levels in the area")
    
    if risk_factors["justice_gap_score"] > 60:
        factors.append("high pendency rate")
    
    if risk_factors["crime_rate_score"] > 50:
        factors.append("high local crime rate")
    
    explanation_parts = []
    if risk_level == "High":
        explanation_parts.append(f"This area is considered high risk because of {', '.join(explanations[:-1])}{' and ' + explanations[-1] if len(explanations) > 1 else explanations[0]}.")
    elif risk_level == "Medium":
        explanation_parts.append(f"This area has moderate risk factors including {', '.join(explanations[:-1])}{' and ' + explanations[-1] if len(explanations) > 1 else explanations[0]}.")
    else:
        explanation_parts.append("This area is considered low risk with favorable safety conditions.")
    
    recommendation = generate_recommendation(risk_level, factors)
    
    return " ".join(explanation_parts), factors, recommendation


def generate_recommendation(risk_level, factors):
    if risk_level == "High":
        return "Prefer a safer route if possible, share your live location with trusted contacts, and avoid travelling alone at this time. Consider using CausalGuard's emergency features if needed."
    elif risk_level == "Medium":
        return "Stay alert, keep your phone accessible, and consider sharing your location. CausalGuard can help monitor your journey and provide assistance if needed."
    else:
        return "Continue to take standard precautions. CausalGuard is available for any emergency assistance you may require."


def generate_what_if_analysis(data, risk_factors):
    what_ifs = []
    
    if data["lighting"] == "poor":
        what_ifs.append({
            "scenario": "If lighting improves from poor to good",
            "impact": "Risk would decrease significantly"
        })
    
    if data["crowd_density"] == "low":
        what_ifs.append({
            "scenario": "If crowd density increases to high",
            "impact": "Risk would decrease"
        })
    
    if data["time_of_day"] == "night":
        what_ifs.append({
            "scenario": "If travel time changes from night to evening",
            "impact": "Risk would decrease"
        })
    
    if data["time_of_day"] in ["night", "evening"]:
        what_ifs.append({
            "scenario": "If travel time changes to morning/afternoon",
            "impact": "Risk would decrease significantly"
        })
    
    return what_ifs
