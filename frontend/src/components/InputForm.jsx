import { useState } from "react";
import API from "../services/api";

const fieldLabels = {
  lights: "💡 Lighting Usage (W)",

  T1: "🌡 Kitchen Temperature (°C)",
  RH_1: "💧 Kitchen Humidity (%)",

  T2: "🌡 Living Room Temperature (°C)",
  RH_2: "💧 Living Room Humidity (%)",

  T3: "🌡 Laundry Room Temperature (°C)",
  RH_3: "💧 Laundry Room Humidity (%)",

  T4: "🌡 Office Temperature (°C)",
  RH_4: "💧 Office Humidity (%)",

  T5: "🌡 Bathroom Temperature (°C)",
  RH_5: "💧 Bathroom Humidity (%)",

  T6: "🌡 Outside Building Temperature (°C)",
  RH_6: "💧 Outside Building Humidity (%)",

  T7: "🌡 Ironing Room Temperature (°C)",
  RH_7: "💧 Ironing Room Humidity (%)",

  T8: "🌡 Teen Room Temperature (°C)",
  RH_8: "💧 Teen Room Humidity (%)",

  T9: "🌡 Parent Room Temperature (°C)",
  RH_9: "💧 Parent Room Humidity (%)",

  T_out: "🌤 Outdoor Temperature (°C)",
  RH_out: "🌦 Outdoor Humidity (%)",

  Press_mm_hg: "🌬 Air Pressure (mmHg)",
  Windspeed: "💨 Wind Speed (m/s)",
  Visibility: "👀 Visibility (km)",
  Tdewpoint: "🌫 Dew Point (°C)",
};

function InputForm({ setPrediction }) {
  const [formData, setFormData] = useState({
    lights: 30,
    T1: 20,
    RH_1: 45,
    T2: 20,
    RH_2: 45,
    T3: 20,
    RH_3: 45,
    T4: 20,
    RH_4: 45,
    T5: 20,
    RH_5: 45,
    T6: 20,
    RH_6: 45,
    T7: 20,
    RH_7: 45,
    T8: 20,
    RH_8: 45,
    T9: 20,
    RH_9: 45,
    T_out: 15,
    Press_mm_hg: 760,
    RH_out: 70,
    Windspeed: 3,
    Visibility: 40,
    Tdewpoint: 10,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value),
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
    const res = await API.post("/predict", formData);

    setPrediction(res.data.predicted_energy);
  } catch (err) {
    alert("Prediction failed!");
    console.error(err);
  }

  setLoading(false);
};

  return (
  <form
    onSubmit={handleSubmit}
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(2,1fr)",
      gap: "15px",
      marginTop: "30px",
    }}
  >
    {Object.keys(formData).map((key) => (
      <div key={key}>
        <label
          style={{
            color: "white",
            fontWeight: "bold",
            display: "block",
            marginBottom: "8px",
            fontSize: "16px",
          }}
        >
          {fieldLabels[key] || key}
        </label>

        <input
          type="number"
          name={key}
          value={formData[key]}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "5px",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.3)",
            background: "rgba(255,255,255,0.15)",
            color: "white",
            fontSize: "16px",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
      </div>
    ))}

    <button
  type="submit"
  disabled={loading}
  style={{
    gridColumn: "span 2",
    padding: "15px",
    background: loading ? "#64748b" : "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: loading ? "not-allowed" : "pointer",
    fontSize: "18px",
    fontWeight: "bold",
    transition: "0.3s",
  }}
>
  {loading ? "⚡ Predicting..." : "⚡ Predict Energy"}
</button>
</form>
);
}

export default InputForm;