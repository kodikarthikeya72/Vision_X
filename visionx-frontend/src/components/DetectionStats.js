const DetectionStats = ({ detections }) => {

  const isSuspicious = (label) => {

    const name = label.toLowerCase();

    return (
      name.includes("gun") ||
      name.includes("pistol") ||
      name.includes("rifle") ||
      name.includes("knife") ||
      name.includes("grenade") ||
      name.includes("bomb") ||
      name.includes("weapon")
    );
  };

  const totalObjects = detections.length;

  const suspiciousObjects = detections.filter(det =>
    isSuspicious(det.label)
  ).length;

  return (

    <div>

      <h4>Detection Stats</h4>

      <p>Total Objects: {totalObjects}</p>

      <p style={{ color: 'red' }}>Suspicious Objects: {suspiciousObjects}</p>

    </div>

  );

};

export default DetectionStats;