import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { INITIAL_PRODUCTS } from '../data/mockData';
import { formatRupiah } from '../utils/format';
import { Star, ChevronLeft, ShoppingCart, MessageCircle, User, Heart, Share2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = INITIAL_PRODUCTS.find(p => p.id === id) || 
    // Fallback for dynamically generated products (simulated)
    {
      id: id || '0',
      name: `Produk Rekomendasi ${id}`,
      price: 150000,
      rating: 4.5,
      category: 'Lainnya',
      image: `https://picsum.photos/seed/prod${id}/600/600`,
      description: 'Ini adalah deskripsi produk detail untuk produk yang dihasilkan secara dinamis.',
      soldCount: 100,
      location: 'Indonesia',
      reviews: [],
    };

  const handleAddToCart = () => {
    addToCart(product);
    alert(`Berhasil menambahkan ke keranjang!`);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/payment');
  };

  const handleChat = () => {
    alert('Menghubungkan ke penjual...');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-32">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 p-4 flex items-center justify-between z-30 bg-white/80 backdrop-blur-md max-w-md mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-gray-800"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center space-x-3">
          <button className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-gray-800">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-gray-800">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Product Image */}
      <div className="aspect-square w-full bg-white relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-4 right-4 bg-black/40 text-white text-xs px-2 py-1 rounded-full">
          1/6
        </div>
      </div>

      {/* Content */}
      <div className="bg-white p-4 space-y-3 shadow-sm">
        <div className="space-y-1">
          <p className="text-2xl font-bold text-pink-600">
            {formatRupiah(product.price)}
          </p>
          <h1 className="text-base font-medium text-gray-900 leading-snug">
            {product.name}
          </h1>
        </div>

        <div className="flex items-center justify-between py-2 border-t border-gray-50">
          <div className="flex items-center space-x-3 divide-x divide-gray-200">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium ml-1">{product.rating}</span>
            </div>
            <div className="pl-3">
              <span className="text-sm text-gray-500">
                {product.soldCount ? `${product.soldCount > 1000 ? (product.soldCount/1000).toFixed(1) + 'RB' : product.soldCount} Terjual` : '0 Terjual'}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Heart className="w-5 h-5 text-gray-400" />
            <Share2 className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Shipping Info */}
      <div className="mt-2 bg-white p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="text-green-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium">Gratis Ongkir</p>
            <p className="text-xs text-gray-400">Min. Belanja Rp0</p>
          </div>
        </div>
        <ChevronLeft className="w-4 h-4 text-gray-300 rotate-180" />
      </div>

      {/* Description */}
      <div className="mt-2 bg-white p-4 shadow-sm">
        <h3 className="font-bold text-sm text-gray-800 mb-3 uppercase tracking-wider">Deskripsi Produk</h3>
        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
          {product.description}
        </p>
      </div>

      {/* Reviews Section */}
      <div className="mt-2 bg-white p-4 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-sm text-gray-800 uppercase tracking-wider">Penilaian Produk</h3>
          <div className="flex items-center text-pink-600 text-xs font-medium">
            <span>Lihat Semua</span>
            <ChevronLeft className="w-3 h-3 rotate-180 ml-1" />
          </div>
        </div>
        
        <div className="space-y-4">
          {product.reviews && product.reviews.length > 0 ? (
            product.reviews.map((review) => (
              <div key={review.id} className="border-b border-gray-50 pb-4 last:border-0">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-gray-400" />
                  </div>
                  <span className="text-xs font-medium text-gray-800">{review.userName}</span>
                </div>
                <div className="flex items-center mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-2.5 h-2.5 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} 
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-600 leading-snug">{review.comment}</p>
                <p className="text-[10px] text-gray-400 mt-2">{review.date}</p>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-400 text-center py-4">Belum ada penilaian.</p>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-14 bg-white border-t border-gray-100 z-40 max-w-md mx-auto flex items-stretch">
        <button
          onClick={handleChat}
          className="flex-1 flex flex-col items-center justify-center border-r border-gray-50 text-pink-600"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[9px] mt-0.5">Chat</span>
        </button>
        
        <button
          onClick={handleAddToCart}
          className="flex-1 flex flex-col items-center justify-center border-r border-gray-50 text-pink-600"
        >
          <ShoppingCart className="w-5 h-5" />
          <span className="text-[9px] mt-0.5">Keranjang</span>
        </button>

        <button
          onClick={handleBuyNow}
          className="flex-[2] bg-pink-600 text-white font-bold text-sm"
        >
          Beli Sekarang
        </button>
      </div>
    </div>
  );
};
