# CyberBreach Analytics
# Business Risk Advisor - Recommendation Rules



def generate_recommendations(industry, business_size, data_stored, budget):

    recommendations = []
    selected = set(data_stored)

    # 1. Personal Data Protection
    personal_data = {
        "Customer personal information",
        "Employee information",
        "Health or medical records"
    }

    if selected & personal_data:
        recommendations.append({
            "area": "Personal Data Protection",
            "priority": "High",
            "recommendation": "Encrypt sensitive personal information and restrict access to authorized employees.",
            "reason": "The business stores sensitive personal information."
        })

    # 2. Financial Data Security
    financial_data = {
        "Payment information",
        "Business and financial records"
    }

    if selected & financial_data:
        recommendations.append({
            "area": "Financial Data Security",
            "priority": "High",
            "recommendation": "Protect financial records using encryption, restricted access and secure payment processing. Avoid storing raw card details.",
            "reason": "The business stores sensitive financial or payment information."
        })

    # 3. Account and Credential Security
    if business_size in ["Small startup", "Small business"]:
        access_action = "Enable MFA, use secure password hashing and restrict account permissions."
    elif business_size == "Medium business":
        access_action = "Implement MFA, role-based access controls and regular permission audits."
    else:
        access_action = "Implement centralized identity management, MFA and continuous access monitoring."

    recommendations.append({
        "area": "Account and Credential Security",
        "priority": "High",
        "recommendation": access_action,
        "reason": "Strong authentication and access controls reduce unauthorized access risks."
    })

    # 4. Intellectual Property Protection
    if "Intellectual property" in selected:
        recommendations.append({
            "area": "Intellectual Property Protection",
            "priority": "High",
            "recommendation": "Restrict access to proprietary files, maintain activity logs and keep secure backups.",
            "reason": "The business stores valuable intellectual property."
        })

    # 5. Industry-specific Security
    industry_advice = {
        "Finance": "Strengthen transaction monitoring, financial access auditing and fraud detection.",
        "Healthcare": "Apply strict access controls and audit access to sensitive medical information.",
        "Retail": "Secure customer databases and online payment processes.",
        "Technology": "Protect source code, API keys and development environments.",
        "Government": "Enforce strict access permissions and security audit logging.",
        "Education": "Protect student and staff records through secure storage and access restrictions.",
        "Media": "Protect digital content, intellectual property and publishing accounts."
    }

    if industry in industry_advice:
        recommendations.append({
            "area": "Industry-Specific Security",
            "priority": "High" if industry in ["Finance", "Healthcare"] else "Medium",
            "recommendation": industry_advice[industry],
            "reason": f"These controls address security concerns relevant to the {industry} industry."
        })

    # 6. Backup and Recovery
    if selected:
        recommendations.append({
            "area": "Backup and Recovery",
            "priority": "Medium",
            "recommendation": "Maintain regular secure backups and periodically test data recovery.",
            "reason": "Backups help restore important business information after data loss or security incidents."
        })

    
    # 8. Prioritize recommendations
    priority_order = {
        "Personal Data Protection": 1,
        "Financial Data Security": 1,
        "Intellectual Property Protection": 1,
        "Account and Credential Security": 2,
        "Industry-Specific Security": 3,
        "Backup and Recovery": 4
    }

    recommendations.sort(
        key=lambda item: priority_order.get(item["area"], 5)
    )

    # Return maximum four recommendations
    return recommendations[:4]
