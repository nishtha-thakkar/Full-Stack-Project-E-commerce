import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
  MapPin,
  Truck,
  ShieldCheck,
  CreditCard,
  Wallet,
  ArrowLeft,
  ShoppingBag,
} from "lucide-react";
import { placeOrder } from "../components/order/orderSlice";
import { getCart } from "../components/cart/cartSlice";

const Checkout = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const{loading} = useSelector((state) => state.order)

  // Redux mathi cart products melavva
  const { items } = useSelector((state) => state.cart);

  // Logged-in user ni details
  const { loggedInUser, authChecked } = useSelector(
    (state) => state.auth
  );

  // Shipping address store karva mate
  const [address, setAddress] = useState({
    fullName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  // Payment method store karva mate
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [message, setMessage] = useState("");

  // Input change thay tyare state update karva
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Cart ni total price calculate karva
  const subtotal = items.reduce((total, item) => {
    const product = item.product || item.productId || item;

    return total + Number(product.price || 0) * item.quantity;
  }, 0);

  const deliveryCharge = 0;
  const totalAmount = subtotal + deliveryCharge;

  // Price format karva mate
  const formatPrice = (price) => {
    return Number(price).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });
  };

  // Place order function
  const handlePlaceOrder = async(e) => {
    e.preventDefault();
if(loading) return;

    if (!loggedInUser) {
      navigate("/login");
      return;
    }

    if (items.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

   // address object ne string ma convert 

   const shippingAddress = [
    address.fullName,
    address.email,
    address.phone,
    address.street,
    address.city,
    address.state,
    address.pincode,
    address.country,
   ].join("" , "");

try{

  const response = await dispatch(placeOrder(shippingAddress)).unwrap();

  // redux cart refresh

  await dispatch(getCart());

  // order success page par redirect krvu

  navigate("/order-success" , {
    replace : true,
    state: {
      order : response.order
    }
  });

}catch(error){

  setMessage(
    typeof error === "string" ? error : error.message || "Falied to place order"
  )

}

  };

  // Common input styling
  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#7B1E35] focus:ring-1 focus:ring-[#7B1E35]";

  // Authentication check
  if (!authChecked) {
    return (
      <div className="py-20 text-center text-gray-500">
        Checking your account...
      </div>
    );
  }

  // User login na hoy
  if (!loggedInUser) {
    return (
      <div className="px-4 py-20 text-center">
        <h2 className="mb-4 text-2xl font-semibold text-[#7B1E35]">
          Please Login First
        </h2>

        <Link
          to="/login"
          className="inline-block rounded-lg bg-[#7B1E35] px-8 py-3 text-white"
        >
          Login
        </Link>
      </div>
    );
  }

  // Cart empty hoy
  if (items.length === 0) {
    return (
      <div className="px-4 py-20 text-center">
        <ShoppingBag
          size={60}
          className="mx-auto mb-5 text-[#7B1E35]"
        />

        <h2 className="mb-3 text-2xl font-semibold">
          Your Cart is Empty
        </h2>

        <Link
          to="/products"
          className="inline-block rounded-lg bg-[#7B1E35] px-8 py-3 text-white"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF8F9]">

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">

        {/* Back to Cart */}

        <Link
          to="/cart"
          className="mb-6 flex items-center gap-2 text-sm text-[#7B1E35]"
        >
          <ArrowLeft size={18} />
          Back to Cart
        </Link>

        {/* Page Heading */}

        <div className="mb-8">

          <h1 className="font-serif text-3xl font-semibold text-[#7B1E35] md:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Complete your order and enjoy your beautiful jewellery.
          </p>

        </div>

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 gap-8 lg:grid-cols-3"
        >

          {/* LEFT SIDE */}

          <div className="space-y-6 lg:col-span-2">

            {/* Shipping Address */}

            <section className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm md:p-7">

              <div className="mb-6 flex items-center gap-3">

                <MapPin
                  size={24}
                  className="text-[#7B1E35]"
                />

                <h2 className="text-xl font-semibold text-[#7B1E35]">
                  Shipping Address
                </h2>

              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Full Name */}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={address.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                    required
                  />
                </div>

                {/* Email */}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={address.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputClass}
                    required
                  />
                </div>

                {/* Mobile Number */}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={address.phone}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    className={inputClass}
                    required
                  />
                </div>

                {/* Pincode */}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Pincode
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={address.pincode}
                    onChange={handleChange}
                    placeholder="Enter pincode"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    className={inputClass}
                    required
                  />
                </div>

                {/* Street Address */}

                <div className="sm:col-span-2">

                  <label className="mb-2 block text-sm font-medium">
                    Complete Address
                  </label>

                  <textarea
                    name="street"
                    value={address.street}
                    onChange={handleChange}
                    placeholder="House number, building, street and area"
                    rows={3}
                    className={inputClass}
                    required
                  />

                </div>

                {/* City */}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className={inputClass}
                    required
                  />
                </div>

                {/* State */}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={address.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className={inputClass}
                    required
                  />
                </div>

                {/* Country */}

                <div className="sm:col-span-2">

                  <label className="mb-2 block text-sm font-medium">
                    Country
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={address.country}
                    className={`${inputClass} bg-gray-50`}
                    readOnly
                  />

                </div>

              </div>

            </section>

            {/* Delivery Information */}

            <section className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm md:p-7">

              <div className="flex items-center gap-4">

                <Truck
                  size={30}
                  className="text-[#7B1E35]"
                />

                <div>

                  <h2 className="font-semibold text-gray-800">
                    Standard Delivery
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Free shipping on your order
                  </p>

                </div>

                <span className="ml-auto font-semibold text-green-600">
                  FREE
                </span>

              </div>

            </section>

            {/* Payment Method */}

            <section className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm md:p-7">

              <div className="mb-6 flex items-center gap-3">

                <CreditCard
                  size={24}
                  className="text-[#7B1E35]"
                />

                <h2 className="text-xl font-semibold text-[#7B1E35]">
                  Payment Method
                </h2>

              </div>

              {/* Cash On Delivery */}

              <label
                className={`mb-4 flex cursor-pointer items-center gap-4 rounded-xl border p-4 ${
                  paymentMethod === "COD"
                    ? "border-[#7B1E35] bg-rose-50"
                    : "border-gray-200"
                }`}
              >

                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                  className="accent-[#7B1E35]"
                />

                <Wallet
                  size={24}
                  className="text-[#7B1E35]"
                />

                <div>

                  <p className="font-medium">
                    Cash on Delivery
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Pay when your order arrives
                  </p>

                </div>

              </label>

              {/* Online Payment */}

              <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 opacity-60">

                <input
                  type="radio"
                  name="paymentMethod"
                  disabled
                />

                <CreditCard size={24} />

                <div>

                  <p className="font-medium">
                    Online Payment
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    UPI, Debit Card, Credit Card — Coming Soon
                  </p>

                </div>

              </div>

            </section>

          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}

          <div className="lg:col-span-1">

            <section className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm lg:sticky lg:top-40">

              <h2 className="mb-6 font-serif text-2xl font-semibold text-[#7B1E35]">
                Order Summary
              </h2>

              {/* Cart Products */}

              <div className="max-h-80 space-y-4 overflow-y-auto">

                {items.map((item, index) => {

                  const product =
                    item.product || item.productId || item;

                  const image =
                    product.image ||
                    product.imageUrl ||
                    product.images?.[0];

                  return (

                    <div
                      key={item._id || product._id || index}
                      className="flex items-center gap-3 border-b border-gray-100 pb-4"
                    >

                      {image && (
                        <img
                          src={image}
                          alt={product.name}
                          className="h-20 w-20 rounded-lg object-cover"
                        />
                      )}

                      <div className="flex-1">

                        <h3 className="text-sm font-semibold text-gray-800">
                          {product.name || product.title}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          Quantity: {item.quantity}
                        </p>

                        <p className="mt-2 text-sm font-semibold text-[#7B1E35]">
                          {formatPrice(
                            Number(product.price || 0) *
                              item.quantity
                          )}
                        </p>

                      </div>

                    </div>

                  );
                })}

              </div>

              {/* Price Summary */}

              <div className="mt-6 space-y-4 text-sm">

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Subtotal
                  </span>

                  <span>{formatPrice(subtotal)}</span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Delivery Charges
                  </span>

                  <span className="font-semibold text-green-600">
                    FREE
                  </span>

                </div>

                <div className="flex justify-between border-t border-gray-200 pt-5">

                  <span className="font-semibold">
                    Total Amount
                  </span>

                  <span className="text-xl font-bold text-[#7B1E35]">
                    {formatPrice(totalAmount)}
                  </span>

                </div>

              </div>

              {/* Place Order Button */}

              <button
                type="submit"
                disabled = {loading}
                className="mt-6 w-full rounded-lg bg-[#7B1E35] px-5 py-3.5 font-semibold text-white transition hover:bg-[#5E1729] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "place order...." : "Place Order"}
              </button>

              {message && (
                <p
                  role="status"
                  className="mt-3 text-center text-sm text-gray-600"
                >
                  {message}
                </p>
              )}

              {/* Secure Checkout */}

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">

                <ShieldCheck
                  size={18}
                  className="text-green-600"
                />

                Safe & Secure Checkout

              </div>

            </section>

          </div>

        </form>

      </div>

    </main>
  );
};

export default Checkout;