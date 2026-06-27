import { Link, useParams } from "react-router-dom";
import restaurantData from "../data/Restaurant.json";
import menuData from "../data/menu.json";
import { useCart } from "../context/CartContext";

const menuImages = importAll(require.context("../assets/images", false, /\.(png|jpe?g|avif|svg)$/));

function importAll(r) {
  return r.keys().reduce((images, item) => {
    images[item.replace("./", "")] = r(item);
    return images;
  }, {});
}

function getMenuImage(item) {
  if (!item) return "https://via.placeholder.com/320x220?text=No+Image";
  if (item.imageId) {
    return `https://media-assets.swiggy.com/swiggy/image/upload/${item.imageId}`;
  }

  const filename = item.imgName || "";
  return menuImages[filename] || "https://via.placeholder.com/320x220?text=No+Image";
}

function RestaurantMenu() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const restaurantItem = restaurantData.find(
    (restaurant) => restaurant.info?.id === id || restaurant.id === id
  );
  const restaurant = restaurantItem?.info;

  if (!restaurant) {
    return (
      <div className="detail-page">
        <div className="detail-empty">
          <p>Restaurant not found.</p>
          <Link to="/" className="detail-back-link">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isOpen = restaurant.opened ?? true;
  const statusText = isOpen
    ? "Outlet is accepting orders now."
    : "Uh-oh! Outlet is not accepting orders at the moment. They should be back by 11:00 AM tomorrow.";

  return (
    <div className="detail-page">
      <div className="detail-breadcrumbs">
        <Link to="/">Home</Link> / <span>{restaurant.areaName || restaurant.locality}</span> / <span>{restaurant.name}</span>
      </div>

      <div className="detail-header">
        <h1>{restaurant.name}</h1>
        <div className="detail-tabs">
          <button className="detail-tab active">Order Online</button>
          <button className="detail-tab">Dineout</button>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-banner">{statusText}</div>

        <div className="summary-row">
          <div>
            <p className="summary-rating">
              {restaurant.avgRating ?? "N/A"} ({restaurant.totalRatingsString ?? "No ratings"})
            </p>
            <p className="summary-cuisines">
              {restaurant.cuisines?.join(", ") ?? "Cuisine information unavailable"}
            </p>
            <p className="summary-outlet">
              Outlet: {restaurant.areaName || restaurant.locality || "N/A"}
            </p>
          </div>
          <div className="summary-meta">
            <p>{restaurant.costForTwo ?? "Price unavailable"}</p>
            <p className="status-text">
              {isOpen ? "Open & delivering" : "Closed & not delivering"}
            </p>
          </div>
        </div>
      </div>

      {menuData.map((section) => {
        const title = section.card?.card?.title;
        const items = section.card?.card?.itemCards ?? [];
        return (
          <section className="menu-section" key={title}>
            <h2>{title}</h2>
            {items.map((itemCard) => {
              const item = itemCard.card?.info;
              if (!item) return null;
              const handleAddToCart = () => {
                addToCart({
                  id: item.id,
                  name: item.name,
                  price: Math.round((item.defaultPrice ?? 0) / 100),
                  description: item.description,
                  image: getMenuImage(item),
                  restaurantId: restaurant.id,
                  restaurantName: restaurant.name,
                });
              };
              return (
                <div className="menu-item" key={item.id}>
                  <div className="menu-item-main">
                    <h3>{item.name}</h3>
                    <p className="menu-item-price">₹{Math.round((item.defaultPrice ?? 0) / 100)}</p>
                    <p className="menu-item-description">{item.description ?? "No description available."}</p>
                    <div className="menu-item-footer">
                      <span>{item.isVeg ? "Vegetarian" : "Non-veg"}</span>
                      <button className="add-button" onClick={handleAddToCart}>
                        Add
                      </button>
                    </div>
                  </div>
                  <img className="menu-item-image" src={getMenuImage(item)} alt={item.name} />
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}

export default RestaurantMenu;