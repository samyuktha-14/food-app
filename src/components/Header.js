import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Header.css";

function Header() {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="header">
      <div className="logo-container">
        <img src="https://svgsilh.com/svg/2085075.svg" alt="logo" />
      </div>

      <ul className="nav-items">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "active-link" : "nav-link"
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/help"
            className={({ isActive }) =>
              isActive ? "active-link" : "nav-link"
            }
          >
            Help
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive ? "active-link" : "nav-link"
            }
          >
            Search
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? "active-link" : "nav-link"
            }
          >
            Cart
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </NavLink>
        </li>
      </ul>
    </header>
  );
}

export default Header;