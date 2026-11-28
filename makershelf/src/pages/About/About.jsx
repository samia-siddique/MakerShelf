import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about"  id="about">
      <div className="about-right">
        <p>The Trouble With Learning Online.</p>
        <h3>You have ten tabs open, and none of them is the right one.</h3>
        <p>
          Everything you need to build something already exists on the internet.
          The hard part is finding the good pieces, and knowing which one to
          read first.
        </p>
      </div>

      <div className="about-left">
        <ul>
          <li>Best C tutorial</li>
          <li>Untitled.</li>
          <li>Part 3 of 11</li>
          <li>Bootloader guide (link is dead)</li>
          <li>Is this one still up to date?</li>
          <li className="one">One shelf.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
