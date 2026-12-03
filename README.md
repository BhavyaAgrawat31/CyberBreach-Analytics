# 🛡️ CyberBreach Analytics

**A Web-Based Platform for Cybersecurity Data Analysis and Breach Insights**

## About the Project

CyberBreach Analytics is a project developed to explore and understand cybersecurity data breaches using data analysis and machine learning.

Cyberattacks and data breaches have become a major concern for organizations across different industries. However, understanding historical breach patterns and their possible impact is not always easy.

To address this, we developed CyberBreach Analytics, a platform where users can explore historical data breaches, analyze industry trends, predict breach severity, and understand possible cybersecurity risks.

The platform is intended for students, researchers, cybersecurity analysts, and businesses who want to explore cybersecurity incidents and gain useful insights from historical data.

## Features

### 1. Historical Data Analysis
- Explore historical cybersecurity breach records.
- Analyze the number of breaches across different industries.
- View information about exposed records.
- Understand different methods used in data breaches.

### 2. Predict Breach Severity
- Uses a Random Forest Machine Learning model.
- Predicts the severity of a cybersecurity breach based on the provided input.
- Helps users understand the possible impact of a breach.

### 3. Industry Comparison
- Compare breach statistics across different industries.
- Understand how cybersecurity incidents vary between sectors.

### 4. Trends Analysis
- Explore historical breach trends.
- View visualizations of breach patterns over time.
- Analyze changes in exposed records and breach methods.

### 5. Leaderboard
- View industry-wise breach statistics.
- Explore industries based on historical breach information.

### 6. Search
- Search and explore available cybersecurity breach information.

### 7. Business Risk Advisor
This feature focuses on helping businesses understand their cybersecurity risks.

Users can provide details such as:
- Industry
- Business size
- Type of data stored
- Cybersecurity budget

Based on these details, the system:
- Analyzes historical breaches in the selected industry.
- Identifies common breach methods and possible security concerns.
- Provides recommendations using predefined rules.
- Generates a short-term, medium-term, and long-term action plan.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend development and data processing |
| FastAPI | Backend API development |
| HTML | Webpage structure |
| CSS | Website styling |
| JavaScript | Frontend functionality |
| Pandas | Data analysis and processing |
| NumPy | Numerical operations |
| Scikit-learn | Machine Learning |
| Random Forest | Breach severity prediction |
| Git & GitHub | Version control |

## Project Structure

```text
CyberBreach-Analytics/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── predict.html
│   ├── compare.html
│   ├── trends.html
│   ├── leaderboard.html
│   ├── search.html
│   ├── business_advisor.html
│   ├── components.js
│   ├── style.css
│   └── public/
│       └── images/
│
├── business_risk_advisor/
│   ├── advisor.py
│   ├── historical_risk_advisor.py
│   ├── recommendation_rules.py
│   └── action_plan.py
│
├── clean_breaches.csv
├── DataBreaches(2004-2021).csv
├── clean_data.py
├── Data_Analysis.ipynb
├── model.py
├── model.pkl
├── business_risk_model.pkl
├── charts.py
├── sample.py
├── README.md
└── LICENSE
```

## How the Project Works

The application has two main analytical parts:

**Machine Learning:** A trained Random Forest model is used to predict the severity of cybersecurity breaches.

**Historical Data Analysis and Business Risk Assessment:** Historical breach records are analyzed to identify patterns and industry-specific insights. The Business Risk Advisor uses this information along with predefined rules to generate recommendations and action plans.

The frontend communicates with the FastAPI backend through API requests, and the results are displayed on the website.

## Running the Project Locally

### Step 1: Clone the Repository

```bash
git clone https://github.com/Priyanka-1172/CyberBreach-Analytics.git
```

### Step 2: Open the Project Folder

```bash
cd CyberBreach-Analytics
```

### Step 3: Create a Virtual Environment

```bash
python -m venv env
```

### Step 4: Activate the Environment

For Windows:

```bash
env\Scripts\activate
```

### Step 5: Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### Step 6: Start the Backend

Run this command from the project root:

```bash
python -m uvicorn backend.main:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### Step 7: Open the Frontend

Open `frontend/index.html` using VS Code Live Server.

## Live Demo

The project is deployed and can be accessed here:

**[CyberBreach Analytics – Live Website](https://cyber-breach-analytics.vercel.app)**

- Frontend Hosting: Vercel
- Backend Hosting: Render

## Future Improvements

Some improvements that can be considered in the future:

- Adding more recent cybersecurity breach records.
- Improving the accuracy of severity prediction.
- Adding more detailed industry-level analysis.
- Improving business-specific risk assessment.
- Integrating updated cybersecurity threat information.
- Adding more analytical features for researchers and students.

## Limitations

- The analysis depends on the available historical dataset.
- Machine Learning predictions depend on the model and its training data.
- Historical breach patterns do not guarantee future attack patterns.
- Business recommendations are based on predefined rules and should be treated as guidance rather than professional security assessments.

## Conclusion

CyberBreach Analytics brings historical cybersecurity data analysis, machine learning, and business risk assessment together in one platform.

Through this project, we aimed to make cybersecurity breach information easier to explore and understand, while also providing useful insights for people interested in cybersecurity.

---

**Developed as a student project to explore the use of data analysis and machine learning in cybersecurity.**
