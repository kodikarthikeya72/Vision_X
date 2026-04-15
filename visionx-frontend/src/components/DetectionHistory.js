const DetectionHistory = ({ detections }) => {

  if (!Array.isArray(detections)) {
    return (
      <div className="history-panel">
        <h4>Detection History</h4>
        <p>No recent detections</p>
      </div>
    );
  }

  return (
    <div className="history-panel">

      <h4>Detection History</h4>

      {detections.length === 0 && (
        <p>No recent detections</p>
      )}

      {detections.map((d, i) => {

        if (!d || typeof d !== "object") return null;

        const label = d.label || "Unknown";
        const confidence = d.confidence
          ? Math.round(d.confidence * 100)
          : 0;

        return (
          <p key={i}>
            {label} ({confidence}%)
          </p>
        );
      })}

    </div>
  );
};

export default DetectionHistory;