// navbar.jsx
import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faLocationDot, faCalendar } from "@fortawesome/free-solid-svg-icons";
import "./styles/Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);

  // These two handle desktop fade-out (keep element mounted until animation completes)
  const [showDesktopContact, setShowDesktopContact] = useState(false);
  const [isHiding, setIsHiding] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setIsShrunk(offset > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Drive the desktop contact block's visibility + fade animations
  useEffect(() => {
    if (isShrunk) {
      // When shrinking: show and fade in
      setShowDesktopContact(true);
      setIsHiding(false);
    } else {
      // When expanding: play fade-out, then unmount after animation (0.4s)
      if (showDesktopContact) {
        setIsHiding(true);
        const t = setTimeout(() => {
          setShowDesktopContact(false);
          setIsHiding(false);
        }, 400); // match CSS fadeOutRight 0.4s
        return () => clearTimeout(t);
      }
    }
  }, [isShrunk, showDesktopContact]);

  return (
    <>
      <nav className={`navbar ${isShrunk ? "navbar-shrink" : ""}`} id="navbar">
        <div className="navbar-container">
          <div className="navbar-logo" id="navbar-logo">
            <a id="navbar-logo-link" href="#">Dental 🦷 Collaborative</a>
          </div>

          <div className="navbar-right">

            {/* Mobile toggle */}
            <button
              className="navbar-toggle"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              ☰
            </button>

            {/* Main links + mobile-only phone/book at the end */}
            <ul className={`navbar-links ${isOpen ? "active" : ""}`}>
              <li><a href="#mission-container">About</a></li>
              <li><a href="#staff-header">Staff</a></li>
              <li><a href="#services-header">Services</a></li>
              <li><a href="#contact">Contact</a></li>

              {/* These two are shown ONLY in the mobile dropdown */}
              <li className="mobile-only">
                <a href="tel:+17813236020" className="navbar-phone-link">
                  <FontAwesomeIcon icon={faPhone} /> +1 (781) 323-6020
                </a>
              </li>
              <li className="mobile-only">
                <button className="hero-button-nav navbar-book-btn">
                  Book Now <FontAwesomeIcon icon={faCalendar} />
                </button>
              </li>
            </ul>

            {/* Desktop animated contact block (MOVED OUTSIDE of navbar-links) */}
            {showDesktopContact && (
              <div
                className={`navbar-contact ${isShrunk ? "visible" : ""} ${
                  isHiding ? "hiding" : ""
                }`}
              >
                <a href="tel:+17813236020" className="navbar-phone-link">
                  <FontAwesomeIcon icon={faPhone} /> +1 (781) 323-6020
                </a>
                <button className="hero-button-nav navbar-book-btn">
                  Book Now <FontAwesomeIcon icon={faCalendar} />
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Contact info bar - visible when not shrunk */}
      <div className={`contact-bar ${isShrunk ? "hidden" : ""}`}>
        <div className="contact-info">
          <div className="contact-left">
            <div className="phone-number">
              <a href="tel:+17813236020">
                <FontAwesomeIcon icon={faPhone} /> +1 (781) 323-6020
              </a>
            </div>
            <div className="address">
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.google.com/maps/place/Dental+Collaborative+Roslindale+%7C+Dr.+Treon/@42.2795784,-71.1378387,17z"
              >
                <FontAwesomeIcon icon={faLocationDot} /> 4452 Washington Street, Rosindale, MA 02131
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;