import { useState } from "react";

const InputTabs = () => {
  const [active, setActive] = useState("image");

  const buttonStyle = (type) => ({
    marginRight: "10px",
    padding: "8px 12px",
    background: active === type ? "#2563eb" : "#e5e7eb",
    color: active === type ? "white" : "black",
    border: "none",
    cursor: "pointer",
  });

  return (
    <div style={{ marginBottom: "15px" }}>
      <button style={buttonStyle("image")} onClick={() => setActive("image")}>
        📤 Image
      </button>
      <button style={buttonStyle("video")} onClick={() => setActive("video")}>
        🎞️ Video
      </button>
      <button style={buttonStyle("webcam")} onClick={() => setActive("webcam")}>
        🎥 Live Camera
      </button>
    </div>
  );
};

export default InputTabs;
