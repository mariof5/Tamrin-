import React, { useState, useEffect } from "react";
import { Carousel } from "react-responsive-carousel";
import classes from "./Carousel.module.css";
import {slides } from "./img/data";
import "react-responsive-carousel/lib/styles/carousel.min.css";

function CarouselEffect() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Move forward every interval (right-only loop)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000); // autoplay speed

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={classes.carousel__wrapper}>
      <Carousel
        autoPlay={false}              // we handle autoplay ourselves
        infiniteLoop={false}          // prevent default bidirectional loop
        selectedItem={currentIndex}   // control the active index
        showIndicators={false}
        showThumbs={false}
        showStatus={false}
        transitionTime={1200}
        swipeable
        emulateTouch
      >

        {slides.map((slide, index) => (
          <div key={index} className={classes.img__container}>
            
            <img
              className={classes.img__rapper}
              src={slide.image}
              alt={`slide-${index}`}
            />
            <div className={classes.hero__overlay}>
              <h2 className={classes.hero__title}>
               {slide.title} <span className={classes.hero__span}>{slide.title1}</span>
              </h2>
              <p className={classes.hero__subtitle}>
                <span className={classes.hero_span}>{slide.subtitle}</span>
                <span className={classes.hero__span}>{slide.subtitle1}</span>
          
              </p>
           
         
            </div>
          
          </div>
        ))}
      </Carousel>
    </div>
  );
}

export default CarouselEffect;
