from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

app = Flask(__name__)
CORS(app)

# Load trained model
model = joblib.load("models/model.pkl")
scaler = joblib.load("models/scaler.pkl")


@app.route("/")
def home():
    return jsonify({
        "message": "EcoWatt AI Backend Running Successfully!"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        features = [
            data["lights"],
            data["T1"],
            data["RH_1"],
            data["T2"],
            data["RH_2"],
            data["T3"],
            data["RH_3"],
            data["T4"],
            data["RH_4"],
            data["T5"],
            data["RH_5"],
            data["T6"],
            data["RH_6"],
            data["T7"],
            data["RH_7"],
            data["T8"],
            data["RH_8"],
            data["T9"],
            data["RH_9"],
            data["T_out"],
            data["Press_mm_hg"],
            data["RH_out"],
            data["Windspeed"],
            data["Visibility"],
            data["Tdewpoint"]
        ]

        features = scaler.transform([features])

        prediction = model.predict(features)

        return jsonify({
            "predicted_energy": round(float(prediction[0]), 2)
        })

    except Exception as e:
        print("ERROR:", e)   # <-- Add this line

        return jsonify({
            "error": str(e)
        }), 400


if __name__ == "__main__":
    app.run(debug=True)