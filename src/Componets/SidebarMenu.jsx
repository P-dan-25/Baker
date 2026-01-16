import { Link } from "react-router-dom";

function SidebarMenu({ isOpen, toggleSidebar }) {
  return (
    <>
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <h2>BAKER</h2>
        <ul>
          <li><Link to="/" onClick={toggleSidebar}>Home</Link></li>
          <li><Link to="/about" onClick={toggleSidebar}>About</Link></li>
          <li><Link to="/service" onClick={toggleSidebar}>Services</Link></li>
          <li><Link to="/contact" onClick={toggleSidebar}>Contact</Link></li>
          <li><Link to="/cart" onClick={toggleSidebar}>Cart</Link></li>
        </ul>
      </div>

      {/* Dim background overlay */}
      <div
        className={`overlay ${isOpen ? "show" : ""}`}
        onClick={toggleSidebar}
      ></div>
    </>
  );
}

export default SidebarMenu;
