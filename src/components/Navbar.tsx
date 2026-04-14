import React from 'react';
import { Home, ShoppingCart, User } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const location = useLocation();

  // Hide Navbar on product detail, payment, and profile page (as requested for back button)
  if (location.pathname.startsWith('/product/') || location.pathname === '/payment' || location.pathname === '/profile') {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center z-50 max-w-md mx-auto h-14 shadow-[0_-2px_10px_rgba(0,0,0,0.03)]">
      <NavLink
        to="/"
        className={({ isActive }) =>
          cn(
            "flex flex-col items-center justify-center w-full h-full transition-colors",
            isActive ? "text-pink-500" : "text-gray-400"
          )
        }
      >
        <Home className={cn("w-5 h-5", location.pathname === '/' && "fill-pink-500")} />
        <span className="text-[9px] mt-1 font-medium">Rekomendasi</span>
      </NavLink>
      
      <NavLink
        to="/cart"
        className={({ isActive }) =>
          cn(
            "flex flex-col items-center justify-center w-full h-full transition-colors relative",
            isActive ? "text-pink-500" : "text-gray-400"
          )
        }
      >
        <div className="relative">
          <ShoppingCart className={cn("w-5 h-5", location.pathname === '/cart' && "fill-pink-500")} />
          {totalItems > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-pink-600 text-white text-[8px] font-bold px-1 rounded-full min-w-[14px] h-3.5 flex items-center justify-center border border-white">
              {totalItems}
            </span>
          )}
        </div>
        <span className="text-[9px] mt-1 font-medium">Keranjang</span>
      </NavLink>

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          cn(
            "flex flex-col items-center justify-center w-full h-full transition-colors",
            isActive ? "text-pink-500" : "text-gray-400"
          )
        }
      >
        <User className={cn("w-5 h-5", location.pathname === '/profile' && "fill-pink-500")} />
        <span className="text-[9px] mt-1 font-medium">Saya</span>
      </NavLink>
    </nav>
  );
};
