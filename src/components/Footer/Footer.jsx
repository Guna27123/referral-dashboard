import "./Footer.css";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-links">

        <div>
          <h4>COMPANY</h4>

          <a href="/">About</a>
          <a href="/">Premium</a>
          <a href="/">Blog</a>
          <a href="/">Referral Program</a>
        </div>

        <div>
          <h4>HELP AND SUPPORT</h4>

          <a href="/">Contact Us</a>
          <a href="/">Knowledge Center</a>
          <a href="/">Premium Support</a>
        </div>

        <div>
          <h4>LEARNING</h4>

          <a href="/">Learn Hub</a>
          <a href="/">Tutorials</a>
          <a href="/">Communities</a>
        </div>

        <div>
          <h4>RESOURCES</h4>

          <a href="/">Third-Party Tools</a>
          <a href="/">Illustrations</a>
          <a href="/">Stock Photos</a>
        </div>

        <div>
          <h4>LEGAL</h4>

          <a href="/">Privacy Policy</a>
          <a href="/">Terms & Conditions</a>
          <a href="/">EULA</a>
        </div>

      </div>

      <div className="footer-bottom">

        <div className="footer-logo">
          <span className="logo-icon">C</span>
          <span>Go Business</span>
        </div>

        <p>
          © 2024 Go Business, Inc. All rights reserved.
        </p>

        <div className="footer-social">

          <a href="/">
            <FaLinkedinIn />
          </a>

          <a href="/">
            <FaFacebookF />
          </a>

          <a href="/">
            <FaInstagram />
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;