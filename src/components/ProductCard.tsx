import React from 'react';
import { Product } from '../types';
import { formatRupiah } from '../utils/format';
import { Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full"
    >
      <Link to={`/product/${product.id}`} className="flex flex-col h-full">
        <div className="aspect-square relative overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="p-2 flex flex-col flex-1">
          <h3 className="text-xs text-gray-800 line-clamp-2 h-8 leading-tight">
            {product.name}
          </h3>
          
          <div className="mt-auto pt-2">
            <p className="text-sm font-bold text-pink-600">
              {formatRupiah(product.price)}
            </p>
            
            <div className="flex items-center justify-between mt-1">
              <div className="flex items-center">
                <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                <span className="text-[10px] text-gray-500 ml-0.5">{product.rating}</span>
              </div>
              <span className="text-[10px] text-gray-400">
                {product.soldCount ? `${product.soldCount > 1000 ? (product.soldCount/1000).toFixed(1) + 'RB' : product.soldCount} Terjual` : '0 Terjual'}
              </span>
            </div>
            
            <div className="flex items-center mt-1 text-[9px] text-gray-400">
              <MapPin className="w-2 h-2 mr-0.5" />
              <span>{product.location || 'Indonesia'}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
