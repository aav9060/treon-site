// IconSection.jsx
import React from "react";
import Slider from "react-slick";
import { FaApple, FaAndroid, FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const icons = [
  { icon: <FaApple size={50} />, title: "Apple" },
  { icon: <FaAndroid size={50} />, title: "Android" },
  { icon: <FaReact size={50} />, title: "React" },
  { icon: <FaNodeJs size={50} />, title: "Node.js" },
  { icon: <FaDatabase size={50} />, title: "Database" },
];

export default function IconSection() {
  const settings = {
  dots: true,
  infinite: true,          
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 1,    
  responsive: [
    {
      breakpoint: 900,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
        autoplay: true,
        autoplaySpeed: 3000,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
        autoplay: true,
        autoplaySpeed: 3000,
      },
    },
  ],
};

  return (
    <section style={{ padding: "2rem", textAlign: "center" }}>
      <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        Our Services
      </h2>
      <p style={{ maxWidth: "600px", margin: "0 auto 2rem" }}>
        We work with a variety of modern technologies to bring your ideas to life.
      </p>

      <div className="icon-container">
        <Slider {...settings}>
          {icons.map((item, index) => (
            <div key={index} style={{ padding: "1rem" }}>
              {item.icon}
              <h4 style={{ marginTop: "0.5rem" }}>{item.title}</h4>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}