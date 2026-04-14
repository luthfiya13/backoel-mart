import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { PaymentGateway } from './pages/PaymentGateway';
import { Profile } from './pages/Profile';
import { Navbar } from './components/Navbar';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl relative overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/payment" element={<PaymentGateway />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
          <Navbar />
        </div>
      </Router>
    </CartProvider>
  );
}
