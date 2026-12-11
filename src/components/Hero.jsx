
import { FiArrowRight, FiCalendar, FiStar } from "react-icons/fi";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-content">

        <div className="hero-tag">
          <FiStar />
          <span>WELCOME TO ASAP FOOD DELIGHTS</span>
        </div>

        <h1>
          Taste The Joy
          <br />
          <span>In Every Bite.</span>
        </h1>

        <p className="hero-description">
          From your favourite everyday meals to delightful flavours,
          discover freshly prepared food made to bring happiness
          to your table.
        </p>

        <div className="hero-buttons">

          <a href="#weekly-menu" className="hero-primary-btn">
            Explore Our Menu
            <FiArrowRight />
          </a>

          <a href="#weekly-menu" className="hero-secondary-btn">
            <FiCalendar />
            Discover Weekly Menu
          </a>

        </div>

        <div className="hero-features">
          <span>Freshly Prepared</span>
          <span className="feature-divider"></span>
          <span>Delicious Flavours</span>
          <span className="feature-divider"></span>
          <span>Made With Love</span>
        </div>

      </div>

      <div className="hero-decoration hero-decoration-one"></div>
      <div className="hero-decoration hero-decoration-two"></div>

    </section>
  );
};

export default Hero;
