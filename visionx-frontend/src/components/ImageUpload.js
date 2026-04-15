import { useState } from "react";
import DetectionDisplay from "./DetectionDisplay";

const ImageUpload = ({ onDetect, detections }) => {

  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);

  const handleChange = (e) => {

    const f = e.target.files[0];

    if (!f) return;

    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleDetect = () => {

    if (!file) {
      alert("Please choose an image first");
      return;
    }

    onDetect(file);
  };

  return (

    <div className="upload-wrapper">

      {/* <h4>Image Upload</h4> */}

      <label className="file-label">
        Choose Image
        <input type="file" hidden accept="image/*" onChange={handleChange}/>
      </label>

      {preview && (

        <>
          <DetectionDisplay
            image={preview}
            detections={detections}
          />

          <button
            className="primary-btn"
            onClick={handleDetect}
          >
            Detect in Image
          </button>
        </>

      )}

    </div>
  );
};

export default ImageUpload;