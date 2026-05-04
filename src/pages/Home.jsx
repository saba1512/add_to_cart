import { useCart } from '../context/CartContext';
import { foods } from '../Data';
import "../pages/Home.css"

function Home() {
  const { addToCart } = useCart();

  return (
    <main className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh Food, Fast Delivery</h1>
          <p>The best flavors from your favorite restaurants delivered to your doorstep.</p>
          <button className="hero-btn">Order Now</button>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="section-title">
          <h2>Popular Dishes</h2>
          <div className="underline"></div>
        </div>
        
        <div className="products-grid">
          {foods.map((food) => (
            <div key={food.id} className="food-card">
              <div className="img-container">
                <img src={food.img} alt={food.name} />
              </div>
              <div className="food-info">
                <h3>{food.name}</h3>
                <p className="price">${food.price.toFixed(2)}</p>
                <button 
                  className="add-btn" 
                  onClick={() => addToCart(food)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;