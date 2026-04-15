import { useRef, useEffect, useState } from "react";

const DetectionDisplay = ({ image, detections }) => {

  const imgRef = useRef(null);

  const [imgInfo, setImgInfo] = useState({
    naturalWidth: 1,
    naturalHeight: 1,
    width: 1,
    height: 1
  });

  const updateSize = () => {

    const img = imgRef.current;
    if (!img) return;

    setImgInfo({
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      width: img.clientWidth,
      height: img.clientHeight
    });

  };

  useEffect(() => {

    window.addEventListener("resize", updateSize);

    return () => {
      window.removeEventListener("resize", updateSize);
    };

  }, []);

  const scaleX = imgInfo.width / imgInfo.naturalWidth;
  const scaleY = imgInfo.height / imgInfo.naturalHeight;

  
  const isSuspicious = (label) => {
  const name = label.toLowerCase();

  return (
    name.includes("gun") ||
    name.includes("pistol") ||
    name.includes("rifle") ||   
    name.includes("knife") ||
    name.includes("grenade") ||
    name.includes("weapon") ||
    name.includes("bomb")
  );
};

  return (

    <div
      style={{
        position: "relative",
        width: "60%",
        margin: "auto"
      }}
    >

      <img
        ref={imgRef}
        src={image}
        alt="uploaded"
        onLoad={updateSize}
        style={{
          width: "100%",
          display: "block",
          borderRadius: "8px"
        }}
      />

      {detections.map((det, i) => {

        if (!det || !det.bbox) return null;

        const [x1, y1, x2, y2] = det.bbox;

        const color = isSuspicious(det.label) ? "red" : "lime";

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
              {det.label} ({Math.round(det.confidence * 100)}%)
            </span>

          </div>

        );

      })}

    </div>

  );

};

export default DetectionDisplay;