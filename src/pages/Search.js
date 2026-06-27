import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import "./Search.css";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [searchQuery, setSearchQuery] = useState(query);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      // Using Swiggy API for real data
      const response = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6139391&lng=77.2090212&page_type=DESKTOP_WEB_LISTING"
      );
      const data = await response.json();
      const restaurantList = data?.data?.cards?.find(
        (card) => card.card?.card?.id === "restaurant_grid_listing"
      )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
      setRestaurants(restaurantList);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
      // Fallback to local data if API fails
      const localData = await import("../data/Restaurant.json");
      setRestaurants(localData.default);
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const restaurantInfo = restaurant.info || restaurant;
    const name = restaurantInfo.name?.toLowerCase() || "";
    const cuisines = restaurantInfo.cuisines?.join(" ").toLowerCase() || "";
    const searchLower = searchQuery.toLowerCase();
    return name.includes(searchLower) || cuisines.includes(searchLower);
  });

  const popularRestaurants = restaurants.slice(0, 10);

  if (loading) {
    return (
      <div className="search-page">
        <div className="search-container">
          <div className="loading">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="search-page">
      <div className="search-container">
        <div className="search-header">
          <div className="search-input-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Search Restaurants and Food"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>

        {!searchQuery && (
          <div className="popular-section">
            <h2 className="popular-title">Popular Restaurants</h2>
            <div className="popular-list">
              {popularRestaurants.map((restaurant) => {
                const info = restaurant.info || restaurant;
                return (
                  <Link
                    key={info.id}
                    to={`/restaurant/${info.id}`}
                    className="popular-item"
                  >
                    <div className="popular-image-wrapper">
                      <img
                        src={
                          info.cloudinaryImageId
                            ? `https://media-assets.swiggy.com/swiggy/image/upload/${info.cloudinaryImageId}`
                            : info.image || "https://via.placeholder.com/150"
                        }
                        alt={info.name}
                        className="popular-image"
                      />
                    </div>
                    <p className="popular-name">{info.name}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {searchQuery && (
          <div className="search-results-list">
            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.slice(0, 5).map((restaurant) => {
                const info = restaurant.info || restaurant;
                return (
                  <Link
                    key={info.id}
                    to={`/restaurant/${info.id}`}
                    className="search-result-item"
                  >
                    <div className="result-image-wrapper">
                      <img
                        src={
                          info.cloudinaryImageId
                            ? `https://media-assets.swiggy.com/swiggy/image/upload/${info.cloudinaryImageId}`
                            : info.image || "https://via.placeholder.com/60"
                        }
                        alt={info.name}
                        className="result-image"
                      />
                    </div>
                    <span className="result-name">{info.name}</span>
                  </Link>
                );
              })
            ) : (
              <div className="no-results">
                <p>No restaurants found matching your search.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
