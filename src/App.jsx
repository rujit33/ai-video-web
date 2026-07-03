import React, { useState } from "react";
import VideoUploader from "./components/VideoUploader";

function App() {
  const [prediction, setPrediction] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>AI Video Detection (Browser)</h1>

      <VideoUploader
        setPrediction={setPrediction}
        setProgress={setProgress}
        setLoading={setLoading}
      />

      {loading && <p>Analyzing video... {progress}%</p>}
      {prediction && <h2>Prediction: {prediction}</h2>}
    </div>
  );
}

export default App;