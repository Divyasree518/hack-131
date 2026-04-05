from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Dummy ML logic matching a trained health risk model
def predict_risk(hr, spo2, temp):
    score = 0
    if hr > 100:
        score += 30
    elif hr < 50:
        score += 20
        
    if spo2 < 90:
        score += 50
    elif spo2 < 94:
        score += 30
        
    if temp > 100.4 or temp < 96:
        score += 20
        
    if score >= 60:
        return "HIGH"
    elif score >= 30:
        return "MEDIUM"
    else:
        return "LOW"

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    if not data:
        return jsonify({"error": "No data provided"}), 400
        
    hr = data.get('heart_rate', 70)
    spo2 = data.get('spo2', 98)
    temp = data.get('temperature', 98.6)
    
    risk = predict_risk(hr, spo2, temp)
    
    return jsonify({
        "risk": risk
    })

if __name__ == '__main__':
    app.run(port=5000, debug=True)
