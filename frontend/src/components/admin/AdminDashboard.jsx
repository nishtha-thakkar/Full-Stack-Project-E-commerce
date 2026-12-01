import React, { useEffect } from "react";

import {
  Package,
  ShoppingBag,
  Clock,
  Truck
} from "lucide-react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import { Link } from "react-router-dom";

import { getAllOrder } from "../../components/order/orderSlice";
import {fetchProducts} from "../product/productSlice"

// Reusable Dashboard Card

const DashboardCard = ({ title, value, icon: Icon }) => {

  return (

    <div className="rounded-xl border border-rose-100 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#7B1E35]">
            {value}
          </h2>

        </div>

        <div className="rounded-xl bg-rose-50 p-3 text-[#7B1E35]">

          <Icon size={25} />

        </div>

      </div>

    </div>

  );
};

const AdminDashboard = () => {

  const dispatch = useDispatch();

  // Admin ni details

  const { loggedInUser } = useSelector(
    (state) => state.auth
  );

  // Redux mathi orders melavva

  const {
    allOrders = [],
    loading,
    error
  } = useSelector((state) => state.order);

  // Redux mathi products melavva

  const products = useSelector(
    (state) => state.product?.products
  );

  // Page open thay tyare orders fetch krse

  useEffect(() => {

    dispatch(getAllOrder());
    dispatch(fetchProducts());

  }, [dispatch]);

  // Total orders

  const totalOrders = allOrders.length;

  // Pending orders count

  const pendingOrders = allOrders.filter(
    (order) =>
      order.status?.toLowerCase() === "pending"
  ).length;

  // Delivered orders count

  const deliveredOrders = allOrders.filter(
    (order) =>
      order.status?.toLowerCase() === "delivered"
  ).length;

  // Latest 5 orders

  const recentOrders = [...allOrders]
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    )
    .slice(0, 5);

  // Dashboard cards data

  const dashboardCards = [
    {
      title: "Total Products",
      value: products?.length || 0,
      icon: Package
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: ShoppingBag
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: Clock
    },
    {
      title: "Delivered Orders",
      value: deliveredOrders,
      icon: Truck
    }
  ];

  return (

    <div className="space-y-8">

      {/* Dashboard Heading */}

      <div>

        <h1 className="text-2xl font-bold text-gray-800 md:text-3xl">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm text-gray-500">

          Welcome back, {loggedInUser?.name || "Admin"}

        </p>

      </div>

      {/* Loading */}

      {loading && (

        <p className="text-center text-gray-500">
          Loading dashboard...
        </p>

      )}

      {/* Error */}

      {error && (

        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>

      )}

      {/* Dashboard Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {dashboardCards.map((card) => (

          <DashboardCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
          />

        ))}

      </div>

      {/* Recent Orders Section */}

      <div className="rounded-xl border border-rose-100 bg-white p-5 shadow-sm">

        <div className="mb-5 flex items-center justify-between">

          <h2 className="text-lg font-semibold text-gray-800">
            Recent Orders
          </h2>

          <Link
            to="/admin/orders"
            className="text-sm font-medium text-[#7B1E35] hover:underline"
          >
            View All
          </Link>

        </div>

        {/* Responsive Table */}

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="bg-rose-50 text-gray-600">

              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Date</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>

            </thead>

            <tbody>

              {recentOrders.length === 0 ? (

                <tr>

                  <td
                    colSpan={4}
                    className="p-6 text-center text-gray-500"
                  >
                    {loading
                      ? "Loading orders..."
                      : "No orders found"}
                  </td>

                </tr>

              ) : (

                recentOrders.map((order) => (

                  <tr
                    key={order._id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >

                    <td className="p-3 font-medium">
                      #{order._id.slice(-8)}
                    </td>

                    <td className="p-3">

                      {new Date(
                        order.createdAt
                      ).toLocaleDateString("en-IN")}

                    </td>

                    <td className="p-3">
                      ₹{order.totalAmount}
                    </td>

                    <td className="p-3">

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          order.status?.toLowerCase() === "delivered"
                            ? "bg-green-100 text-green-700"
                            : order.status?.toLowerCase() === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >

                        {order.status}

                      </span>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
};

export default AdminDashboard;