
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiPhone, FiArrowRight, FiShoppingBag } from "react-icons/fi";
import "./Login.css";

const Login = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    alert(`Welcome ${name}! Form submitted successfully.`);
  };

  return (
    <section className="login-section">
      <div className="login-container">

        <div className="login-left">
          <span className="login-tag">WELCOME TO ASAP FOOD</span>

          <h1>
            Delicious Meals,
            <span> Delivered to You.</span>
          </h1>

          <p>
            Enjoy fresh, homemade-style meals delivered straight
            to your doorstep. Sign in to get started!
          </p>

          <div className="login-benefit">
            <FiShoppingBag />
            <span>Fresh meals for every day</span>
          </div>
        </div>

        <div className="login-card">
          <div className="login-icon">
            <FiUser />
          </div>

          <h2>Welcome Back!</h2>
          <p className="login-subtitle">
            Enter your details to continue
          </p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <div className="login-input">
              <FiUser />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <label>Mobile Number</label>
            <div className="login-input">
              <FiPhone />
              <span className="country-code">+91</span>
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                maxLength={10}
                required
              />
            </div>

            <button type="submit" className="login-submit-btn">
              Continue <FiArrowRight />
            </button>

          </form>

          <p className="login-footer-text">
            By continuing, you agree to our Terms & Privacy Policy.
          </p>

          <Link to="/" className="login-home-link">
            Back to Home
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Login;
