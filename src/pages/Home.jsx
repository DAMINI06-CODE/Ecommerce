import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel';
import ProductCard from '../components/ProductCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import localProducts from '../data/products';

const cats = [
  { name: 'clothes', label: 'Clothes', image: '/images/cat/clothes.jpg' },
  { name: 'jewellery', label: 'Jewellery', image: '/images/cat/jew.webp' },
  { name: 'electronics', label: 'Electronics', image: '/images/cat/ele.avif' },
  { name: 'accessories', label: 'Accessories', image: '/images/cat/acc.webp' },
  { name: 'decor', label: 'Home Décor', image: '/images/cat/home.jpg' },
  { name: 'footwear', label: 'Footwear', image: '/images/cat/foot.jpg' },
];

export default function Home() {
  const [trend, setTrend] = useState([]);
  const [best, setBest] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    const flatProducts = [];

    // Flatten all products from localProducts
    Object.entries(localProducts).forEach(([mainCat, subCats]) => {
      if (!subCats) return;
      Object.entries(subCats).forEach(([subCat, items]) => {
        if (Array.isArray(items)) {
          flatProducts.push(...items.map(p => ({
            ...p,
            category: mainCat,
            subcategory: subCat
          })));
        }
      });
    });

    // Pick random slice for trending
    const shuffled = [...flatProducts].sort(() => 0.5 - Math.random());

    setTrend(shuffled.slice(0, 10));
    setBest([...flatProducts].sort((a, b) => b.price - a.price).slice(0, 10)); // Most expensive
    setNews([...flatProducts].slice(-12)); // Last added
  }, []);

  const Section = ({ title, data }) => (
    <section className="max-w-screen-xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-6">{title}</h2>
      {data.length === 0 ? (
        <p className="text-center">No products found.</p>
      ) : (
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {data.map((p, i) => (
            <SwiperSlide key={p.title + i}>
              <ProductCard product={p} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <Carousel />

      {/* 🛍️ Category Grid */}
      <section className="max-w-screen-xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {cats.map(c => (
            <Link key={c.name} to={`/category/${c.name}`} className="group text-center">
              <img
                src={c.image}
                alt={c.label}
                className="w-full h-36 object-cover rounded-lg shadow group-hover:scale-105 transition-transform"
              />
              <p className="mt-2 font-medium group-hover:text-purple-700">{c.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/*  Sections from local products */}
      <Section title="Trending Now" data={trend} />
      <Section title="Best Selling" data={best} />
      <Section title="New Arrivals" data={news} />
    </div>
  );
}
