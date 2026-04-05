import time
import json
import random
import urllib.request
import math

BACKEND_URL = "http://localhost:3001/api/vitals"

def simulate_vitals(step, is_anomaly=False):
    hr_base = 72
    spo2_base = 98
    sys_base = 120
    dia_base = 80
    temp_base = 98.6

    if is_anomaly:
        hr = hr_base + random.uniform(30, 60)
        spo2 = spo2_base - random.uniform(5, 15)
        sys = sys_base + random.uniform(30, 60)
        dia = dia_base + random.uniform(15, 30)
        temp = temp_base + random.uniform(0.1, 1.5)
    else:
        hr = hr_base + math.sin(step) * 5 + random.uniform(-2, 2)
        spo2 = min(100, spo2_base + random.uniform(-1, 1))
        sys = sys_base + math.sin(step * 0.5) * 5 + random.uniform(-2, 2)
        dia = dia_base + math.sin(step * 0.5) * 3 + random.uniform(-2, 2)
        temp = temp_base + random.uniform(-0.2, 0.2)

    return {
        "heartRate": round(hr, 1),
        "spO2": round(spo2, 1),
        "bloodPressureSys": round(sys, 1),
        "bloodPressureDia": round(dia, 1),
        "temperature": round(temp, 1)
    }

def calculate_ml_risk(vitals):
    risk_score = 0
    if vitals["heartRate"] > 100 or vitals["heartRate"] < 50:
        risk_score += 30
    if vitals["spO2"] < 94:
        risk_score += 40
    if vitals["bloodPressureSys"] > 140 or vitals["bloodPressureSys"] < 90:
        risk_score += 20
        
    risk_score += random.uniform(0, 10)
    risk_score = min(100, round(risk_score, 1))

    if risk_score > 75:
        risk_level = "Critical"
    elif risk_score > 40:
        risk_level = "Warning"
    else:
        risk_level = "Normal"
        
    return risk_score, risk_level

def main():
    print("Starting AI-IoT Health Simulation Gateway...")
    step = 0
    anomaly_probability = 0.05

    while True:
        try:
            is_anomaly = random.random() < anomaly_probability
            vitals = simulate_vitals(step, is_anomaly)
            score, level = calculate_ml_risk(vitals)
            
            payload = {
                **vitals,
                "riskScore": score,
                "riskLevel": level
            }
            
            data = json.dumps(payload).encode('utf-8')
            req = urllib.request.Request(BACKEND_URL, data=data, headers={'Content-Type': 'application/json'})
            
            with urllib.request.urlopen(req) as response:
                if response.status == 200:
                    print(f"Sent: {payload['riskLevel']} (Score: {payload['riskScore']}) | HR: {payload['heartRate']}, SpO2: {payload['spO2']}")
                else:
                    print(f"Backend returned: {response.status}")
                
        except Exception as e:
            print(f"Simulation error: {e}")
            
        step += 0.5
        time.sleep(1.5)

if __name__ == "__main__":
    main()
