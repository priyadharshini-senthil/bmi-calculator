import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px",
      backgroundColor: "#2c4da7",
      color: "white"
    }}>
      <h2>Tourist Guide App</h2>

      <div>
        <Link to="/" style={{ marginRight: "20px", textDecoration: "none", color: "white" }}>
          Home
        </Link>
        <Link to="/destinations" style={{ marginRight: "20px", textDecoration: "none", color: "white" }}>
          Destinations
        </Link>
        <Link to="/profile" style={{ textDecoration: "none", color: "white" }}>
          Profile
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
