import React from 'react'
import { Link } from 'react-router-dom';

const categories = [
    {
        id:1,
        name:"Rings",
        image: "/images/rings/ring-2.jpg",
        category:"rings",
    },

    {
        id:2,
        name:"Earrings",
        image:"/images/earrings/earrings-1.jpg",
        category:"earrings",
    },

    {
        id:3,
        name:"Necklace",
        image:"/images/neklace/neklace-1.jpg",
        category:"necklace",
    },

    {
        id:4,
        name: "Pendants",
        image: "/images/pendent/p-1.jpg",
        category:"pendent",
    },

    {
        id:5,
        name: "Bracelets",
        image:"/images/bracelets/bracelet-1.jpg",
        category:"bracelet",

    },
];

const ShopByCategory = () => {

  return (
   <section className='w-full bg-white px-4 py-12 md:px-8 md:py-16'>
    <div className='mx-auto max-w-7xl'>
        <h2 className='text-center font-serif text-2xl font-semibold text-[#8B2942] sm:text-3xl md:text-4xl'>
            Shop By Category
        </h2>

        <p className='mt-3 text-center text-sm text-gray-500 md:text-base'>
            Explore our beautiful jewellery collections
        </p>


<div className='mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5'>
    {categories.map((item) => (

        <Link
        key = {item.id}
        to={`/products?category=${item.category}`}
        className='group block text-center'
        >

            {/* image */}

            <div className='aspect-square overflow-hidden rounded-xl bg-[#FFF2F4] shadow-sm'>
                <img 
                src={item.image}
                alt={item.name}
                loading="lazy"
                className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'

                />
            </div>

            {/* name */}

            <h3 className='mt-4 text-base font-medium text-gray-800 transition-colors group-hover:text-[#8B2942] md:text-lg'>
                {item.name}
            </h3>
        
        
        </Link>

    ))}
</div>

    </div>
   </section>
  )
}

export default ShopByCategory