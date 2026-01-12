# ---------------------------------------------------------
#  FLASK API for Crime Prediction
#  Author: Karan K
#  Description:
#    - Serves predictions using trained Linear Regression model
#    - Takes JSON input (State, Year)
#    - Returns predicted victim count
# ---------------------------------------------------------

from flask import Flask, request, jsonify
from flask_cors import CORS  
import joblib
import pandas as pd

# Initialize Flask app
app = Flask(__name__)
CORS(app)          

# ---------------------------------------------------------
# 1️⃣ Load the trained model and mapping
# ---------------------------------------------------------
model = joblib.load("crime_model.pkl")
state_mapping = pd.read_csv("state_mapping.csv", index_col="Code")["State"].to_dict()

# Create a reverse mapping (State → Code)
state_to_code = {v.strip(): k for k, v in state_mapping.items()}

# ---------------------------------------------------------
# 2️⃣ Define the prediction route
# ---------------------------------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    """
    Accepts JSON input:
    {
        "State": "Delhi",
        "Year": 2020
    }
    Returns predicted number of victims.
    """
    try:
        # Parse input JSON
        data = request.get_json(force=True)
        state_name = data.get("State")
        year = int(data.get("Year"))

        # Validate state input
        if state_name not in state_to_code:
            return jsonify({"error": f"State '{state_name}' not found."}), 400

        # Prepare input for model
        state_code = state_to_code[state_name]
        features = pd.DataFrame([[year, state_code]], columns=["Year", "State_Code"])

        # Make prediction
        prediction = model.predict(features)[0]

        # Return as JSON
        return jsonify({
            "State": state_name,
            "Year": year,
            "prediction": round(prediction, 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ---------------------------------------------------------
# 3️⃣ Run the Flask app
# ---------------------------------------------------------
if __name__ == "__main__":
    print("🚀 Starting Flask server... Visit http://127.0.0.1:5000/predict")
    app.run(debug=True)
