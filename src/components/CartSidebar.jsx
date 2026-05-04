import { useCart } from '../context/CartContext';
import './CartSidebar.css';

function CartSidebar() {
  const { cart, isCartOpen, toggleCart, removeFromCart, cartTotal } = useCart();

  return (
    <>
      <div className={`cart-overlay ${isCartOpen ? 'active' : ''}`} onClick={toggleCart}></div>

      <aside className={`cart-sidebar ${isCartOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <div className="header-title">
            <h2>Your Cart</h2>
            <span className="items-count">{cart.length} items</span>
          </div>
          <button className="close-btn" onClick={toggleCart}>✕</button>
        </div>

        <div className="cart-items-container">
          {cart.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🛒</span>
              <p>Your cart is empty</p>
              <button className="back-btn" onClick={toggleCart}>Back to Menu</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.cartId} className="cart-item">
                <div className="item-img-box">
                  <img src={item.img} alt={item.name} />
                </div>
                
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                  
                  <button 
                    className="delete-btn" 
                    onClick={() => removeFromCart(item.cartId)}
                  >
                    <span className="trash-icon">🗑</span> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="sidebar-footer">
            <div className="summary">
              <div className="total-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping</span>
                <span className="free">FREE</span>
              </div>
              <div className="total-row main-total">
                <span>Total Amount</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            <button className="checkout-btn">Go to Checkout</button>
          </div>
        )}
      </aside>
    </>
  );
}

export default CartSidebar;