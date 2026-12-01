import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Package, ShoppingBag, ArrowRight } from "lucide-react";

import { getMyOrders } from "../components/order/orderSlice";

const MyOrders = () => {
  const dispatch = useDispatch();

  // Redux માંથી orders મેળવવા
  const { myOrders, ordersLoading, ordersError } =
    useSelector((state) => state.order);

  // Page open થાય ત્યારે API call કરવી
  useEffect(() => {
    dispatch(getMyOrders());
  }, [dispatch]);

  // Order status પ્રમાણે color
  const statusColors = {
    Pending: "bg-yellow-100 text-yellow-700",
    Confirmed: "bg-blue-100 text-blue-700",
    Shipped: "bg-purple-100 text-purple-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  // Loading state
  if (ordersLoading) {
    return (
      <div className="py-24 text-center">
        Loading your orders...
      </div>
    );
  }

  // Error state
  if (ordersError) {
    return (
      <div className="py-24 text-center text-red-600">
        {ordersError}
      </div>
    );
  }

  // જો કોઈ order ન હોય
  if (!myOrders?.length) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">

        <div className="bg-rose-100 p-6 rounded-full">
          <ShoppingBag size={40} className="text-rose-800" />
        </div>

        <h2 className="text-2xl font-serif font-bold mt-5">
          No Orders Yet
        </h2>

        <p className="text-gray-500 mt-2 text-center">
          You haven't placed any orders yet.
        </p>

        <Link
          to="/products"
          className="mt-6 bg-[#91394f] text-white px-6 py-3 rounded-lg"
        >
          Explore Jewellery
        </Link>

      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">

      {/* Page Heading */}
      <div className="mb-8">

        <h1 className="text-3xl md:text-4xl font-serif font-bold">
          My Orders
        </h1>

        <p className="text-gray-500 mt-2">
          View and track your jewellery orders
        </p>

      </div>

      {/* All Orders */}
      <div className="space-y-6">

        {myOrders.map((order) => (

          <div
            key={order._id}
            className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden"
          >

            {/* Order Header */}
            <div className="bg-rose-50 p-4 sm:p-6 flex flex-wrap justify-between items-center gap-4">

              <div>

                <div className="flex items-center gap-2">

                  <Package size={19} />

                  <h2 className="font-semibold">
                    Order #{order._id.slice(-8).toUpperCase()}
                  </h2>

                </div>

                <p className="text-sm text-gray-500 mt-1">
                  Placed on{" "}
                  {new Date(order.createdAt).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }
                  )}
                </p>

              </div>

              <span
                className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                  statusColors[order.status] ||
                  "bg-gray-100 text-gray-700"
                }`}
              >
                {order.status}
              </span>

            </div>

            {/* Order Products */}
            <div className="p-4 sm:p-6 space-y-4">

              {order.items?.map((item, index) => {

                const product = item.product;

                const image =
                  product?.images?.[0]?.url ||
                  product?.images?.[0] ||
                  product?.image?.url ||
                  product?.image;

                return (
                  <div
                    key={item._id || index}
                    className="flex items-center gap-4 border-b border-gray-100 pb-4"
                  >

                    {/* Product Image */}
                    {typeof image === "string" && image ? (
                      <img
                        src={image}
                        alt={product?.name || "Jewellery"}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Package className="text-gray-400" />
                      </div>
                    )}

                    {/* Product Details */}
                    <div className="flex-1">

                      <h3 className="font-medium text-gray-800">
                        {product?.name ||
                          product?.title ||
                          "Jewellery Product"}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Quantity: {item.quantity}
                      </p>

                      <p className="font-semibold mt-2">
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </p>

                    </div>

                  </div>
                );
              })}

              {/* Total Amount */}
              <div className="flex justify-between items-center pt-2">

                <span className="text-gray-600">
                  Total Amount
                </span>

                <span className="text-xl font-bold">
                  ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                </span>

              </div>

              {/* View Order Details */}
              <Link
                to={`/order-details/${order._id}`}
                className="flex justify-center items-center gap-2 w-full sm:w-fit px-6 py-3 border border-[#91394f] text-[#91394f] rounded-lg hover:bg-[#91394f] hover:text-white transition hover:bg-[#7B1E35] "
              >
                View Order Details
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default MyOrders;