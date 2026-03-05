import React from "react";
import { FaGithub, FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
const Footer = ({ name, year, socialLinks }) => {
  return (
    <footer className="footer">
      <h2>{name}</h2>
      <div className="social-icons">
        <a href={socialLinks.github} target="https://github.com" rel="noopener noreferrer">
          <FaGithub />
        </a>
        <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>
        <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer">
          <FaFacebook />
        </a>
        <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp />
        </a>
      </div>
      <p>© {year} {name}. All Rights Reserved.</p>
    </footer>
  );
};
export default Footer;
