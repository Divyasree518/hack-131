import time
import json
import random
import urllib.request

BACKEND_URL = "http://localhost:3001/api/health-data"

def simulate_data():
    # 15% chance of generating anomalous (high risk) data
    is_anomaly = random.random() < 0.15  
    
    if is_anomaly:
        hr = random.uniform(105, 140)
        spo2 = random.uniform(85, 93)
        temp = random.uniform(100.5, 102.5)
    else:
        hr = random.uniform(60, 95)
        spo2 = random.uniform(95, 100)
        temp = random.uniform(97.0, 99.0)

    # Note: Using patient_id 'patient_001'
    return {
        "patient_id": "patient_001",
        "heart_rate": round(hr, 1),
        "spo2": round(spo2, 1),
        "temperature": round(temp, 1)
    }

def main():
    print("Starting IoT Simulator...")
    print(f"Sending data to {BACKEND_URL} every 5 seconds.")
    
    while True:
        try:
            data = simulate_data()
            payload = json.dumps(data).encode('utf-8')
            req = urllib.request.Request(BACKEND_URL, data=payload, headers={'Content-Type': 'application/json'})
            
            with urllib.request.urlopen(req) as response:
                if response.status in [200, 201]:
                    res_body = json.loads(response.read().decode())
                    print(f"Sent: HR={data['heart_rate']}, SpO2={data['spo2']}, Temp={data['temperature']} | Risk: {res_body.get('risk_level', 'UNKNOWN')}")
                else:
                    print(f"Failed to send data. Status: {response.status}")
        except Exception as e:
            print(f"Connection error to backend: {e}")
            
        time.sleep(5)

if __name__ == "__main__":
    main()
