import { ShoppingCart } from "lucide-react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1 className="store-name">OmniStore</h1>

      <div className="cart">
        <ShoppingCart className="shoping-cart" size={24} />
        <span className="cart-count">0</span>
      </div>
    </header>
  );
}

export default Header;
