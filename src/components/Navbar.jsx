import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <nav style={navStyle}>
      
      
      <div style={centerLinks}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/projects" style={linkStyle}>Projects</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </div>

      

    </nav>
  );
}

const navStyle = {
  background: "#111",
  padding: "15px",
  position: "relative",
};

const centerLinks = {
  display: "flex",
  justifyContent: "center",
  gap: "20px"
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold"
};

const btnStyle = {
  position: "absolute",
  right: "20px",
  top: "10px",
  background: "#444",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Navbar;