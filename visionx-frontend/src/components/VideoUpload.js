import { useRef, useState, useEffect } from "react";

const VideoUpload = ({ onDetect, detections = [] }) => {

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFile(e.target.files[0]);
  };

  const captureFrame = () => {

    if (!file || !videoRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (video.videoWidth === 0 || video.videoHeight === 0) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) return;

      const frameFile = new File([blob], "frame.jpg", {
        type: "image/jpeg",
      });

      onDetect(frameFile);

    }, "image/jpeg");

  };

  // const handlePlay = () => {
  //   intervalRef.current = setInterval(captureFrame, 2000);
  // };

  // const handlePause = () => {
  //   if (intervalRef.current) {
  //     clearInterval(intervalRef.current);
  //     intervalRef.current = null;
  //   }
  // };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // 🔥 Suspicious logic
  const isSuspicious = (label) => {
    const name = label.toLowerCase();
    return (
      name.includes("gun") ||
      name.includes("pistol") ||
      name.includes("knife") ||
      name.includes("grenade") ||
      name.includes("weapon") ||
      name.includes("bomb")
    );
  };

  return (

    <div className="upload-wrapper" style={{ marginBottom: "15px" }}>

      {/* <h4>Video Upload (Semi Real-Time)</h4> */}

      <label className="file-label">
        Choose Video
        <input
          type="file"
          accept="video/*"
          hidden
          onChange={handleChange}
        />
      </label>

      {file && (

        <div
          style={{
            position: "relative",
            display: "inline-block",
            marginTop: "10px"
          }}
        >

          <video
            ref={videoRef}
            src={URL.createObjectURL(file)}
            controls
            // onPlay={handlePlay}
            // onPause={handlePause}
            // onEnded={handlePause}
            style={{
              maxWidth: "320px",
              borderRadius: "12px",
              display: "block"
            }}
          />

          <canvas ref={canvasRef} style={{ display: "none" }} />

          {detections.map((d, i) => {

            if (!d || !d.bbox || !videoRef.current) return null;

            const [x1, y1, x2, y2] = d.bbox;

            const video = videoRef.current;

            const scaleX = video.clientWidth / video.videoWidth;
            const scaleY = video.clientHeight / video.videoHeight;

            const color = isSuspicious(d.label) ? "red" : "lime";

            return (

              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x1 * scaleX,
                  top: y1 * scaleY,
                  width: (x2 - x1) * scaleX,
                  height: (y2 - y1) * scaleY,
                  border: `2px solid ${color}`,
                  boxSizing: "border-box"
                }}
              >

                <span
                  style={{
                    position: "absolute",
                    top: "-22px",
                    left: "0",
                    background: color,
                    color: color === "red" ? "white" : "black",
                    fontSize: "12px",
                    padding: "2px 6px"
                  }}
                >
                  {d.label} ({Math.round(d.confidence * 100)}%)
                </span>

              </div>

            );

          })}

          <button
            className="outline-btn"
            style={{ marginTop: "10px" }}
            onClick={captureFrame}
          >
            Detect on Current Frame
          </button>

        </div>

      )}

    </div>

  );

};

export default VideoUpload;