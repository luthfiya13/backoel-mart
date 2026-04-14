import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { formatRupiah } from '../utils/format';

export const PaymentGateway: React.FC = () => {
  const [status, setStatus] = useState<'processing' | 'success'>('processing');
  const navigate = useNavigate();
  const { totalPrice, clearCart } = useCart();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('success');
      clearCart();
    }, 3000);
    return () => clearTimeout(timer);
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-xl p-8 space-y-6">
        <div className="flex justify-center">
          <div className="bg-pink-50 p-3 rounded-2xl">
            <ShieldCheck className="w-8 h-8 text-pink-500" />
          </div>
        </div>
        
        <h1 className="text-xl font-bold text-gray-900">Secure Payment Gateway</h1>
        
        <div className="py-4 border-y border-gray-100">
          <p className="text-sm text-gray-500">Total Tagihan</p>
          <p className="text-2xl font-black text-gray-900">{formatRupiah(totalPrice)}</p>
        </div>

        <div className="flex flex-col items-center space-y-4">
          {status === 'processing' ? (
            <>
              <Loader2 className="w-12 h-12 text-pink-500 animate-spin" />
              <p className="text-gray-600 font-medium">Memproses pembayaran Anda...</p>
              <p className="text-xs text-gray-400">Mohon jangan tutup halaman ini</p>
            </>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-4"
            >
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
              <h2 className="text-lg font-bold text-gray-900">Pembayaran Berhasil!</h2>
              <p className="text-gray-500 text-sm">Terima kasih telah berbelanja. Pesanan Anda akan segera diproses.</p>
              <button
                onClick={() => navigate('/')}
                className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold mt-4"
              >
                Kembali ke Beranda
              </button>
            </motion.div>
          )}
        </div>
      </div>
      
      <p className="mt-8 text-xs text-gray-400 flex items-center">
        <ShieldCheck className="w-3 h-3 mr-1" />
        Verified by Marketplace Secure Pay
      </p>
    </div>
  );
};
