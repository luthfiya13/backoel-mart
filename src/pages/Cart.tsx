import React from 'react';
import { useCart } from '../context/CartContext';
import { formatRupiah } from '../utils/format';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12 text-gray-300" />
        </div>
        <h2 className="text-xl font-bold text-gray-800">Keranjang Kosong</h2>
        <p className="text-gray-500 mt-2">Wah, keranjang belanjamu masih kosong nih. Yuk, cari produk menarik!</p>
      </div>
    );
  }

  return (
    <div className="pb-32">
      <div className="p-6 bg-white sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900">Keranjang ({totalItems})</h1>
      </div>

      <div className="px-6 space-y-4">
        <AnimatePresence>
          {cart.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center space-x-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-xl object-cover bg-gray-50"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-800 truncate">{item.name}</h3>
                <p className="text-sm text-gray-500">Jumlah: {item.quantity}</p>
                <p className="text-pink-600 font-bold mt-1">
                  {formatRupiah(item.price * item.quantity)}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Summary / Checkout Bar */}
      <div className="fixed bottom-14 left-0 right-0 h-16 bg-white border-t border-gray-100 z-20 max-w-md mx-auto flex items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 border border-gray-300 rounded-sm" />
          <span className="text-xs text-gray-600">Semua</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="flex items-center justify-end space-x-1">
              <span className="text-xs text-gray-800">Total</span>
              <span className="text-sm font-bold text-pink-600">{formatRupiah(totalPrice)}</span>
            </div>
            <p className="text-[10px] text-gray-400">Dapatkan 0 Koin backoel</p>
          </div>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/payment')}
            className="bg-pink-600 text-white px-6 h-10 rounded-sm font-bold text-sm"
          >
            Checkout ({totalItems})
          </motion.button>
        </div>
      </div>
    </div>
  );
};
