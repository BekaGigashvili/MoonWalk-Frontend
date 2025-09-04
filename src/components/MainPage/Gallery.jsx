import React, { useState } from "react";
import "./Gallery.scss";

const Carousel = () => {
  // list of your images in /public/gallery
  const images = [
    "/gallery/1.jpg",
    "/gallery/2.jpg",
    "/gallery/3.jpg",
    "/gallery/4.jpg",
    "/gallery/5.jpg",
    "/gallery/6.jpg",
    "/gallery/7.jpg",
    "/gallery/8.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="carousel-container">
      {/* Left Arrow */}
      <button className="carousel-arrow left" onClick={goToPrevious}>
        &#10094;
      </button>

      {/* Image */}
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex + 1}`}
        className="carousel-image"
      />

      {/* Right Arrow */}
      <button className="carousel-arrow right" onClick={goToNext}>
        &#10095;
      </button>
    </div>
  );
};

export default Carousel;
