import { useEffect, useState, useContext } from 'react';
import Carousel from '../components/Carousel';
import ProductCard from '../components/ProductCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import localProducts from '../data/products';
import { AuthContext } from '../context/AuthContext';

const cats = [
  { name: 'clothes', label: 'Clothes', image: '/images/cat/clothes.jpg', emoji: '👕' },
  { name: 'jewellery', label: 'Jewellery', image: '/images/cat/jew.webp', emoji: '💎' },
  { name: 'electronics', label: 'Electronics', image: '/images/cat/ele.avif', emoji: '📱' },
  { name: 'accessories', label: 'Accessories', image: '/images/cat/acc.webp', emoji: '👜' },
  { name: 'decor', label: 'Home Décor', image: '/images/cat/home.jpg', emoji: '🏠' },
  { name: 'footwear', label: 'Footwear', image: '/images/cat/foot.jpg', emoji: '👟' },
];

export default function Home() {
  const [trend, setTrend] = useState([]);
  const [best, setBest] = useState([]);
  const [news, setNews] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const flat = [];
    Object.entries(localProducts).forEach(([main, subs]) => {
      if (!subs) return;
      Object.entries(subs).forEach(([sub, items]) => {
        if (Array.isArray(items)) flat.push(...items.map(i=>({...i, category: main, subcategory: sub})));
      });
    });
    const shuffled = [...flat].sort(()=>0.5 - Math.random());
    setTrend(shuffled.slice(0,10));
    setBest([...flat].sort((a,b)=>b.price-a.price).slice(0,10));
    setNews(flat.slice(-12));
  }, []);

  const Section = ({title, data, emoji}) => (
    <section className="max-w-screen-xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
        <span className="text-3xl">{emoji}</span>
        {title}
      </h2>
      {data.length === 0 ? <p className="text-center">No products</p> :
      <Swiper modules={[Navigation,Autoplay]} navigation autoplay spaceBetween={16} breakpoints={{0:{slidesPerView:2},640:{slidesPerView:3},1024:{slidesPerView:4}}}>
        {data.map((p,i)=>(<SwiperSlide key={p.title+i}><ProductCard product={p}/></SwiperSlide>))}
      </Swiper>}
    </section>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {user && <div className="bg-purple-100 text-purple-800 p-3 text-center">Welcome back, <strong>{user.name}</strong>!</div>}
      <Carousel />
      <section className="max-w-screen-xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
          <span className="text-3xl">🛍️</span>
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
          {cats.map(c => (
            <a key={c.name} href={`/category/${c.name}`} className="group text-center">
              <div className="relative mb-3">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 bg-gradient-to-br from-purple-100 to-pink-100">
                  <img 
                    src={c.image} 
                    alt={c.label} 
                    className="w-full h-full object-cover group-hover:rotate-3 transition-transform duration-300" 
                  />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-lg">
                  {c.emoji}
                </div>
              </div>
              <p className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors">{c.label}</p>
            </a>
          ))}
        </div>
      </section>

      <Section title="Trending Now" data={trend} emoji="🔥"/>
      <Section title="Best Selling" data={best} emoji="⭐"/>
      <Section title="New Arrivals" data={news} emoji="🆕"/>
    </div>
  );
}
