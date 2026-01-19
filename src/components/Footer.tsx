import React from "react";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">© 2026 BoomScout</div>
      <div className="footer-links">
        <a href="#">Contact Us</a>
        <a href="#">Terms & Conditions</a>
        <a href="#">Privacy Policy</a>
      </div>
      <SocialIcons />
    </footer>
  );
}
