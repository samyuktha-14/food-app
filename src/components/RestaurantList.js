import RestaurantCard from "./RestaurantCard";
import restaurantData from "../data/Restaurant.json";

function RestaurantList() {
  return (
    <>
    <div className="main">
    <h2>Restaurants with online food delivery in Noida</h2>
    <hr></hr>
    </div>
    <div className="restaurant-list">
      {restaurantData.map((restaurant) => (
        <RestaurantCard
          key={restaurant.info?.id ?? restaurant.id}
          restaurant={restaurant.info ?? restaurant}
        />
      ))}
    </div>
    </>
  );
}

export default RestaurantList;