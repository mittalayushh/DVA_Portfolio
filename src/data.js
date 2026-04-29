const base = import.meta.env.BASE_URL

const projects = [
  {
    name: "India Renewable Investment",
    description: "Data-driven analysis of India’s state-wise electricity generation and renewable potential using 8,576 records from NITI Aayog’s National Data & Analytics Platform (NDAP, Dataset 7092) covering FY2006–2020. Built a cleaned panel dataset, KPI framework, and interactive dashboard to quantify coal dependency, renewable share, and unused solar/wind potential across states. Identified high-impact state×technology clusters (e.g., solar in Rajasthan, wind/solar in Gujarat & Andhra Pradesh) to prioritise capital deployment and inform grid, storage, and coal-transition planning for accelerated renewable adoption.",
    image: `${base}Energy_Consumption.png`,
    tags: ["Data Analytics", "Google Sheets", "Pivot Tables"],
    github: "https://docs.google.com/spreadsheets/d/1O3n5qavxGNlBKCuYQ8pY9TxpahWzx4nqm2K0ENKo37Y/edit?gid=1214297897#gid=1214297897"
  },
  {
    name: "Diabetes Readmission Analysis",
    description: "Analyzed a decade of clinical data from 130 US hospitals to predict 30-day readmissions. Built an ETL pipeline to clean and transform data, engineered features, and designed an interactive Tableau dashboard for decision support regarding patient treatment and discharge.",
    image: `${base}Patient_Risk_Analysis.png`,
    tags: ["Python", "ETL", "Tableau", "Statistical Analysis"],
    github: "https://github.com/Dhanvin1520/SectionC_G-10_DiabetesReadmissionAnalysis"
  },
  {
    name: "Lifecycle-Driven Analysis of Aadhaar Enrolment & Updates for Proactive Service Capacity Planning",
    description: "Data-driven analysis of Aadhaar enrolment, demographic updates, and biometric Mandatory Biometric Updates (MBUs) using large-scale operational datasets from the Unique Identification Authority of India (UIDAI). Cleaned and unified multi-source records across states, districts, age groups, and time to detect regional, seasonal, and policy-driven demand patterns. Identified bottlenecks such as school-admission MBU spikes, migration-led adult KYC surges, and extreme deadline shocks (e.g., ~11M updates in a single day) to recommend anticipatory resource deployment, mobile enrolment rosters, and state-specific capacity planning—shifting UIDAI operations from reactive service delivery to lifecycle-based identity governance.",
    image: "",
    tags: ["Data Analytics", "Data Cleaning", "Operations Analysis", "Public Policy Data", "Google Sheets"],
    github: "https://github.com/aaneesa/UIDAI-hackathon"
  }
]

export default projects
