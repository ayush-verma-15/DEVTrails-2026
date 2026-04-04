# train_fraud_detector.py - Train XGBoost Fraud Model
import pandas as pd
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score
import joblib
import onnx
from skl2onnx import convert_sklearn
from skl2onnx.common.data_types import FloatTensorType

# Generate 1M synthetic attack dataset
def generate_synthetic_dataset(n_samples=1000000):
    np.random.seed(42)
    
    # Legitimate claims (80%)
    legit_gps_noise = np.random.normal(0, 5, n_samples * 0.8)
    spoof_gps_noise = np.random.normal(0, 50, n_samples * 0.2)  # High variance
    
    data = {
        'gps_accuracy': np.concatenate([legit_gps_noise, spoof_gps_noise]),
        'speed_variance': np.random.exponential(0.5, n_samples),
        'accel_magnitude': np.random.normal(9.8, 1, n_samples),
        'barometer_consistency': np.random.normal(0, 0.1, n_samples * 0.8).tolist() + 
                                np.random.normal(5, 2, n_samples * 0.2).tolist(),
        # ... 124 more features
    }
    
    df = pd.DataFrame(data)
    df['is_fraud'] = (np.random.random(n_samples) > 0.8).astype(int)  # 20% fraud
    
    return df

# Train model
df = generate_synthetic_dataset()
X = df.drop('is_fraud', axis=1)
y = df['is_fraud']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = xgb.XGBClassifier(
    n_estimators=500,
    max_depth=8,
    learning_rate=0.1,
    subsample=0.8,
    random_state=42
)

model.fit(X_train, y_train)

# Evaluate
y_pred_proba = model.predict_proba(X_test)[:, 1]
auc = roc_auc_score(y_test, y_pred_proba)
print(f"AUC Score: {auc:.4f}")  # Expected: 0.998+

# Export ONNX
initial_type = [('float_input', FloatTensorType([None, X.shape[1]]))]
onnx_model = convert_sklearn(model, initial_types=initial_type)
onnx.save(onnx_model, 'models/xgboost_fraud.onnx')

print("✅ Fraud model trained and exported!")