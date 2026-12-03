import pandas as pd

# Load historical breach dataset
df = pd.read_csv("clean_breaches.csv")


def analyze_industry(industry):

    industry_data = df[
        df["Industry"].str.lower() == industry.lower()
    ]

    if industry_data.empty:
        return {
            "message": f"No historical records found for {industry}"
        }

    total_breaches = len(industry_data)

    method_counts = (
    industry_data["Method"]
    .str.strip()
    .str.lower()
    .str.replace(" ", "", regex=False)
    .value_counts()
)
    method_percentages = (
        (method_counts / total_breaches) * 100
    ).round(2)

    return {
        "industry": industry,
        "total_breaches": total_breaches,
        "total_records_exposed": int(industry_data["Records"].sum()),
        "average_records_exposed": round(
            industry_data["Records"].mean()
        ),
        "common_methods": method_counts.to_dict(),
        "method_percentages": method_percentages.to_dict()
    }


if __name__ == "__main__":

    result = analyze_industry("Retail")

    print(result)