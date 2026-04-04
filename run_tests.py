import requests
import json

tests = [
    ("Legitimate", {
        "workerId": "honest_001",
        "verificationSignals": {
            "gps": {"lat": 37.7749, "lng": -122.4194, "accuracy": 5, "speed": 0, "trajectory": {"speedVariance": 0.05}},
            "accel": {"x": 0.1, "y": 0.2, "z": 9.8},
            "network": {"isConnected": True, "cellTowers": 3},
            "behavioral": {"typingCadence": 0.75, "swipePatterns": {"variance": 0.15}}
        },
        "deviceFingerprint": "dev_001",
        "claimType": "stranded"
    }),
    ("SpoofedGPS", {
        "workerId": "spoof_002",
        "verificationSignals": {
            "gps": {"lat": 37.7749, "lng": -122.4194, "accuracy": 250, "speed": 0, "trajectory": {"speedVariance": 5.0}},
            "accel": {"x": 2.1, "y": 3.2, "z": 8.5},
            "network": {"isConnected": True, "cellTowers": 15},
            "behavioral": {"typingCadence": 0.05, "swipePatterns": {"variance": 2.5}}
        },
        "deviceFingerprint": "dev_002",
        "claimType": "stranded"
    }),
    ("Borderline", {
        "workerId": "border_003",
        "verificationSignals": {
            "gps": {"lat": 37.7749, "lng": -122.4194, "accuracy": 25, "speed": 0, "trajectory": {"speedVariance": 0.5}},
            "accel": {"x": 0.5, "y": 0.8, "z": 9.5},
            "network": {"isConnected": True, "cellTowers": 5},
            "behavioral": {"typingCadence": 0.35, "swipePatterns": {"variance": 0.8}}
        },
        "deviceFingerprint": "dev_003",
        "claimType": "stranded"
    })
]

results = []
for name, claim in tests:
    try:
        r = requests.post("http://127.0.0.1:8000/v1/claims/verify", json=claim, timeout=5)
        results.append(f"{name}: {r.status_code} - {json.dumps(r.json())}")
    except Exception as e:
        results.append(f"{name}: ERROR - {str(e)}")

with open("final_results.json", "w") as f:
    json.dump({"tests": results}, f, indent=2)

print(json.dumps({"tests": results}, indent=2))
