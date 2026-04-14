import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, CreditCard, MapPin, ChevronRight, ShoppingCart, MessageCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const Profile: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: <CreditCard className="w-5 h-5 text-blue-500" />, label: 'Metode Pembayaran' },
    { icon: <MapPin className="w-5 h-5 text-red-500" />, label: 'Alamat Pengiriman' },
    { icon: <Settings className="w-5 h-5 text-gray-500" />, label: 'Pengaturan Akun' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* backoel Style Profile Header */}
      <div className="bg-pink-500 p-6 pt-10 relative overflow-hidden">
        <div className="absolute top-4 right-4 flex space-x-4 text-white">
          <Settings className="w-6 h-6" />
          <ShoppingCart className="w-6 h-6" />
          <MessageCircle className="w-6 h-6" />
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border-2 border-white/20 shadow-inner">
            <User className="w-10 h-10 text-gray-300" />
          </div>
          <div className="text-white">
            <h2 className="text-lg font-bold">zuhurasf</h2>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Pengikut 0</span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Mengikuti 12</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Status */}
      <div className="bg-white grid grid-cols-4 py-4 border-b border-gray-100 shadow-sm">
        <div className="flex flex-col items-center space-y-1">
          <CreditCard className="w-6 h-6 text-gray-400" />
          <span className="text-[10px] text-gray-600">Belum Bayar</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <MapPin className="w-6 h-6 text-gray-400" />
          <span className="text-[10px] text-gray-600">Dikemas</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <User className="w-6 h-6 text-gray-400" />
          <span className="text-[10px] text-gray-600">Dikirim</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <Star className="w-6 h-6 text-gray-400" />
          <span className="text-[10px] text-gray-600">Beri Nilai</span>
        </div>
      </div>

      {/* Menu Items */}
      <div className="mt-2 bg-white divide-y divide-gray-50 shadow-sm">
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            whileTap={{ scale: 0.98 }}
            className="p-4 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              {item.icon}
              <span className="text-sm text-gray-700">{item.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </motion.div>
        ))}
      </div>

      <div className="mt-2 bg-white p-4 shadow-sm">
        <motion.button
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 border border-gray-200 rounded-sm text-sm font-medium text-gray-600"
        >
          Keluar
        </motion.button>
      </div>
    </div>
  );
};
