import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CartSidebar from './components/CartSidebar';

function App() {
  return (
    <CartProvider>
      <Router>
        <Header />
        <CartSidebar />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;