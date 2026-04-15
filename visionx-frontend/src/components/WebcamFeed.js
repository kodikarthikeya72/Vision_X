import { useEffect, useState } from "react";

const WebcamFeed = () => {

  const [detections, setDetections] = useState([]);

  const streamURL = "http://127.0.0.1:5000/video_feed";

  useEffect(() => {

    const interval = setInterval(async () => {

      try {

        const res = await fetch("http://127.0.0.1:5000/detections");
        const data = await res.json();

        setDetections(data.detections || []);

      } catch(err){
        console.log(err);
      }

    },1000);

    return () => clearInterval(interval);

  },[]);

  return (

    <div className="webcam-wrapper">

      <div className="webcam-box">

        <img
          src={streamURL}
          alt="Live Detection"
          className="webcam-video"
        />

      </div>

    </div>

  );
};

export default WebcamFeed;