import pandas as pd
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer

# load the dataset from csv file
df = pd.read_csv("studnets info.csv")

# prepare data by combining columns
df['combined_features'] = (
    df['Primary_Skill'] + " " +
    df['Secondary_Skill'] + " " +
    df['Domain_Interest'] + " " +
    df['Experience_Level']
)

# creating the model using TF-IDF
tfidf = TfidfVectorizer()
matrix = tfidf.fit_transform(df['combined_features'])

# saving the trained model and data for the app to use
pickle.dump(matrix, open("matrix.pkl","wb"))
pickle.dump(df, open("data.pkl","wb"))

print("Model saved!")
