import React from "react";

const BoundingBoxOverlay = ({ imageRef, detections }) => {

  if (!imageRef?.current || !Array.isArray(detections)) return null;

  const rect = imageRef.current.getBoundingClientRect();

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: rect.width,
        height: rect.height,
        pointerEvents: "none"
      }}
    >

      {detections.map((d, i) => {

        if (!d || !d.bbox) return null;

        const [x1, y1, x2, y2] = d.bbox;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x1,
              top: y1,
              width: x2 - x1,
              height: y2 - y1,
              border: "2px solid lime",
              color: "lime",
              fontSize: "12px",
              fontWeight: "600"
            }}
          >
            {d.label} ({Math.round((d.confidence || 0) * 100)}%)
          </div>
        );

      })}

    </div>
  );
};

export default BoundingBoxOverlay;