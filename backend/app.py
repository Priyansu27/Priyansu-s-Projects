from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import os
print("Starting Flask server...")

app = Flask(__name__)
CORS(app)

print("Loading model...")

# Load trained model
with open("cyberbullying_model.pkl", "rb") as file:
    model = pickle.load(file)

print("Model loaded successfully!")

# Home route
@app.route("/")
def home():
    return "Backend is running!"

# Prediction route
@app.route("/analyze", methods=["POST"])
@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.get_json()

    text = data["text"]

    prediction = model.predict([text])[0]

    probability = model.predict_proba([text])[0]

    confidence = float(max(probability))

    if prediction == 2:
        classification = "safe"
    else:
        classification = "harmful"

    result = {
        "classification": classification,
        "confidence": confidence
    }

    return jsonify(result)

# Run server
if __name__ == "__main__":
    print("Running Flask app...")
  

port = int(os.environ.get("PORT", 5000))

app.run(host="0.0.0.0", port=port)