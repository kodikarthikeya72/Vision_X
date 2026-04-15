import { useNavigate } from "react-router-dom";
import "../styles/hero.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1 className="hero-title">
          VisionX — <span className="gradient-text">Seeing smarter, detecting safer.</span>
        </h1>

        <p className="hero-subtitle">
          An intelligent real-time object detection platform built for public safety.
        </p>

        <button className="hero-btn" onClick={() => navigate("/detect")}>
          Start Detection
        </button>
      </div>
    </div>
  );
};

export default Home;
