import { ChevronRight, ChevronLeft } from 'lucide-react';
import  { useEffect, useState } from 'react'
import ShopByCategory from '../components/home/ShopByCategory';
import Bestsellers from '../components/home/BestSellers';
import NewArrivals from '../components/home/NewArrivals';
import PromoBanner from '../components/home/PromoBanner';
import ShopByOccasion from '../components/home/ShopByOccasion';
import WhyShopWithUs from '../components/home/WhyShopWithUs';

const Home = () => {
const banners =[
    "./images/banners/banner-1.jpg",
    "./images/banners/banner-2.jpg",
    "./images/banners/banner-3.jpg"
]

const [activeSlide , setActiveSlide] = useState(0);

useEffect (() => {
    const interval = setInterval (() => {
        setActiveSlide((prev) => (prev +1) % banners.length);

    } , 4500);

    return () => clearInterval(interval);
} , []);

const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % banners.length)
};

const previousSlide = () => {
    setActiveSlide((prev) => (prev-1 + banners.length) % banners.length)
}

  return (
    <div className='w-full bg-white'>
        <section aria-label = "Jewellery collections" 
        className='relative w-full overflow-hidden'
        >
            <div className='relative aspect-[16/7] w-full sm:aspect-[16/5]'>  
            {/* // aspect - mobile mate banner ni width */}
                {banners.map((banner , index) => (
                    <img
                    key = {banner}
                    src = {banner}
                    alt = {`Jewellery Collection banner ${index + 1}`}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === activeSlide ? "opacity-100" : "opacity-0"}`}
                    />




                ))}

                   <button 
                type='button' 
                onClick={previousSlide}
                aria-label ="Next banner"
                className='absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md hover:bg-white'
                >
                    <ChevronLeft size={22}/>

                </button>

                <button 
                type='button' 
                onClick={nextSlide}
                aria-label ="Next banner"
                className='absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md hover:bg-white'
                >
                    <ChevronRight size={22}/>

                </button>
            </div>

            <div className='flex items-center justify-center gap-2 py-4'>
                {banners.map((_, index) => (
                    //_ array value useful nthi 
                    //index -  dot no number 
                    <button
                    key = {index}
                    type='button'
                    onClick={() => setActiveSlide(index)}
                    aria-label = {`Go to banner ${index +1}`}
                    aria-current={index === activeSlide ? "true" : undefined}
                    className={`h-2 rounded-full transition-all ${activeSlide === index ? "w-6 bg-[#8B2942]" : "w-2 bg-gray-300"}`}
                    >

                    </button>

                ))}
            </div>
        </section>

        <ShopByCategory />
        <Bestsellers />
        <NewArrivals />
        <PromoBanner />
        <ShopByOccasion/>
        <WhyShopWithUs />
    </div>
  )
}

export default Home


