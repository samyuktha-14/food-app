import { useRef } from "react";
import restaurantData from "../data/Restaurant.json";

function TopRestaurant() {
  const sliderRef = useRef(null);

  const CARD_WIDTH = 270; // 250 width + 20 gap

  const nextSlide = () => {
    sliderRef.current.scrollLeft += CARD_WIDTH;
  };

  const prevSlide = () => {
    sliderRef.current.scrollLeft -= CARD_WIDTH;
  };

  return (
    <div className="top-restaurant">
      <div className="section-header">
        <h2>Top restaurant chains in Noida</h2>

        <div className="arrow-container">
          <button onClick={prevSlide}>❮</button>
          <button onClick={nextSlide}>❯</button>
        </div>
      </div>

      <hr />

      <div className="slider-wrapper">
        <div className="slider" ref={sliderRef}>
          {restaurantData.map((restaurant) => (
            <div
              className="slider-card"
              key={restaurant.info.id}
            >
              <img
                src={`https://media-assets.swiggy.com/swiggy/image/upload/${restaurant.info.cloudinaryImageId}`}
                alt={restaurant.info.name}
              />

              <h3>{restaurant.info.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TopRestaurant;