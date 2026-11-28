import React from "react";
import "./Hero.css";
import Shelves from "../Shelves/Shelves";
import About from "../About/About";
import Footer from "../Footer/Footer";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div>
      <div className="hero">
        <nav>
          <h2>
            Maker<span>Shelf</span>
          </h2>

          <ul>
            <li>
              <a href="#shelf">Shelves</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#footer">How It Works</a>
            </li>
          </ul>
        </nav>

        <div className="hero-content">
          <h2>
            Build. Create. <span className="underline">Explore.</span>
          </h2>

          <p>
            Pick what you want to make. Every good doc, tool and image for it is
            on <mark className="highlight">one page</mark>, so you can stop
            searching and start building.
          </p>

          <div className="hero-btns">
            <button className="shelves-btn">
              <a href="#shelf">Explore Shelves</a>
            </button>
            <button className="work-btn">
              <a href="#about">See How It Works</a>
            </button>
          </div>
        </div>

        <div className="bookshelf-container">
          <div className="books">
            <div className="book orange b1"></div>
            <div className="book green b2"></div>
            <div className="book cream b3"></div>
            <div className="book blue tilted b4"></div>
            <div className="book orange b5"></div>
            <div className="book green b6"></div>
            <div className="book blue b7"></div>
          </div>
          <div className="shelf"></div>
        </div>
      </div>
      <About />
      <Shelves />
      <Footer />
    </div>
  );
};

export default Hero;
