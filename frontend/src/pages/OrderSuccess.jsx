import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
  CheckCircle,
  ShoppingBag,
  Package,
} from "lucide-react";

const OrderSuccess = () => {
  const location = useLocation();

  const order = location.state?.order;

  // Order details available na hoy
  if (!order) {
    return (
      <div className="py-20 text-center">
        <h2 className="mb-5 text-2xl font-semibold">
          No Order Details Available
        </h2>

        <Link
          to="/"
          className="text-[#7B1E35] underline"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="flex min-h-[80vh] items-center
      justify-center bg-[#FFF8F9] px-4 py-12">

      <div className="w-full max-w-lg rounded-3xl
        border border-rose-100 bg-white p-6
        text-center shadow-lg md:p-10">

        {/* Success Icon */}

        <div className="mx-auto mb-6 flex h-24 w-24
          items-center justify-center rounded-full
          bg-green-50">

          <CheckCircle
            size={55}
            className="text-green-600"
          />

        </div>

        {/* Success Message */}

        <h1 className="font-serif text-3xl
          font-semibold text-[#7B1E35]">

          Order Placed Successfully!

        </h1>

        <p className="mt-3 text-sm text-gray-500">
          Thank you for shopping with us.
          Your order has been received.
        </p>

        {/* Order Details */}

        <div className="mt-7 space-y-4 rounded-xl
          bg-[#FFF8F9] p-5 text-left">

          <div className="flex items-center gap-2
            font-semibold text-[#7B1E35]">

            <Package size={22} />

            Order Details

          </div>

          <div>

            <p className="text-xs text-gray-500">
              Order ID
            </p>

            <p className="mt-1 break-all text-sm font-medium">
              #{order._id}
            </p>

          </div>

          <div className="flex justify-between">

            <span className="text-sm text-gray-500">
              Total Amount
            </span>

            <span className="font-semibold">
              ₹{Number(order.totalAmount).toLocaleString("en-IN")}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-sm text-gray-500">
              Payment Method
            </span>

            <span className="text-sm font-medium">
              Cash on Delivery
            </span>

          </div>

          <div className="flex items-center justify-between">

            <span className="text-sm text-gray-500">
              Order Status
            </span>

            <span className="rounded-full bg-yellow-100
              px-3 py-1 text-xs font-medium text-yellow-700">

              {order.status}

            </span>

          </div>

        </div>

        {/* Continue Shopping Button */}

        <Link
          to="/products"
          className="mt-7 flex w-full items-center
          justify-center gap-2 rounded-lg bg-[#7B1E35]
          py-3 font-medium text-white hover:bg-[#5E1729]"
        >

          <ShoppingBag size={20} />

          Continue Shopping

        </Link>

        <Link
          to="/"
          className="mt-4 inline-block text-sm
          font-medium text-[#7B1E35]"
        >
          Back to Home
        </Link>

      </div>

    </main>
  );
};

export default OrderSuccess;