const ModelSelector = ({ selectedModel, setSelectedModel }) => {

  return (

    <div style={{ marginBottom: "15px" }}>

      <h4>Select Detection Model</h4>

      <select
        className="modern-select"
        value={selectedModel}
        onChange={(e) => setSelectedModel(e.target.value)}
      >

        <option value="nano">YOLOv8 Nano (Fast)</option>
        <option value="small">YOLOv8 Small (Balanced)</option>
        <option value="medium">YOLOv8 Medium (High Accuracy)</option>

      </select>

    </div>

  );
};

export default ModelSelector;