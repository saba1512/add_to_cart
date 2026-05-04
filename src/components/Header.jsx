import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import "./Header.css";

function Header() {
  const { cart, toggleCart } = useCart();

  return (
    <header className="main-header">
      <div className="nav-container">
        <Link to="/" className="logo">Foodie<span>Hub</span></Link>
        
        <div className="nav-right-side">
          <nav className="nav-links">
            <Link to="/" className="nav-item">Home</Link>
            <a href="#menu" className="nav-item">Menu</a>
            <a href="#about" className="nav-item">About</a>
            <a href="#contact" className="nav-item">Contact</a>
          </nav>

          <div className="nav-icons">
            <button className="cart-toggle" onClick={toggleCart}> 
                🛒 <span>{cart.length}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;