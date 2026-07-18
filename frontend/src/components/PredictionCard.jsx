import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import "./PredictionCard.css";

export default function PredictionCard({ prediction }) {
  if (prediction === null) return null;

  let level = "";
  let color = "";
  let message = "";

  if (prediction < 100) {
    level = "🟢 Low";
    color = "#22c55e";
    message =
      "Excellent! Your household energy consumption is very efficient.";
  } else if (prediction < 300) {
    level = "🟠 Moderate";
    color = "#f59e0b";
    message =
      "Normal energy usage. There are still opportunities to save electricity.";
  } else {
    level = "🔴 High";
    color = "#ef4444";
    message =
      "High energy consumption detected. Consider reducing unnecessary appliance usage.";
  }

  return (
    <div className="prediction-card">
      <ElectricBoltIcon sx={{ fontSize: 70, color: "#2563eb" }} />

      <h2>Predicted Energy Consumption</h2>

            <>
        <h1>{prediction.toFixed(2)} Wh</h1>
        <h4 style={{ color: "#64748b", marginTop: "-10px" }}>
            ({(prediction / 1000).toFixed(3)} kWh)
        </h4>
        </>

      <h3
  style={{
    color: "#2563eb",
    marginBottom: "15px",
    fontSize: "30px",
    fontWeight: "700",
  }}
/>

      <p>{message}</p>

      <div
        style={{
          marginTop: "25px",
          padding: "20px",
          background: "#f8fafc",
          borderRadius: "16px",
          textAlign: "left",
        }}
      >
        <h3 style={{ color: "#2563eb" }}>
          <TipsAndUpdatesIcon sx={{ verticalAlign: "middle" }} /> AI Energy Tips
        </h3>

        <ul>
          <li>💡 Switch off lights when not in use.</li>
          <li>🌡️ Maintain AC temperature around 24°C.</li>
          <li>⚡ Use energy-efficient appliances.</li>
          <li>🕒 Unplug devices when idle.</li>
        </ul>
      </div>
    </div>
  );
}