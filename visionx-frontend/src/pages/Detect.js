import { useState, useEffect, useRef } from "react";
import axios from "axios";

import alarmSound from "../assets/warning.mp3";
import ModelSelector from "../components/ModelSelector";
import ImageUpload from "../components/ImageUpload";
import VideoUpload from "../components/VideoUpload";
import WebcamFeed from "../components/WebcamFeed";
import AlertBanner from "../components/AlertBanner";
import ConfidenceBar from "../components/ConfidenceBar";
import DetectionStats from "../components/DetectionStats";
import DetectionHistory from "../components/DetectionHistory";

const Detect = () => {

  const [imageDetections, setImageDetections] = useState([]);
  const [videoDetections, setVideoDetections] = useState([]);
  const [selectedModel, setSelectedModel] = useState("nano");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);

  const alarmRef = useRef(new Audio(alarmSound));

 

  const sendToBackend = async (file, type = "image") => {

    if (isProcessing) return;

    setIsProcessing(true);

    const formData = new FormData();
    formData.append("image", file);
    formData.append("model", selectedModel);

    try {

      const res = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const newDetections = res?.data?.detections || [];

      if (type === "image") {
        setImageDetections(newDetections);
      } else {
        setVideoDetections(newDetections);
      }

    } catch (err) {
      console.error("Backend error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  

  useEffect(() => {

    if (!cameraOn) return;

    const interval = setInterval(async () => {

      try {
        const res = await fetch("http://127.0.0.1:5000/detections");
        const data = await res.json();

        setVideoDetections(data.detections || []);

      } catch (err) {
        console.error("Detection fetch error:", err);
      }

    }, 1000);

    return () => clearInterval(interval);

  }, [cameraOn]);

 

  const getThreatLevel = (label) => {

    const name = label.toLowerCase();

    if (
      name.includes("gun") ||
      name.includes("pistol") ||
      name.includes("rifle") ||
      name.includes("knife") ||
      name.includes("grenade") ||
      name.includes("bomb") ||
      name.includes("weapon")
    ) return { level: "HIGH", color: "red" };

    if (name.includes("hammer") || name.includes("baseball bat"))
      return { level: "MEDIUM", color: "orange" };

    if (name.includes("scissors"))
      return { level: "LOW", color: "green" };

    return { level: "NONE", color: "gray" };
  };

  const allDetections = [...imageDetections, ...videoDetections];

  const suspiciousDetected = allDetections.some((d) => {
    const threat = getThreatLevel(d.label);
    return threat.level !== "NONE";
  });

 

  useEffect(() => {

    const alarm = alarmRef.current;

    if (suspiciousDetected) {

      alarm.pause();
      alarm.currentTime = 0;
      alarm.play().catch(() => {});

      const timer = setTimeout(() => {
        alarm.pause();
        alarm.currentTime = 0;
      }, 5000);

      return () => clearTimeout(timer);
    }

  }, [allDetections]);

  const getStatusMessage = () => {

    if (allDetections.length === 0) return "ℹ️ No objects detected";
    if (suspiciousDetected) return "🚨 Suspicious object detected!";

    return "✔ No suspicious objects detected";
  };

  return (

    <div>

      <h2 style={{ marginBottom: "10px" }}>Live Detection</h2>

      <div className="detect-layout">

        {/* LEFT PANEL */}
        <div className="detect-panel">

          {/* <h3>Controls</h3> */}

          <ModelSelector
            selectedModel={selectedModel}
            setSelectedModel={setSelectedModel}
          />

          <AlertBanner message={getStatusMessage()} />

          <DetectionStats detections={allDetections} />
          <DetectionHistory detections={allDetections} />

        </div>

        {/* RIGHT PANEL */}
        <div className="detect-panel">

         
          {!cameraOn && (
            <>
              <button onClick={() => setCameraOn(true)}>Open Camera</button>
              <h3 style={{ marginTop: "10px" }}>Detection Area</h3>
            </>
          )}

          {cameraOn && (
            <>
              <button onClick={() => setCameraOn(false)}>Stop Camera</button>
              <h3 style={{ marginTop: "18px" }}>Detection Area</h3>
              <WebcamFeed />
            </>
          )}

        
          <>
            <ImageUpload
              onDetect={(file) => sendToBackend(file, "image")}
              detections={imageDetections}
            />
            <h3 style={{ marginTop: "18px" }}>Image Upload</h3>
          </>

         
          <>
            <VideoUpload
              onDetect={(file) => sendToBackend(file, "video")}
              detections={videoDetections}
            />
            <h3 style={{ marginTop: "8px" }}>
              Video Upload (Semi Real-Time)
            </h3>
          </>

          
          {allDetections.map((d, i) => {

            if (!d || typeof d !== "object") return null;

            const label = d.label || "Unknown";
            const confidence = d.confidence
              ? Math.round(d.confidence * 100)
              : 0;

            const threat = getThreatLevel(label);

            return (
              <div key={i} style={{ marginBottom: "10px" }}>
                <ConfidenceBar label={label} confidence={confidence} />

                {threat.level !== "NONE" && (
                  <p style={{ color: threat.color, fontWeight: "600" }}>
                    Threat Level: {threat.level}
                  </p>
                )}
              </div>
            );
          })}

        </div>

      </div>

    </div>

  );

};

export default Detect;