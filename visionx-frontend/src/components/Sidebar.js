import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { 
  AiFillHome, 
  AiOutlineScan, 
  AiOutlineInfoCircle, 
  AiOutlineContacts,
  AiOutlineMenu, 
  AiOutlineClose
} from "react-icons/ai";
import "../styles/light.css";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

 
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 900) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); 

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && <h2 className="sidebar-title">VisionX</h2>}
        <button 
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <AiOutlineMenu size={20} /> : <AiOutlineClose size={20} />}
        </button>
      </div>

      <ul>
  <li>
    <NavLink to="/" className={({ isActive }) => isActive ? "active-link glow-active" : ""}>
      <AiFillHome size={20} />
      <span>Home</span>
    </NavLink>
  </li>

  <li>
    <NavLink to="/detect" className={({ isActive }) => isActive ? "active-link glow-active" : ""}>
      <AiOutlineScan size={20} />
      <span>Detect</span>
    </NavLink>
  </li>
</ul>

    </div>
  );
};

export default Sidebar;
