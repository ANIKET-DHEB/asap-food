
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiMessageCircle,
  FiArrowRight,
} from "react-icons/fi";

import { Link } from "react-router-dom";
import "./Contact.css";

const Contact = () => {
  const contactDetails = [
    {
      icon: <FiPhone />,
      title: "Call Us",
      description: "Have questions about our meals?",
      value: "Contact number to be added",
    },
    {
      icon: <FiMail />,
      title: "Email Us",
      description: "Send us your questions or enquiries.",
      value: "Email address to be added",
    },
    {
      icon: <FiMapPin />,
      title: "Delivery Location",
      description: "Meals delivered directly to your doorstep.",
      value: "Delivery areas to be confirmed",
    },
    {
      icon: <FiClock />,
      title: "Meal Timings",
      description: "Explore our lunch and dinner menus.",
      value: "Timings to be confirmed",
    },
  ];

  return (
    <main className="contact-page">

      {/* CONTACT HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">
          <span className="contact-hero-tag">
            GET IN TOUCH
          </span>

          <h1>
            We'd Love to
            <span> Hear From You.</span>
          </h1>

          <p>
            Have questions about our food or delivery service?
            Get in touch with ASAP Food Delights.
          </p>

          <Link to="/" className="contact-home-btn">
            Back to Home <FiArrowRight />
          </Link>
        </div>
      </section>


      {/* CONTACT INFORMATION SECTION */}
      <section className="contact-info-section">

        <div className="contact-heading">
          <span className="contact-tag">
            CONTACT US
          </span>

          <h2>
            Let's Start a <span>Conversation</span>
          </h2>

          <p>
            We're here to help with your meal and delivery enquiries.
            Feel free to connect with us.
          </p>
        </div>

        <div className="contact-info-grid">
          {contactDetails.map((item, index) => (
            <div className="contact-info-card" key={index}>

              <div className="contact-info-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <strong>{item.value}</strong>

            </div>
          ))}
        </div>

      </section>


      {/* WHATSAPP CONTACT SECTION */}
      <section className="contact-whatsapp-section">

        <div className="contact-whatsapp-content">

          <div className="contact-whatsapp-icon">
            <FiMessageCircle />
          </div>

          <span className="contact-tag">
            QUICK SUPPORT
          </span>

          <h2>
            Let's Talk About
            <span> Good Food!</span>
          </h2>

          <p>
            Want to know about our daily menu, lunch, dinner
            or delivery service? Connect with ASAP Food Delights
            directly on WhatsApp.
          </p>

          <a
            href="https://wa.me/YOUR_WHATSAPP_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-whatsapp-btn"
          >
            Chat With Us on WhatsApp
            <FiArrowRight />
          </a>

        </div>

      </section>


      {/* BOTTOM BRAND MESSAGE */}
      <section className="contact-bottom-section">

        <h2>
          ASAP Food Delights
        </h2>

        <p>
          Good Food. Happy Moments. Delivered to Your Doorstep.
        </p>

        <Link to="/" className="contact-bottom-btn">
          Explore Our Menu <FiArrowRight />
        </Link>

      </section>

    </main>
  );
};

export default Contact;
