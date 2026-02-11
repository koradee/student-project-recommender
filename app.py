import streamlit as st
import pickle
from sklearn.metrics.pairwise import cosine_similarity

# loading the saved model files
tfidf = pickle.load(open("tfidf.pkl","rb"))
matrix = pickle.load(open("matrix.pkl","rb"))
df = pickle.load(open("data.pkl","rb"))

st.title("Student Project Recommendation Engine")

# simple dropdowns for user input
skill = st.selectbox("Primary Skill", df['Primary_Skill'].unique())
secondary = st.selectbox("Secondary Skill", df['Secondary_Skill'].unique())
domain = st.selectbox("Domain Interest", df['Domain_Interest'].unique())
# experience level is fixed
level = st.selectbox("Experience Level",
                     ["Beginner","Intermediate","Advanced"])

if st.button("Recommend Projects"):

    user_input = skill + " " + secondary + " " + domain + " " + level

    user_vec = tfidf.transform([user_input])
    similarity = cosine_similarity(user_vec, matrix)

    # finding the top 5 matches
    top = similarity.argsort()[0][-5:]

    st.subheader("Recommended Projects")

    for i in top:
        st.write(df.iloc[i]['Recommended_Project'])
