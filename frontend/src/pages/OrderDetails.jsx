import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  ArrowLeft,
  Package,
  MapPin,
  Truck,
  CheckCircle,
  Clock
} from "lucide-react";

import { getSingleOrder } from "../components/order/orderSlice";

const OrderDetails = () => {

  // URL માંથી order ID મેળવવી
  const { orderId } = useParams();

  const dispatch = useDispatch();

  // Redux માંથી order details મેળવવી
  const { singleOrder, loading, error } = useSelector(
    (state) => state.order
  );

  // Page open થાય ત્યારે API call
  useEffect(() => {
    if (orderId) {
      dispatch(getSingleOrder(orderId));
    }
  }, [dispatch, orderId]);

  // Order tracking steps
  const statuses = [
    "Pending",
    "Confirmed",
    "Shipped",
    "Delivered"
  ];

  const currentStep = statuses.indexOf(
    singleOrder?.status
  );

  // Loading state
  if (loading) {
    return (
      <div className="py-20 text-center text-gray-500">
        Loading order details...
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="py-20 text-center text-red-500">
        {error}
      </div>
    );
  }

  // Order not found
  if (!singleOrder || singleOrder._id !== orderId) {
    return (
      <div className="py-20 text-center">
        Order details unavailable.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F9]">

      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">

        {/* Back Button */}
        <Link
          to="/my-orders"
          className="mb-6 flex items-center gap-2 text-sm text-[#7B1E35]"
        >
          <ArrowLeft size={18} />
          Back to My Orders
        </Link>

        {/* Page Heading */}
        <h1 className="mb-6 font-serif text-3xl font-bold text-[#7B1E35]">
          Order Details
        </h1>

        {/* Order Information */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-sm text-gray-500">
                Order ID
              </p>

              <p className="break-all font-semibold">
                #{singleOrder._id}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Placed on:{" "}
                {new Date(
                  singleOrder.createdAt
                ).toLocaleDateString("en-IN")}
              </p>
            </div>

            <span className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-[#7B1E35]">
              {singleOrder.status}
            </span>

          </div>

        </div>

        {/* Order Tracking */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
            <Truck size={22} />
            Track Your Order
          </h2>

          {singleOrder.status === "Cancelled" ? (

            <p className="rounded-lg bg-red-50 p-4 text-red-600">
              This order has been cancelled.
            </p>

          ) : (

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">

              {statuses.map((status, index) => (

                <div
                  key={status}
                  className="flex flex-col items-center text-center"
                >

                  <div
                    className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full ${
                      index <= currentStep
                        ? "bg-[#7B1E35] text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {index <= currentStep ? (
                      <CheckCircle size={23} />
                    ) : (
                      <Clock size={23} />
                    )}
                  </div>

                  <p className="text-sm font-medium">
                    {status}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Product Details */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
            <Package size={22} />
            Order Items
          </h2>

          {singleOrder.items?.map((item, index) => (

            <div
              key={item._id || index}
              className="flex flex-wrap items-center gap-4 border-b border-gray-100 py-4 last:border-none"
            >

              {/* Product Image */}
              {(item.product?.images?.[0] ||
                item.product?.image) && (
                <img
                  src={
                    item.product?.images?.[0] ||
                    item.product?.image
                  }
                  alt={item.product?.name || "Jewellery"}
                  className="h-24 w-24 rounded-lg object-cover"
                />
              )}

              {/* Product Information */}
              <div className="min-w-0 flex-1">

                <h3 className="font-semibold">
                  {item.product?.name ||
                    "Product unavailable"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Price: ₹{item.price}
                </p>

              </div>

              <p className="font-semibold text-[#7B1E35]">
                ₹{(item.price * item.quantity)
                  .toLocaleString("en-IN")}
              </p>

            </div>

          ))}

        </div>

        {/* Shipping Address */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <MapPin size={22} />
            Shipping Address
          </h2>

          <p className="break-words text-sm leading-7 text-gray-600">
            {singleOrder.shippingAddress}
          </p>

        </div>

        {/* Order Summary */}
        <div className="rounded-xl bg-white p-5 shadow-sm">

          <h2 className="mb-4 text-lg font-semibold">
            Order Summary
          </h2>

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">

            <span className="font-semibold">
              Total Amount
            </span>

            <span className="text-xl font-bold text-[#7B1E35]">
              ₹{singleOrder.totalAmount?.toLocaleString("en-IN")}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default OrderDetails;