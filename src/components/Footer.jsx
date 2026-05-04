import "./Footer.css";

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-section about">
          <h2 className="footer-logo">Foodie<span>Hub</span></h2>
          <p>
            The best flavors from your favorite restaurants delivered to your doorstep. 
            Quality food, fast delivery, and easy ordering.
          </p>
          <div className="social-links">
            <a href="#">FB</a>
            <a href="#">IG</a>
            <a href="#">TW</a>
            <a href="#">LN</a>
          </div>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section services">
          <h3>Our Services</h3>
          <ul>
            <li><a href="#">Fast Delivery</a></li>
            <li><a href="#">Order Tracking</a></li>
            <li><a href="#">Premium Dining</a></li>
            <li><a href="#">Gift Cards</a></li>
          </ul>
        </div>

        <div className="footer-section newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to get the latest offers.</p>
          <form className="footer-form">
            <input type="email" placeholder="Your Email" />
            <button type="submit">Send</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} FoodieHub. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;