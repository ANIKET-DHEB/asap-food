
import {
  FiCheckCircle,
  FiHeart,
  FiTruck,
  FiCoffee,
  FiArrowRight,
  FiAward,
  FiClock,
} from "react-icons/fi";

import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  const features = [
    {
      icon: <FiHeart />,
      title: "Homemade Taste",
      description:
        "Enjoy delicious meals with a homely touch and comforting flavours.",
    },
    {
      icon: <FiCheckCircle />,
      title: "Freshly Prepared",
      description:
        "Discover a variety of meals prepared for your everyday dining.",
    },
    {
      icon: <FiCoffee />,
      title: "Lunch & Dinner",
      description:
        "Explore separate lunch and dinner menus throughout the week.",
    },
    {
      icon: <FiTruck />,
      title: "Home Delivery",
      description:
        "Enjoy the convenience of getting your meals delivered to your doorstep.",
    },
  ];

  return (
    <main className="about-page">

      {/* About Hero */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          <span className="about-hero-tag">
            ABOUT ASAP FOOD DELIGHTS
          </span>

          <h1>
            Good Food.
            <br />
            <span>Happy Moments.</span>
          </h1>

          <p>
            Bringing delicious, home-style meals closer to you.
            Discover the joy of everyday food with ASAP Food Delights.
          </p>

          <Link to="/" className="about-home-btn">
            Back to Home <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* About Main Section */}
      <section className="about-section">
        <div className="about-container">

          <div className="about-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
              alt="Fresh Indian food meal"
              className="about-image"
            />

            <div className="about-image-label">
              <span>ASAP FOOD DELIGHTS</span>
              <strong>Made for Your Everyday Meals</strong>
            </div>
          </div>

          <div className="about-content">
            <span className="about-tag">
              WHO WE ARE
            </span>

            <h2>
              Bringing the Joy of
              <span> Homemade Food </span>
              to Your Doorstep.
            </h2>

            <p className="about-description">
              At ASAP Food Delights, we believe every meal should
              bring comfort and happiness. Our goal is to make
              everyday dining convenient with delicious home-style
              food delivered right to your doorstep.
            </p>

            <p className="about-description">
              Whether you are looking for lunch or dinner, explore
              our weekly menu and discover a variety of meal options
              for your everyday routine.
            </p>

            <div className="about-features">
              {features.map((feature, index) => (
                <div className="about-feature" key={index}>
                  <div className="about-feature-icon">
                    {feature.icon}
                  </div>

                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/" className="about-button">
              Explore Our Menu
              <FiArrowRight />
            </Link>
          </div>

        </div>
      </section>

      {/* Brand Message */}
      <section className="about-message">
        <div className="about-message-content">
          <span className="about-tag">OUR PROMISE</span>

          <h2>
            Every Meal Deserves
            <span> a Little Happiness.</span>
          </h2>

          <p>
            Your everyday food experience matters to us.
            Explore the ASAP Food weekly menu and find your
            next favourite meal.
          </p>

          <Link to="/" className="about-message-btn">
            View Weekly Menu <FiArrowRight />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default About;
