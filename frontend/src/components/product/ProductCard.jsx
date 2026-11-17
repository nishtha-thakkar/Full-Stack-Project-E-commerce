import { Heart } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router-dom';

const ProductCard = ({product}) => {

    const image = 
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image?.url ||
    product.image ||
    "";
  return (
    <div className='group overflow-hidden rounded-xl border border-gray-100 bg-white transition-shadow hover:shadow-lg'>
        {/* //gropp- andar na element ne parent hoverdetect krva de che */}
  {/* {product img} */}

  <div className='relative aspect-square overflow-hidden bg-[#FFF4F6]'>
    {/* aspect-square- width ne height srkhi */}
     <Link to = {`/products/${product._id}`}> 

    <img
    src= {image}
    alt = {product.name}
    loading = "lazy"
    className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
    />
    
     </Link> 

    {/* {wishlist icone} */}

    <button
    type='button'
    aria-label={`Add ${product.name} to wishlist`}
    className='absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm transition hover:bg-[#FFF0F3]'
    >

        <Heart size={20}
        className='text-[#8B2942]'
        />


    </button>
  </div>

  {/* product information */}

  <div className='p-3 md:p-4' >
    <Link to = {`/products/${product._id}`}>

    <h3 className='line-clamp-2 min-h-10 text-sm font-medium text-gray-800 hover:text-[#8B2942]' >
        {/* line-clamp=product name vadhu lambu hoy toh vadhu ma vadhu 2 lines batave che */}
        {product.name}
    </h3>
    
    </Link>

    {/* {product price} */}

    <p className='mt-2 text-base font-semibold text-[#8B2942] md:text-lg'>
        ₹
        {Number(product.price).toLocaleString("en-IN")}
    </p>

    {/* {view details} */}

    <Link
    to={`/products/${product._id}`}
    className='mt-4 block rounded-md border border-[#8B2942] px-3 py-2 text-center text-sm font-medium text-[#8B2942] transition-colors hover:bg-[#8B2942] hover:text-white'
    >
        View Details
    
    </Link>
  </div>

    </div>
  )
}

export default ProductCard