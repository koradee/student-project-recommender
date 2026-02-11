from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity

app = FastAPI()

#Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
#allowing allow origins so frontend can talk to backend without issues
    allow_origins=["*"],  # open to everyone for now (dev mode)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#loading the trained machine learning models and data
try:
    tfidf = pickle.load(open("tfidf.pkl", "rb"))
    matrix = pickle.load(open("matrix.pkl", "rb"))
    df = pickle.load(open("data.pkl", "rb"))
except FileNotFoundError:
    # oops, files are missing! make sure to run train_model.py first
    print("Error: Model files not found. Make sure .pkl files are in the same directory.")
    tfidf = None
    matrix = None
    df = pd.DataFrame()

class RecommendationRequest(BaseModel):
    skill: str
    secondary_skill: str
    domain: str
    experience_level: str

# endpoint to get all the dropdown options (skills, domains, etc.)
@app.get("/options")
def get_options():
    if df.empty:
        return {"error": "Model not loaded"}
    return {
        "skills": df['Primary_Skill'].unique().tolist(),
        "secondary_skills": df['Secondary_Skill'].unique().tolist(),
        "domains": df['Domain_Interest'].unique().tolist(),
        "levels": ["Beginner", "Intermediate", "Advanced"]
    }

@app.post("/recommend")
def recommend(request: RecommendationRequest):
    if tfidf is None:
        return {"error": "Model not loaded"}
        
    #combine all inputs into one string to match our training data format
    user_input = f"{request.skill} {request.secondary_skill} {request.domain} {request.experience_level}"
    
    #convert input to vector and calculate similarity
    user_vec = tfidf.transform([user_input])
    similarity = cosine_similarity(user_vec, matrix)
    
    #find the top 5 most similar projects (closest match first)
    top_indices = similarity.argsort()[0][-5:][::-1]
    
    recommendations = []
    for i in top_indices:
        project_name = df.iloc[i]['Recommended_Project']
        #adding project name to the list
        recommendations.append({"name": project_name})
        
    return {"recommendations": recommendations}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)
