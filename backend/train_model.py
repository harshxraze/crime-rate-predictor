# ---------------------------------------------------------
#  TRAIN MODEL: Crime Prediction using Indian NCRB Data
#  Author: Karan K
#  Description:
#    - Combines 2016–2018 NCRB datasets (Victims of Rape)
#    - Cleans data and aligns structure
#    - Encodes State names numerically
#    - Trains a Linear Regression model to predict
#      total women rape victims based on State & Year
# ---------------------------------------------------------

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score
import joblib

# ---------------------------------------------------------
# 1️⃣ Load all CSVs (each file = data for one year)
# ---------------------------------------------------------
df_2016 = pd.read_csv("2016 Victims of Rape.csv")
df_2017 = pd.read_csv("2017 Victims of Rape.csv")
df_2018 = pd.read_csv("2018 Victims of Rape.csv")

# Clean column names (remove extra spaces) and add 'Year'
for df, year in zip([df_2016, df_2017, df_2018], [2016, 2017, 2018]):
    df.columns = df.columns.str.strip()
    df["Year"] = year

# ---------------------------------------------------------
# 2️⃣ Merge all years into one combined dataset
# ---------------------------------------------------------
data = pd.concat([df_2016, df_2017, df_2018], ignore_index=True)

# Remove duplicate columns (if any exist)
data = data.loc[:, ~data.columns.duplicated()]

# ---------------------------------------------------------
# 3️⃣ Select only the necessary columns for training
# ---------------------------------------------------------
target_col = "Women Victims of Rape (Above 18 Yrs) - Total Women/Adult Victims"
data = data[["Year", "State/UT", target_col]].dropna()

# ---------------------------------------------------------
# 4️⃣ Encode 'State/UT' column into numeric codes
#     (ML models need numbers, not text)
# ---------------------------------------------------------
data["State_Code"] = pd.Categorical(data["State/UT"].astype(str)).codes

# Create a mapping file (for human-readable state names later)
state_mapping = dict(enumerate(pd.Categorical(data["State/UT"].astype(str)).categories))

# ---------------------------------------------------------
# 5️⃣ Split data into training and testing sets
# ---------------------------------------------------------
X = data[["Year", "State_Code"]]   # Features
y = data[target_col]               # Target variable

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)

# ---------------------------------------------------------
# 6️⃣ Train a Linear Regression model
# ---------------------------------------------------------
model = LinearRegression()
model.fit(X_train, y_train)

# ---------------------------------------------------------
# 7️⃣ Evaluate model accuracy (R² score)
# ---------------------------------------------------------
y_pred = model.predict(X_test)
score = r2_score(y_test, y_pred)

# ---------------------------------------------------------
# 8️⃣ Save trained model and state mapping for reuse
# ---------------------------------------------------------
joblib.dump(model, "crime_model.pkl")
pd.Series(state_mapping).to_csv("state_mapping.csv", header=["State"], index_label="Code")

# ---------------------------------------------------------
# ✅ Final Output
# ---------------------------------------------------------
print(f"✅ Model trained successfully! R² Score: {score:.2f}")
print("💾 Model saved as: crime_model.pkl")
print("🗺️ State mapping saved as: state_mapping.csv")
