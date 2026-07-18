import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import InputForm from "./components/InputForm";
import PredictionCard from "./components/PredictionCard";

function App() {
  const [prediction, setPrediction] = useState(null);

  const handlePrediction = (value) => {
  setPrediction(value);
};

  return (
    <>
      <Navbar />

      <div className="app">
        <div className="hero">
          <h1>⚡ EcoWatt AI</h1>

          <p>
            Predict household energy consumption using Machine Learning.
          </p>
        </div>

        <div className="glass-card">
          <InputForm setPrediction={handlePrediction} />

          <PredictionCard prediction={prediction} />

        </div>
      </div>
    </>
  );
}

export default App;