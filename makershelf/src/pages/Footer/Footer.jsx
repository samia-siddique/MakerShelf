import React, { useState } from "react";
import "./Footer.css";

const Footer = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="footer"  id="footer">
      <div className="notify-footer">
        <h3>Be the first to know when a new shelf opens.</h3>
        <div>
          <form className="notify-input" onSubmit={handleSubmit}>
            <input type="email" placeholder="you@example.com" required />
            <button type="submit">Notify Me</button>
          </form>

          {submitted && (
            <p>Thank you. We will write when the next shelf opens.</p>
          )}
        </div>
      </div>

      <div className="footer-content">
        <div className="footer-left">
          <h2>
            Maker<span>Shelf</span>
          </h2>
          <p>
            Made so that starting to build something never means opening ten
            tabs.
          </p>
        </div>

        <div className="footer-middle">
          <h4>EXPLORE</h4>
          <ul>
            <li><a href="#footer">How It Works</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#shelf">Shelves</a></li>
          </ul>
        </div>

        <div className="footer-right">
          <h4>SHELVES</h4>
          <ul>
            <li><a href="#shelf">Web Development</a></li>
            <li><a href="#shelf">Connect Linux</a></li>
            <li><a href="#shelf">Build Linux</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-end">
        <p>
          Made with ♡ by <a> Samia </a>
        </p>

        <p>
          Every resource belongs to its creator. Maker Shelf links to it and
          credits them.
        </p>
      </div>
    </div>
  );
};

export default Footer;
