import React from 'react'
import { useState } from 'react'
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [index, setIndex] = useState(0);
  /* You will need to hanle the click on left and right button */
  function Gonext(){
        setIndex((index + 1) % images.length);
  }

  /* You will need to manage the cases when we are on the last image or first image*/
  function Gopre(){
        setIndex((index - 1 + images.length) % images.length);
    }

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={Gopre}/>

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[index].src} alt={images[index].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={Gonext} />
    </div>
  );
};
