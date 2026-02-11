# Student Project Recommendation Engine

This project is a web application that recommends student projects based on their skills, domain interest, and experience level. It features a modern, glassmorphism-styled React frontend and a Python FastAPI backend using a machine learning model.

## 🚀 Tech Stack

- **Backend**: Python, FastAPI, Scikit-learn (for TF-IDF and Cosine Similarity), Pandas
- **Frontend**: React, Vite, Framer Motion (animations), Lucide React (icons), Axios
- **Styling**: CSS Modules, Glassmorphism design

## 📂 Project Structure

```
Student Project Recommendation Engine
├── api.py                 # FastAPI Backend
├── app.py                 # (Optional) Original Streamlit version
├── train_model.py         # Script to train and save the model
├── data.pkl               # Saved dataframe
├── matrix.pkl             # Saved TF-IDF matrix
├── tfidf.pkl              # Saved vectorizer
├── requirements.txt       # Python dependencies
└── frontend/              # React Frontend
    ├── src/
    │   ├── App.jsx        # Main React component
    │   └── index.css      # Global styles (Glassmorphism)
    └── package.json       # Frontend dependencies
```

## 🛠️ Setup & Installation

### 1. Backend Setup (Python)

Navigate to the project root directory:

```bash
cd "c:\Users\sskor\OneDrive\Desktop\Student Project Recommendation Engine"
```

Install the required Python packages:

```bash
pip install fastapi uvicorn pandas scikit-learn
# If you haven't run the training script yet:
# python train_model.py
```

Start the Backend Server:

```bash
python api.py
```
*The backend will start on `http://localhost:8080`*

### 2. Frontend Setup (React)

Open a **new terminal** and navigate to the `frontend` folder:

```bash
cd frontend
```

Install Node.js dependencies:

```bash
npm install
```

Start the Frontend Dev Server:

```bash
npm run dev
```
*The frontend will start on `http://localhost:5173` (or similar)*

## 🖥️ Usage

1.  Open your browser and go to the frontend URL (e.g., `http://localhost:5173`).
2.  Select your **Primary Skill**, **Secondary Skill**, **Domain Interest**, and **Experience Level** from the dropdowns.
3.  Click **"Find Projects"**.
4.  The app will display the top 5 recommended projects based on your inputs.

## 📝 Notes

-   **Model**: The recommendation logic uses Cosine Similarity on TF-IDF vectors of the project descriptions/metadata.
-   **API**: The backend serves at `http://localhost:8080`. Ensure this port is free or update `api.py` and `frontend/src/App.jsx` accordingly.
