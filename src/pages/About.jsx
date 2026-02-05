import React, { useState, useRef, useEffect } from "react";
import "./About.css";

import Bicycle from "../assets/Bicycle.jpg";
import Drone from "../assets/Drone.jpg";
import H11 from "../assets/H11.png";
import H12 from "../assets/H12.jpg";
import SAE from "../assets/SAE.jpg";

const baseImages = [
  { src: Bicycle, caption: "Innovative Bicycle Project" },
  { src: Drone, caption: "Team Avium – Drone Design" },
  { src: H11, caption: "H11 Vehicle at Event" },
  { src: H12, caption: "H12 Team On Track" },
  { src: SAE, caption: "SAE Club Activities" },
];

const About = () => {
  const visibleCount = 4;

  // duplicate for infinite loop
  const images = [...baseImages, ...baseImages, ...baseImages];

  const trackRef = useRef(null);

  // start in middle
  const [index, setIndex] = useState(baseImages.length);

  // autoplay
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 4000); // change speed here (ms)
    return () => clearInterval(id);
  }, []);

  const handleNext = () => setIndex((prev) => prev + 1);
  const handlePrev = () => setIndex((prev) => prev - 1);

  // infinite reset
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const total = images.length;

    // right end
    if (index >= total - visibleCount) {
      setTimeout(() => {
        track.style.transition = "none";
        setIndex(baseImages.length);
      }, 500);
      setTimeout(() => {
        track.style.transition = "transform 0.5s ease";
      }, 600);
    }

    // left end
    if (index <= 0) {
      setTimeout(() => {
        track.style.transition = "none";
        setIndex(baseImages.length);
      }, 500);
      setTimeout(() => {
        track.style.transition = "transform 0.5s ease";
      }, 600);
    }
  }, [index, images.length, baseImages.length, visibleCount]);

  return (
    <section className="sae-page">
      {/* HERO SECTION */}
      <div className="sae-hero">
        <div className="sae-hero-bg" />
        <div className="sae-hero-overlay" />
        <div className="sae-hero-content">
          <h2 className="sae-hero-title">ABOUT SAE MITS</h2>
          <p className="sae-hero-text">
            We are the SAE Collegiate Club at Muthoot Institute of Technology
            and Science – a student-driven community focused on hands-on
            engineering, tech events, competitions, and industry collaboration.
          </p>
        </div>
      </div>

      {/* MAIN SECTION */}
      <div className="sae-main">
        <h3 className="sae-section-heading">WHAT DO WE DO</h3>

        <div className="carousel-wrapper">
          <button className="carousel-arrow left" onClick={handlePrev}>
            &#8249;
          </button>

          <div className="carousel-container">
            <div
              ref={trackRef}
              className="carousel-track"
              style={{
                transform: `translateX(-${index * (100 / visibleCount)}%)`,
              }}
            >
              {images.map((item, i) => (
                <div className="carousel-card" key={i}>
                  <img src={item.src} alt={item.caption} />
                  <div className="carousel-caption">{item.caption}</div>
                </div>
              ))}
            </div>
          </div>

          <button className="carousel-arrow right" onClick={handleNext}>
            &#8250;
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;
