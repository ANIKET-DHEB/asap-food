
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiInstagram,
  FiFacebook,
} from "react-icons/fi";

import logo from "../assets/logo.jpeg";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">

      <div className="footer-main">

        {/* BRAND INFORMATION */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            <img src={logo} alt="ASAP Food Delights" />

            <div>
              <strong>ASAP FOOD</strong>
              <span>DELIGHTS</span>
            </div>
          </Link>

          <p className="footer-description">
            Bringing delicious homemade meals closer to you.
            Enjoy fresh, flavourful everyday food delivered
            straight to your doorstep.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <FiInstagram />
            </a>

            <a href="#" aria-label="Facebook">
              <FiFacebook />
            </a>
          </div>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/login">My Account</Link></li>
          </ul>

        </div>

        {/* OUR MEALS */}
        <div className="footer-column">

          <h3>Explore Meals</h3>

          <ul>
            <li><Link to="/#weekly-menu">Weekly Menu</Link></li>
            <li><a href="/#weekly-menu">Lunch Meals</a></li>
            <a href="/#weekly-menu">Dinner Meals</a>
            <li><Link to="/contact">Delivery Enquiry</Link></li>
          </ul>

        </div>

        {/* CONTACT INFORMATION */}
        <div className="footer-column footer-contact">

          <h3>Get In Touch</h3>

          <div className="footer-contact-item">
            <span><FiPhone /></span>
            <p>Contact us for meal and delivery enquiries.</p>
          </div>

          <div className="footer-contact-item">
            <span><FiMail /></span>
            <p>Reach out to us through our Contact page.</p>
          </div>

          <div className="footer-contact-item">
            <span><FiMapPin /></span>
            <p>Home delivery service.</p>
          </div>

          <div className="footer-contact-item">
            <span><FiClock /></span>
            <p>Lunch and dinner meal options.</p>
          </div>

          <Link to="/contact" className="footer-contact-link">
            Contact Us <FiArrowRight />
          </Link>

        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} ASAP Food Delights.
          All Rights Reserved.
        </p>

        <p className="footer-bottom-text">
          Made with <span>♥</span> for food lovers.
        </p>

      </div>

    </footer>
  );
};

export default Footer;
