const SuspiciousPopup = ({ message, onClose }) => {
  return (
    <div className="suspicious-backdrop">
      <div className="suspicious-modal">
        <h2>🚨 ALERT</h2>
        <p>{message}</p>
        <button className="primary-btn" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
};

export default SuspiciousPopup;
