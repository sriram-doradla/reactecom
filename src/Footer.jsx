import React from "react";
import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto">
      <Container>
        <p className="mb-0">
          © {new Date().getFullYear()} E-Shop. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
