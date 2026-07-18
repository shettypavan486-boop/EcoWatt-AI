import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Load dataset
df = pd.read_csv("../dataset/energydata_complete.csv")

# Drop unnecessary columns
df = df.drop(["date", "rv1", "rv2"], axis=1)

# Features and Target
X = df.drop("Appliances", axis=1)
y = df["Appliances"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Scale features
scaler = StandardScaler()

X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Train model
model = LinearRegression()

model.fit(X_train, y_train)

# Predictions
predictions = model.predict(X_test)

# Evaluation
mae = mean_absolute_error(y_test, predictions)
mse = mean_squared_error(y_test, predictions)
r2 = r2_score(y_test, predictions)

print("=" * 50)
print("MODEL TRAINED SUCCESSFULLY")
print("=" * 50)

print(f"MAE : {mae:.2f}")
print(f"MSE : {mse:.2f}")
print(f"R2 Score : {r2:.4f}")

# Save model
joblib.dump(model, "models/model.pkl")
joblib.dump(scaler, "models/scaler.pkl")

print("\nModel saved as model.pkl")
print("Scaler saved as scaler.pkl")