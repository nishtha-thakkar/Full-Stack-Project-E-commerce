import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import {fetchProducts} from "../components/product/productSlice"
import{
    Minus,
    Plus,
    ShoppingBag,
    ShieldCheck
} from "lucide-react"
import { addToCart } from '../components/cart/cartSlice';

const ProductDetails = () => {

    const{id}= useParams();

    const dispatch = useDispatch();

    // for cart

    const[quantity , setQuantity] = useState(1);

    // const{products =[] , loading ,error} = useSelector((state) => state.products?.products ?? {})

   const products = useSelector((state) => state.product.products);
   console.log("products" , products)

   const loading = useSelector((state) => state.product.loading);

   const error =useSelector((state) => state.product.error)

      
   
  
 

    useEffect(() => {
        if(products.length === 0){
            dispatch(fetchProducts());
        }
    } ,[dispatch , products.length])


     // get cart from redux

   const{
    loading : cartLoading,
    error :cartError,
    message:cartMessage
} = useSelector((state) => state.cart)


    
 

    



    // const products = useSelector((state) => state.product.products);
      

    const product = products.find((item) => String(item._id || item.id) === String(id))

// add product to cart

const handleAddToCart = () => {

        dispatch(addToCart({
        productId : product._id,
        quantity : quantity
    }))
}

   if(loading){
    return <p className='p-10'>Loading product..</p>
   }

   if(error){
    return <p className='p-10 text-red-500'>{error}</p>
   }

   

  
  return (
   <section className='mx-auto max-w-7xl px-4 py-10'>
    <h1 className='text-2xl font-semibold text-[#8B2942]'>
        Product Details 
    </h1>

{product ? (
  <div className='mt-8 grid grid-cols-1 gap-8 md:grid-cols-2'>
    {/* product image */}

<div className=' flex items-center justify-center overflow-hidden rounded-xl bg-[#FFF4F6]'>
    <img 
    src={product.image}
    alt = {product.name}
    className='w-full h-[280px] sm:h-[320px] md:h-[380px] object-contain'

    />
</div>

{/* {product information} */}

<div>
    <h2 className='font-serif text-2xl font-semibold text-gray-800'>
        {product.name}
    </h2>

    <p className='mt-4 text-2xl font-semibold text-[#8B2942]'>
        ₹
        {Number(product.price).toLocaleString("en-IN")}
    </p>

    <p className='mt-5 text-gray-600'>
       {product.description} 
    </p>

{/* cart product quantity inc and dec */}

<div className="mt-8 border-t border-rose-100 pt-6">

    <h3 className="mb-4 text-sm font-semibold text-gray-700">
        Select Quantity
    </h3>

    <div className="flex flex-wrap items-center justify-between gap-4">

        {/* Quantity Selector */}

        <div className="inline-flex items-center overflow-hidden rounded-xl border border-rose-200 bg-rose-50">

            {/* Decrease Quantity */}

            <button
                type="button"
                disabled={quantity === 1}
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="cursor-pointer p-4 text-[#8B2942] transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <Minus size={18} />
            </button>

            {/* Display Quantity */}

            <span className="min-w-12 text-center text-lg font-semibold text-[#8B2942]">
                {quantity}
            </span>

            {/* Increase Quantity */}

            <button
                type="button"
                onClick={() => setQuantity((prev) => prev + 1)}
                className="cursor-pointer p-4 text-[#8B2942] transition hover:bg-rose-100"
            >
                <Plus size={18} />
            </button>

        </div>

        {/* Total Amount */}

        <div className="text-right">

            <p className="text-sm text-gray-500">
                Total Amount
            </p>

            <p className="text-2xl font-bold text-[#8B2942]">
                ₹{(Number(product.price) * quantity).toLocaleString("en-IN")}
            </p>

        </div>

    </div>

    {/* Add to Cart Button */}

    <button
        type="button"
        onClick={handleAddToCart}
        disabled={cartLoading}
        className="mt-7 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-linear-to-r from-[#8B2942] to-[#B84C68] px-6 py-4 text-base font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
    >
        <ShoppingBag size={21} />
         
         {cartLoading ? "Adding to cart..." : "Add to cart"}

    </button>

    {/* cart success message */}

    {cartMessage && (
        <p className='mt-3 text-center text-sm font-medium text-green-600'>
            {cartMessage}
        </p>
    )}

    {/* cart error message */}

    {cartError && (
        <p className='mt-3 text-center text-sm font-medium text-red-600'>
            {cartError}
        </p>
    )}

    {/* Shopping Information */}

    <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={17} className="text-[#8B2942]" />
        Secure Shopping Experience
    </div>

</div>

</div>  {/* product information closing */}

  </div>  
//   {/*product grid closing */}
) : (
    <p className = "mt-6">
        product not found
    </p>
)}
   </section>
  )
}

export default ProductDetails