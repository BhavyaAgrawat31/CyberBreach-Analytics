def generate_action_plan(recommendations):

    action_plan = {
        "Immediate": [],
        "Short-term": [],
        "Ongoing": [
            "Review user access permissions regularly.",
            "Monitor systems for unusual activities.",
            "Review and update security practices periodically."
        ]
    }

    task_map = {
        "Personal Data Protection":
            "Encrypt personal information and restrict access.",
        "Financial Data Security":
            "Secure payment processing and protect financial records.",
        "Account and Credential Security":
            "Enable MFA and review account permissions.",
        "Intellectual Property Protection":
            "Restrict access to proprietary files and maintain secure backups.",
        "Industry-Specific Security":
            "Implement the recommended industry-specific security controls.",
        "Backup and Recovery":
            "Create secure backups and test data recovery."
    }

    for item in recommendations:
        area = item["area"]
        priority = item["priority"]

        task = task_map.get(area, item["recommendation"])

        if priority == "High":
            action_plan["Immediate"].append(task)
        else:
            action_plan["Short-term"].append(task)

    if not action_plan["Short-term"]:
        action_plan["Short-term"] = [
            "Conduct regular security assessments.",
            "Review employee security awareness and training."
        ]

    return action_plan