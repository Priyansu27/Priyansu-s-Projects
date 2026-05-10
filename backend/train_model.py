import pandas as pd
import re
import pickle

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

print("Loading dataset...")

# LOAD DATASET
df = pd.read_csv("toxic_comments.csv")

print(df.head())

# =========================
# CLEAN TEXT
# =========================

def clean_text(text):

    text = str(text).lower()

    # remove urls
    text = re.sub(r"http\\S+", "", text)

    # remove special chars
    text = re.sub(r"[^a-zA-Z\\s]", " ", text)

    # remove extra spaces
    text = re.sub(r"\\s+", " ", text).strip()

    return text

df["tweet"] = df["tweet"].apply(clean_text)

# =========================
# CONVERT LABELS
# =========================

# class 0 or 1 => harmful
# class 2 => safe

df["label"] = df["class"].apply(
    lambda x: 0 if x == 2 else 1
)

# =========================
# FEATURES + LABELS
# =========================

X = df["tweet"]
y = df["label"]

# =========================
# SPLIT DATA
# =========================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# =========================
# MODEL PIPELINE
# =========================

model = Pipeline([
    (
        "tfidf",
        TfidfVectorizer(
            max_features=10000,
            ngram_range=(1, 2)
        )
    ),
    (
        "classifier",
        LogisticRegression(max_iter=1000)
    )
])

print("Training model...")

# =========================
# TRAIN
# =========================

model.fit(X_train, y_train)

print("Training completed!")

# =========================
# TEST
# =========================

predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print("\\nAccuracy:", accuracy)

print("\\nClassification Report:")
print(classification_report(y_test, predictions))

# =========================
# SAVE MODEL
# =========================

with open("cyberbullying_model.pkl", "wb") as file:
    pickle.dump(model, file)

print("\\nModel saved successfully!")