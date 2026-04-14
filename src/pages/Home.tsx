import React, { useState, useEffect, useRef } from 'react';
import { BannerSkeleton, SkeletonLoader } from '../components/SkeletonLoader';
import { Banner as BannerComponent } from '../components/Banner';
import { CategoryChip } from '../components/CategoryChip';
import { ProductCard } from '../components/ProductCard';
import { BANNERS, CATEGORIES, INITIAL_PRODUCTS, generateMoreProducts } from '../data/mockData';
import { Product } from '../types';
import { formatRupiah } from '../utils/format';
import { Loader2, Zap, Search, Bell, MessageCircle, Smartphone, Shirt, Coffee, Home as HomeIcon, Headphones, Laptop, Camera, Watch, Heart } from 'lucide-react';

export const Home: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = activeCategory === 'Semua' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleScroll = () => {
    if (!scrollRef.current || isFetchingMore) return;
    
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    if (scrollTop + clientHeight >= scrollHeight - 100) {
      loadMore();
    }
  };

  const loadMore = () => {
    setIsFetchingMore(true);
    setTimeout(() => {
      const newProducts = generateMoreProducts(products.length, 4);
      setProducts(prev => [...prev, ...newProducts]);
      setIsFetchingMore(false);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="pb-20 bg-gray-50">
        <div className="h-16 bg-pink-500 flex items-center px-4 space-x-3">
          <div className="flex-1 h-9 bg-white/20 rounded-sm" />
          <div className="w-6 h-6 bg-white/20 rounded-full" />
        </div>
        <BannerSkeleton />
        <div className="grid grid-cols-5 gap-2 p-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex flex-col items-center space-y-2">
              <div className="w-10 h-10 bg-gray-200 rounded-2xl animate-pulse" />
              <div className="w-8 h-2 bg-gray-200 rounded animate-pulse" />
            </div>
          ))}
        </div>
        <SkeletonLoader />
      </div>
    );
  }

  return (
    <div 
      ref={scrollRef}
      onScroll={handleScroll}
      className="h-screen overflow-y-auto pb-24 no-scrollbar bg-gray-50"
    >
      {/* backoel Style Header */}
      <div className="bg-pink-500 pt-2 pb-3 px-4 sticky top-0 z-20">
        <div className="flex items-center space-x-3">
          <div className="flex-1 bg-white h-9 rounded-sm flex items-center px-3 space-x-2">
            <Search className="w-4 h-4 text-pink-500" />
            <span className="text-pink-500 text-sm">Cari di backoel</span>
          </div>
          <div className="flex items-center space-x-3 text-white">
            <Bell className="w-6 h-6" />
            <MessageCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Banner Section */}
      <div className="bg-pink-500 pb-4">
        <div className="flex overflow-x-auto px-4 no-scrollbar">
          {BANNERS.map(banner => (
            <BannerComponent key={banner.id} banner={banner} />
          ))}
        </div>
      </div>

      {/* Quick Menu / Icons */}
      <div className="bg-white grid grid-cols-5 gap-y-4 py-6 px-2 shadow-sm">
        {CATEGORIES.map((cat, i) => {
          const icons = [
            <Zap className="w-6 h-6" />,
            <Smartphone className="w-6 h-6" />,
            <Shirt className="w-6 h-6" />,
            <Coffee className="w-6 h-6" />,
            <HomeIcon className="w-6 h-6" />,
            <Headphones className="w-6 h-6" />,
            <Laptop className="w-6 h-6" />,
            <Camera className="w-6 h-6" />,
            <Watch className="w-6 h-6" />,
            <Heart className="w-6 h-6" />
          ];
          return (
            <div key={cat} className="flex flex-col items-center space-y-1">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${i % 2 === 0 ? 'bg-pink-100 text-pink-500' : 'bg-blue-100 text-blue-500'}`}>
                {icons[i % icons.length]}
              </div>
              <span className="text-[10px] text-gray-600 font-medium text-center line-clamp-1">{cat}</span>
            </div>
          );
        })}
      </div>

      {/* Flash Sale Section */}
      <div className="mt-2 bg-white p-4 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <h2 className="text-pink-600 font-black italic text-lg tracking-tighter uppercase">Flash Sale</h2>
            <div className="flex space-x-1">
              <span className="bg-black text-white text-[10px] font-bold px-1 rounded-sm">01</span>
              <span className="text-black font-bold text-[10px]">:</span>
              <span className="bg-black text-white text-[10px] font-bold px-1 rounded-sm">45</span>
              <span className="text-black font-bold text-[10px]">:</span>
              <span className="bg-black text-white text-[10px] font-bold px-1 rounded-sm">12</span>
            </div>
          </div>
          <span className="text-xs text-gray-400">Lihat Semua {'>'}</span>
        </div>
        <div className="flex overflow-x-auto space-x-3 no-scrollbar">
          {products.slice(0, 4).map(product => (
            <div key={product.id} className="w-24 flex-shrink-0">
              <div className="aspect-square bg-gray-100 rounded-sm overflow-hidden relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-0 right-0 bg-yellow-400 text-pink-600 text-[8px] font-black px-1 py-0.5 rounded-bl-sm">
                  -50%
                </div>
              </div>
              <p className="text-pink-600 font-bold text-xs mt-1">{formatRupiah(product.price / 2)}</p>
              <div className="w-full h-2 bg-pink-100 rounded-full mt-1 relative overflow-hidden">
                <div className="absolute inset-0 bg-pink-500 w-3/4" />
                <span className="absolute inset-0 text-[6px] text-white font-bold flex items-center justify-center">TERJUAL</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations Title */}
      <div className="mt-2 bg-white px-4 py-3 border-b border-gray-50 sticky top-[52px] z-10">
        <h2 className="text-pink-600 font-bold text-sm text-center uppercase tracking-widest border-b-2 border-pink-600 pb-2 inline-block w-full">Rekomendasi</h2>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-1.5 p-1.5">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Loading More Indicator */}
      {isFetchingMore && (
        <div className="flex justify-center p-6">
          <Loader2 className="w-6 h-6 text-pink-500 animate-spin" />
        </div>
      )}
    </div>
  );
};
