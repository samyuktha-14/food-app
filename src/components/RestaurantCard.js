import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  const {
    id,
    name,
    image,
    cloudinaryImageId,
    cuisines,
    costForTwo,
    avgRating,
    deliveryTime,
  } = restaurant || {};

  const imageUrl = image ||
    (cloudinaryImageId
      ? `https://media-assets.swiggy.com/swiggy/image/upload/${cloudinaryImageId}`
      : "https://via.placeholder.com/300x200?text=No+Image");

  return (
    <Link to={`/restaurant/${id}`} className="restaurant-card-link">
      <div className="restaurant-card">
        <img src={imageUrl} alt={name || "Restaurant image"} />

        <h3>{name || "Unknown Restaurant"}</h3>

        <p className="cuisines">
          {Array.isArray(cuisines) ? cuisines.join(", ") : "Cuisine information unavailable"}
        </p>

        <p className="cost">{costForTwo}</p>

        <div className="card-footer">
          <span className="rating">{avgRating} Rating</span>

          <span className="time">{deliveryTime} mins</span>
        </div>
      </div>
    </Link>
  );
}

export default RestaurantCard;