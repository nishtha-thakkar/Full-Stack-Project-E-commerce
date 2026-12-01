import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";  // without page refresh to go one page to another
import {
    ShoppingBag,
    Minus,
    Plus,
    Trash2,
    ShieldCheck,
    Truck,
    ArrowLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import{getCart, removeFromCart, updateCartQuantity} from "../components/cart/cartSlice"

const CartDetails = () => {

    const dispatch = useDispatch();

    // get cart data from redux

    const { items, loading, error } = useSelector(
        (state) => state.cart
    );

    //fetch cart products from bakend

    useEffect(()=> {
        dispatch(getCart());
    } , [dispatch])

    // get products from redux

    const products = useSelector(
        (state) => state.product.products
    );

    // get complete product details

    const cartItems = items.map((item) => ({
        ...item,
        product:
            typeof item.product === "object"  // check that is it product details alredy or not
                ? item.product
                : products.find(
                    (product) => product._id === item.product
                )
    })).filter((item) => item.product); // if we can not get product details , they do remove product display in the list

    // calculate total quantity

    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // calculate subtotal

    const subtotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.product.price) * item.quantity,
        0
    );

    // product.price * quantity if we change quantity , automatically price inc

    // price format

    const formatPrice = (price) =>
        Number(price).toLocaleString("en-IN");
    // en means indian number formating


    // inc cart quantity

    const handleIncreaseQuantity = (productId , quantity) => {

        dispatch(updateCartQuantity ({
            productId,
            quantity : quantity + 1
        }));

    };

    // dec cart quantity

    const handledecreaseQuantity = (productId , quantity) =>{

        if(quantity > 1){
            dispatch(updateCartQuantity ({
                productId,
                quantity : quantity - 1
            }))
        }

    }

    // remove product from cart

    const handleRemoveProduct = (productId) => {
        dispatch(removeFromCart(productId));
    }

    const navigate = useNavigate();

    return (

        <section className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

            {/* Cart Heading */}

            <div className="mb-8">

                <Link
                    to="/products"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#8B2942]"
                >
                    <ArrowLeft size={17} />
                    Continue Shopping
                </Link>

                <h1 className="font-serif text-3xl font-semibold text-[#8B2942] sm:text-4xl">
                    My Shopping Bag
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    {totalQuantity} items in your bag
                </p>

            </div>

            {/* Loading Message */}

            {loading && (
                <p className="py-5 text-center">
                    Loading your shopping bag...
                </p>
            )}

            {/* Error Message */}

            {error && (
                <p className="mb-4 text-center text-sm text-red-500">
                    {error}
                </p>
            )}

            {/* Empty Cart */}

            {!loading && items.length === 0 ? (

                <div className="flex flex-col items-center rounded-2xl border border-rose-100 bg-[#FFF7F9] px-6 py-20 text-center">

                    <div className="rounded-full bg-rose-100 p-7">

                        <ShoppingBag
                            size={48}
                            className="text-[#8B2942]"
                        />

                    </div>

                    <h2 className="mt-6 font-serif text-2xl font-semibold text-gray-800">
                        Your Shopping Bag is Empty
                    </h2>

                    <p className="mt-3 max-w-md text-sm text-gray-500">
                        Discover beautiful jewellery and add
                        a little sparkle to your everyday life.
                    </p>

                    <Link
                        to="/products"
                        className="mt-7 rounded-xl bg-[#8B2942] px-8 py-3 font-semibold text-white transition hover:bg-[#702036]"
                    >
                        Explore Jewellery
                    </Link>

                </div>

            ) : (

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[2fr_1fr]">

                    {/* Cart Products */}

                    <div className="space-y-5">

                        {cartItems.map((item) => (

                            <div
                                key={item.product._id}
                                className="flex flex-col gap-5 rounded-2xl border border-rose-100 bg-white p-4 shadow-sm sm:flex-row"
                            >

                                {/* Product Image */}

                                <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="h-48 w-full rounded-xl bg-[#FFF4F6] object-contain sm:h-36 sm:w-36"
                                />

                                {/* Product Information */}

                                <div className="flex-1">

                                    <h2 className="font-serif text-lg font-semibold text-gray-800">
                                        {item.product.name}
                                    </h2>

                                    <p className="mt-2 text-lg font-semibold text-[#8B2942]">
                                        ₹{formatPrice(item.product.price)}
                                    </p>

                                    <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                                        {item.product.description}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between gap-4">

                                        {/* Quantity Selector */}

                                        <div className="inline-flex items-center overflow-hidden rounded-lg border border-rose-200 bg-rose-50">

                                            <button
                                                type="button"
                                                onClick={ () => handledecreaseQuantity (
                                                    item.product._id,
                                                    item.quantity
                                                )}
                                                disabled = {item.quantity === 1 || loading}
                                                className="cursor-pointer p-3 text-[#8B2942]  hover:bg-rose-100 disabled:opacity-40"
                                            >
                                                <Minus size={16} />
                                            </button>

                                            <span className="min-w-9 text-center font-semibold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={ () => handleIncreaseQuantity (
                                                    item.product._id,
                                                    item.quantity
                                                )}
                                                disabled = {loading || item.quantity >= item.product.stock}
                                                className="cursor-pointer p-3 text-[#8B2942] hover:bg-rose-100 disabled:opacity-40"
                                            >
                                                <Plus size={16} />
                                            </button>

                                        </div>

                                        {/* Remove Product */}

                                        <button
                                            type="button"
                                            onClick={ () => handleRemoveProduct (item.product._id)}
                                            disabled = {loading}
                                            className="cursor-pointer rounded-lg p-3 text-[#8B2942] hover:bg-rose-50 disabled:opacity-40"
                                        >
                                            <Trash2 size={19} />
                                        </button>

                                    </div>

                                    {/* Product Total */}

                                    <p className="mt-4 text-right font-semibold text-gray-800">
                                        Total: ₹{formatPrice(
                                            item.product.price * item.quantity
                                        )}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* Order Summary */}

                    <div className="rounded-2xl border border-rose-100 bg-[#FFF7F9] p-6 shadow-sm lg:sticky lg:top-36">

                        <h2 className="font-serif text-2xl font-semibold text-[#8B2942]">
                            Order Summary
                        </h2>

                        <div className="mt-6 space-y-4 text-sm text-gray-600">

                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>₹{formatPrice(subtotal)}</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Delivery Charges</span>
                                <span className="font-semibold text-green-600">
                                    FREE
                                </span>
                            </div>

                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-rose-200 pt-5">

                            <span className="font-semibold text-gray-800">
                                Total Amount
                            </span>

                            <span className="text-2xl font-bold text-[#8B2942]">
                                ₹{formatPrice(subtotal)}
                            </span>

                        </div>

                        {/* Checkout Button */}

                        <button
                            type="button"
                            onClick={() => navigate("/checkout")}
                            className="mt-6 w-full rounded-xl bg-linear-to-r from-[#8B2942] to-[#B84C68] px-5 py-4 font-semibold text-white shadow-md"
                        >
                            Proceed to Checkout
                        </button>

                        {/* Delivery Information */}

                        <div className="mt-6 flex items-center gap-3 text-sm text-gray-600">

                            <Truck
                                size={20}
                                className="text-[#8B2942]"
                            />

                            Free Delivery

                        </div>

                        {/* Secure Checkout */}

                        <div className="mt-4 flex items-center gap-3 text-sm text-gray-600">

                            <ShieldCheck
                                size={20}
                                className="text-[#8B2942]"
                            />

                            Safe & Secure Checkout

                        </div>

                    </div>

                </div>

            )}

        </section>
    );
};

export default CartDetails;