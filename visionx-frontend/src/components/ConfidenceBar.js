const ConfidenceBar = ({ label, confidence }) => {
  return (
    <div className="confidence-container">
      <div className="confidence-label">
        {label} — {confidence}%
      </div>
      <div className="confidence-track">
        <div
          className="confidence-fill"
          style={{ width: `${confidence}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ConfidenceBar;
