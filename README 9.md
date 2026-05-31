# 📊 HR Attrition Risk Dashboard
### Strategic HR Analytics | People & Organisation

> A consulting-style, interactive HR analytics dashboard built to identify employee attrition risk segments, quantify financial exposure, and deliver targeted retention interventions — simulating a real-world HR consulting engagement.

---

## 🔍 Project Overview

This project analyzes the **IBM HR Analytics dataset (1,470 employees)** to uncover the root causes of employee attrition. Rather than stopping at model metrics, it delivers a full **executive consulting package**: risk identification, segment-level deep dives, a live risk scorecard for active employees, and ROI-quantified strategic recommendations.

**Overall Attrition Rate: 16.1%** (238 exits out of 1,470 employees)
**Target Threshold: < 12%**
**Projected Retention Savings: up to $595,000**

---

## 🚨 Key Findings

| Finding | Detail |
|---|---|
| 🔴 Highest-risk department | **Sales** — 20.67% attrition rate |
| 🔴 Second high-risk department | **Human Resources** — 19.05% attrition rate |
| ⚠️ Highest-risk segment | Sales overtime workers — **37.98% attrition rate** |
| ⚠️ Early-career risk | Employees with <2 years tenure — **29.82% attrition rate** |
| ⚠️ Early-career share of exits | New hires (<2 yrs) account for **43% of total departures** |
| 💰 Salary risk band | Employees earning <$5k/month represent **68.5% of all attritions** |
| ⭐ Top talent leakage | Outstanding performers (Rating 4) leave at **16.30%** — same rate as average employees |
| 💵 Average monthly pay | $6,503 across the organization |

---

## 🗂️ Dashboard Structure (4 Pages)

### Page 1 — Executive Summary
- 5 KPI cards: Total Headcount, Active Force, Total Attrition, Attrition Rate, Avg Monthly Pay
- Strategic Advisory Alert highlighting the 2 critical high-risk departments- 4 charts: Attrition by Department, Attrition by Tenure, Headcount by Salary Band, Performance vs Attrition

### Page 2 — Attrition Deep-Dive
- Overtime Attrition Impact (overtime vs non-overtime across departments)
- Attrition by Education Field
- Job & Environment Satisfaction Index (1–4 scale correlation)
- Distance from Home & Commute Impact

### Page 3 — Active Risk Explorer
- Live searchable employee risk scorecard table
- Composite Risk Score computed per employee using heuristics:
  - Working overtime (+risk)
  - Low tenure < 2 years (+risk)
  - Low pay < $5k/month (+risk)
- Filterable by Employee ID, Job Role, or Department

### Page 4 — Strategic Interventions
- 3 targeted retention recommendations with supporting metrics
- Interactive **Retention ROI Calculator** — adjust attrition reduction % and cost-per-exit to estimate savings

---

## 💡 Strategic Interventions

### 1. 👔 Overtime Compensation & Commission Review *(Sales Dept)*
Sales Reps working overtime show a **37.98% attrition rate**. Recommendation: cap mandatory overtime, convert to elective commission-leveraged projects, and review base salaries below $5k/month.
- **Target:** Sales Overtime Workers
- **Success Indicator:** Sales Attrition < 15%

### 2. 🌱 Early Career Structured Mentorship & Milestones *(0–2 Yrs Tenure)*
New employees (< 2 years) have a **29.82% attrition rate**, making up 43% of all exits. Recommendation: formal onboarding cohorts, mentor assignments with 2-year veteran managers, and milestone bonuses at 12 and 18 months.
- **Target:** New Hires < 2 Yrs Tenure
- **Success Indicator:** New Hire Exit Rate < 18%

### 3. ⭐ Outstanding Performer Retention Program *(Performance Rating 4)*
Top performers leave at the same rate as average employees (16.30% vs 16.04%). Recommendation: fast-track promotions, higher stock option grants, and performance-tied retention bonuses.
- **Target:** Performance Rating = 4
- **Success Indicator:** Top Talent Leakage < 8%

---

## 💰 ROI Calculator

The dashboard includes an interactive financial calculator:

```
Potential Savings = Total Attrition Count × Attrition Reduction (%) × Cost Per Exit
```

At default settings (25% reduction, $10,000/exit): **$595,000 in projected savings**

> Industry standard: employee turnover costs approximately 1.5× the employee's base salary (recruitment + training + lost productivity).

---

## 🛠️ Tech Stack

| Tool | Usage |
|---|---|
| **HTML5 / CSS3** | Dashboard layout and styling |
| **JavaScript (Vanilla)** | Interactivity, filtering, dynamic chart rendering |
| **Chart.js** | All data visualizations (bar, line, doughnut charts) |
| **Python / Pandas** | Data preprocessing and feature engineering |

---

## 📁 Project Structure

```
hr-attrition-dashboard/
│
├── index.html          # Main dashboard shell & tab structure
├── styles.css          # Full theming (dark/light mode, layout, components)
├── data.js             # Preprocessed IBM HR dataset as JS objects
├── app.js              # Chart rendering, filter logic, ROI calculator
└── README.md           # Project documentation
```

---

## 🎛️ Interactive Features

- **4 Sidebar Filters:** Department, Overtime Status, Gender, Work-Life Balance Rating
- **Dark / Light Mode Toggle**
- **Reset Filters** button
- **Live Search** in Risk Explorer (by Employee ID, Role, Department)
- **ROI Sliders** — dynamically recalculates retention savings

---

## 📦 Dataset

**IBM HR Analytics Employee Attrition & Performance**
- Source: [Kaggle — saadharoon27/hr-analytics-dataset](https://www.kaggle.com/datasets/saadharoon27/hr-analytics-dataset)
- Records: 1,470 employees, 35 features
- Features include: Department, Job Role, Monthly Income, Years at Company, Overtime, Performance Rating, Work-Life Balance, Education Field, Distance from Home, and more.

---

## 🚀 Getting Started

No installation required. This is a fully static front-end dashboard.

```bash
# Clone the repository
git clone https://github.com/your-username/hr-attrition-dashboard.git

# Open the dashboard
open index.html
# or simply double-click index.html in your file explorer
```

---


