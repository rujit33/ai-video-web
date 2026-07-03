import React, { useRef } from "react";
import { extract16Frames } from "../utils/frameExtractor";
import { runPrediction } from "../services/predictionService";

function VideoUploader({ setPrediction, setProgress, setLoading }) {
  const videoRef = useRef(null);

  const handlePredict = async (e) => {
    const file = e.target.files[0];
    if (!file) return alert("Select a video!");

    setLoading(true);
    setProgress(0);
    setPrediction(null);

    const url = URL.createObjectURL(file);
    const video = videoRef.current;
    video.src = url;

    await video.play();
    video.pause();

    try {
      const inputTensor = await extract16Frames(video, setProgress);
      const result = await runPrediction(inputTensor, setProgress);

      setPrediction(result);
      setProgress(100);
    } catch (err) {
      console.error(err);
      alert("Error during inference");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <input type="file" accept="video/*" onChange={handlePredict} />
      <video ref={videoRef} style={{ display: "none" }} />
    </>
  );
}

export default VideoUploader;