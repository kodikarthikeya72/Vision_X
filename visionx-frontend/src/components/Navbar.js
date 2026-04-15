import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <div className="navbar">
      <h1 style={{ fontSize: "22px" }}>
        VisionX — Suspicious Object Detection
      </h1>
      <ThemeToggle />
    </div>
  );
};

export default Navbar;
