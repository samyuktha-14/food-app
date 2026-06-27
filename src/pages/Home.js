import Header from "../components/Header";
import TopRestaurant from "../components/TopRestaurant";
import RestaurantList from "../components/RestaurantList";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <TopRestaurant />
      <RestaurantList />
    </>
  );
}

export default Home;