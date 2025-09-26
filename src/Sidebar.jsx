import React from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar d-flex flex-column p-3 bg-dark text-white vh-100">
      <h3 className="text-center mb-4">E-Shop</h3>
      <Nav defaultActiveKey="/dashboard" className="flex-column">
        <Nav.Link as={Link} to="/dashboard" className="text-white">
          📊 Dashboard
        </Nav.Link>
        <Nav.Link as={Link} to="/prodlis" className="text-white">
          📦 Product List
        </Nav.Link>
        <Nav.Link as={Link} to="/addprod" className="text-white">
          ➕ Add Product
        </Nav.Link>
        <Nav.Link as={Link} to="/users" className="text-white">
          👥 User List
        </Nav.Link>
        <Nav.Link as={Link} to="/add-user" className="text-white">
          📝 Add User
        </Nav.Link>
        <Nav.Link as={Link} to="/settings" className="text-white">
          ⚙️ Settings
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
