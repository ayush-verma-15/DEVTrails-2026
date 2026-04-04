import requests
import json
import sys
import traceback

output = []
output.append("=" * 60)
output.append("GigShield Fraud Detection Test Results")
output.append("=" * 60)

tests = [
    ("TEST 1: Legitimate Worker",
     {"workerId": "honest_001", "verificationSignals": {"gps": {"lat": 37.7749, "lng": -122.4194, "accuracy": 5, "speed": 0, "trajectory": {"speedVariance": 0.05}}, "accel": {"x": 0.1, "y": 0.2, "z": 9.8}, "network": {"isConnected": True, "cellTowers": 3}, "behavioral": {"typingCadence": 0.75, "swipePatterns": {"variance": 0.15}}}, "deviceFingerprint": "dev_001", "claimType": "stranded"}),
    ("TEST 2: Spoofed GPS Attack", 
     {"workerId": "spoof_002", "verificationSignals": {"gps": {"lat": 37.7749, "lng": -122.4194, "accuracy": 250, "speed": 0, "trajectory": {"speedVariance": 5.0}}, "accel": {"x": 2.1, "y": 3.2, "z": 8.5}, "network": {"isConnected": True, "cellTowers": 15}, "behavioral": {"typingCadence": 0.05, "swipePatterns": {"variance": 2.5}}}, "deviceFingerprint": "dev_002", "claimType": "stranded"}),
    ("TEST 3: Borderline Claim",
     {"workerId": "border_003", "verificationSignals": {"gps": {"lat": 37.7749, "lng": -122.4194, "accuracy": 25, "speed": 0, "trajectory": {"speedVariance": 0.5}}, "accel": {"x": 0.5, "y": 0.8, "z": 9.5}, "network": {"isConnected": True, "cellTowers": 5}, "behavioral": {"typingCadence": 0.35, "swipePatterns": {"variance": 0.8}}}, "deviceFingerprint": "dev_003", "claimType": "stranded"}),
]

for test_name, claim in tests:
    output.append("")
    output.append(test_name)
    output.append("-" * 60)
    try:
        response = requests.post("http://127.0.0.1:8000/v1/claims/verify", json=claim, timeout=5)
        output.append(f"HTTP Status: {response.status_code}")
        result = response.json()
        output.append(f"Status: {result.get('status', 'N/A')}")
        output.append(f"Confidence: {result.get('confidence', 0) * 100:.1f}%")
        if "payout" in result:
            output.append(f"Payout: ${result['payout']}")
        if "reason" in result:
            output.append(f"Reason: {result['reason']}")
    except Exception as e:
        output.append(f"ERROR: {type(e).__name__}")
        output.append(f"Message: {str(e)}")
        output.append(traceback.format_exc())

output.append("")
output.append("=" * 60)

# Write to file
with open("test_results_debug.txt", "w") as f:
    f.write("\n".join(output))

# Also print
print("\n".join(output))
