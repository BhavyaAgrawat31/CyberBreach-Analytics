from business_risk_advisor.historical_risk_advisor import analyze_industry
from business_risk_advisor.recommendation_rules import generate_recommendations
from business_risk_advisor.action_plan import generate_action_plan

def identify_historical_concerns(historical_insights):

    concerns = []

    if "message" in historical_insights:
        return concerns

    methods = historical_insights.get("method_percentages", {})

    hacking_percentage = methods.get("hacked", 0)

    if hacking_percentage >= 40:
        concerns.append({
            "area": "Account and Access Security",
            "finding": f"{hacking_percentage}% of recorded breaches involved hacking.",
            "concern": "Unauthorized access and cyberattacks are important threats to consider.",
            "suggested_action": "Strengthen MFA, access controls and application security."
        })

    return concerns

def generate_business_assessment(industry, business_size, data_stored, budget):

    # 1. Analyze historical breaches
    historical_insights = analyze_industry(industry)

    historical_concerns = identify_historical_concerns(historical_insights)

    # 2. Generate security recommendations
    recommendations = generate_recommendations(
        industry,
        business_size,
        data_stored,
        budget
    )
    action_plan = generate_action_plan(recommendations)

    # 3. Combine everything into one assessment
    assessment = {
        "business_profile": {
            "industry": industry,
            "business_size": business_size,
            "data_stored": data_stored,
            "budget": budget
        },
        "historical_insights": historical_insights,
        "historical_security_concerns": historical_concerns,
        "recommendations": recommendations,
        "action_plan": action_plan
    }

    return assessment