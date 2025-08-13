import React from "react";
import "./footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Foodie's Paradise | All Rights Reserved</p>
      {/* <p>Crafted with ❤️ in Karachi, Pakistan</p> */}
    </footer>
  );
};

export default Footer;
