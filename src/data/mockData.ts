import { Product, Banner, Review } from '../types';

export const CATEGORIES = ['Semua', 'Elektronik', 'Fashion', 'Makanan', 'Rumah Tangga'];

const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Andi Saputra',
    rating: 5,
    comment: 'Barang sangat bagus, sesuai dengan deskripsi. Pengiriman cepat!',
    date: '2024-03-10',
  },
  {
    id: 'r2',
    userName: 'Siti Aminah',
    rating: 4,
    comment: 'Kualitas oke banget, cuma packingnya kurang tebal dikit.',
    date: '2024-03-08',
  },
  {
    id: 'r3',
    userName: 'Budi Hartono',
    rating: 5,
    comment: 'Mantap! Seller responsif dan ramah.',
    date: '2024-03-05',
  },
];

export const BANNERS: Banner[] = [
  {
    id: 'b1',
    image: 'https://picsum.photos/seed/promo1/600/300',
    title: 'Diskon Akhir Tahun Hingga 70%!',
  },
  {
    id: 'b2',
    image: 'https://picsum.photos/seed/promo2/600/300',
    title: 'Gratis Ongkir Seluruh Indonesia',
  },
  {
    id: 'b3',
    image: 'https://picsum.photos/seed/promo3/600/300',
    title: 'Flash Sale Setiap Jam 12 Siang',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Samsung Galaxy S24 Ultra 5G 12/256GB - Titanium Gray',
    price: 18999000,
    rating: 4.9,
    category: 'Elektronik',
    image: 'https://images.unsplash.com/photo-1707223516587-631e7262b2f2?q=80&w=800&auto=format&fit=crop',
    description: 'Samsung Galaxy S24 Ultra hadir dengan Galaxy AI yang revolusioner. Kamera 200MP, layar 6.8 inch QHD+, dan baterai 5000mAh.',
    soldCount: 1200,
    location: 'Jakarta Pusat',
    reviews: MOCK_REVIEWS,
  },
  {
    id: '2',
    name: 'Erigo T-Shirt Project Summer Black - Kaos Pria Wanita',
    price: 145000,
    rating: 4.8,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    description: 'Kaos Erigo dengan bahan katun premium yang nyaman digunakan sehari-hari. Desain simpel dan trendi.',
    soldCount: 5400,
    location: 'Tangerang',
    reviews: MOCK_REVIEWS.slice(0, 2),
  },
  {
    id: '3',
    name: 'Kopi Kenangan Mantan Gula Aren - 1 Liter',
    price: 95000,
    rating: 4.9,
    category: 'Makanan',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop',
    description: 'Kopi susu gula aren favorit dalam kemasan 1 liter. Pas untuk dinikmati bersama teman atau keluarga.',
    soldCount: 850,
    location: 'Jakarta Selatan',
    reviews: MOCK_REVIEWS,
  },
  {
    id: '4',
    name: 'Logitech G502 HERO High Performance Wired Gaming Mouse',
    price: 699000,
    rating: 4.7,
    category: 'Elektronik',
    image: 'https://images.unsplash.com/photo-1527814732934-94a1fe58a93f?q=80&w=800&auto=format&fit=crop',
    description: 'Mouse gaming legendaris dengan sensor HERO 25K, 11 tombol yang dapat diprogram, dan pemberat yang dapat disesuaikan.',
    soldCount: 2300,
    location: 'Surabaya',
    reviews: MOCK_REVIEWS.slice(1, 3),
  },
  {
    id: '5',
    name: 'Nike Air Jordan 1 Low - Wolf Grey/White',
    price: 2499000,
    rating: 4.9,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop',
    description: 'Sepatu ikonik Air Jordan 1 Low dalam balutan warna Wolf Grey yang elegan. Nyaman dan stylish.',
    soldCount: 450,
    location: 'Bandung',
    reviews: MOCK_REVIEWS,
  },
  {
    id: '6',
    name: 'Xiaomi Smart Air Purifier 4 Lite - Pembersih Udara',
    price: 1599000,
    rating: 4.8,
    category: 'Rumah Tangga',
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=800&auto=format&fit=crop',
    description: 'Pembersih udara pintar dengan filter HEPA yang mampu menyaring 99.97% partikel halus.',
    soldCount: 1100,
    location: 'Jakarta Barat',
    reviews: MOCK_REVIEWS.slice(0, 1),
  },
];

export const generateMoreProducts = (startIndex: number, count: number): Product[] => {
  const locations = ['Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Semarang'];
  return Array.from({ length: count }).map((_, i) => {
    const id = (startIndex + i + 1).toString();
    const category = CATEGORIES[Math.floor(Math.random() * (CATEGORIES.length - 1)) + 1];
    return {
      id,
      name: `Produk Pilihan backoel ${id} - Kualitas Terbaik`,
      price: Math.floor(Math.random() * 2000000) + 100000,
      rating: parseFloat((Math.random() * (5 - 4) + 4).toFixed(1)),
      category,
      image: `https://picsum.photos/seed/shopee${id}/800/800`,
      description: 'Dapatkan produk berkualitas tinggi ini hanya di marketplace kami. Promo terbatas!',
      soldCount: Math.floor(Math.random() * 1000) + 50,
      location: locations[Math.floor(Math.random() * locations.length)],
      reviews: MOCK_REVIEWS.slice(0, Math.floor(Math.random() * 3) + 1),
    };
  });
};
