import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const banners = [
  '/images/carousel/mss.jpg',
  '/images/carousel/kids-fashion.avif',
  '/images/cat/sj.jpg',
  '/images/carousel/fd.jpg',
  '/images/carousel/ethnic-collection.jpg',
];

export default function Carousel() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      loop={true}
      className="h-[260px] md:h-[420px] rounded-xl"
    >
      {banners.map((src, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-full">
            {/* Image */}
            <img
              src={src}
              alt={`Banner ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-105"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
