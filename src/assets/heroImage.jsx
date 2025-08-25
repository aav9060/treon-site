import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faStar } from '@fortawesome/free-solid-svg-icons';
import {faGoogle} from '@fortawesome/free-brands-svg-icons';
import './styles/heroImage.css';

const HeroSection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleButtonHover = (e) => {
    e.target.classList.add('hovered');
  };

  const handleButtonLeave = (e) => {
    e.target.classList.remove('hovered');
  };

  return (
    <>
      <section className={`hero ${isMobile ? 'mobile' : ''}`}>
        <div id="hero-content"className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text">Dentistry</span><br /> at its finest
            </h1>
            <a target="_blank"href="https://www.google.com/maps/place/Dental+Collaborative+Roslindale+%7C+Dr.+Treon/@42.2795784,-71.1378333,17z/data=!3m1!4b1!4m6!3m5!1s0x89e37eda86855b19:0x3abd30b8b6d792e5!8m2!3d42.2795784!4d-71.1352584!16s%2Fg%2F1tglnxp9?entry=ttu&g_ep=EgoyMDI1MDgxMC4wIKXMDSoASAFQAw%3D%3D"><h2><FontAwesomeIcon icon={faGoogle} /> <FontAwesomeIcon className="star" icon={faStar} /><FontAwesomeIcon className="star" icon={faStar} /><FontAwesomeIcon className="star" icon={faStar} /><FontAwesomeIcon className="star" icon={faStar} /><FontAwesomeIcon className="star" icon={faStar} /> </h2></a>
            <a target="_blank"href="https://www.google.com/maps/place/Dental+Collaborative+Roslindale+%7C+Dr.+Treon/@42.2795784,-71.1378333,17z/data=!3m1!4b1!4m6!3m5!1s0x89e37eda86855b19:0x3abd30b8b6d792e5!8m2!3d42.2795784!4d-71.1352584!16s%2Fg%2F1tglnxp9?entry=ttu&g_ep=EgoyMDI1MDgxMC4wIKXMDSoASAFQAw%3D%3D"><h2 className="hero-subtitle">4.8 rating from 85 reviews</h2></a>
            <br />
            <button
              className="hero-button"
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              <FontAwesomeIcon icon={faCalendar} /> Schedule an Appointment 
            </button>
          </div>
        </div>
        <div class="scroll-indicator">
            <div class="scroll-arrow"></div>
        </div>
      </section>

      <section className={`mission ${isMobile ? 'mobile' : ''}`}>
        <div id="mission-container" className="mission-container">
          <h2 className="mission-title1">Welcome to </h2> <h2 className="mission-title2">Dental Collaborative</h2>
          </div>
          <div className="mission-text-container">
            <p className="mission-text">
              Welcome to Dental Collaborative, where we focus on treating the whole person 
              by connecting oral health to overall wellness. From the moment you arrive, 
              our caring team provides a relaxed, stress-free experience for the entire family. We offer a 
              full range of general and cosmetic dental services — including whitening, crowns, implants, and 
              preventive care — using the latest technology to deliver exceptional results. 
              At Dental Collaborative, we’re your neighbors, dedicated to helping you achieve a healthy, 
              confident smile.
            </p>
          </div>
      </section>
    </>
  );
};

export default HeroSection;
