import { useEffect } from "react";

const AlertBanner = ({ message }) => {
  useEffect(() => {
    const audio = new Audio(
      "https://www.soundjay.com/button/beep-07.wav"
    );
    audio.play().catch(() => {});
  }, [message]);

  return (
    <div className="alert-banner">
      {message}
    </div>
  );
};

export default AlertBanner;
