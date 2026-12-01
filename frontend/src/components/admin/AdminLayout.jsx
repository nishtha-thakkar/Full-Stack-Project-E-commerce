import React, { useState } from "react";

import {
  NavLink,
  Outlet,
  useNavigate
} from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ArrowLeft,
  LogOut,
  Menu,
  X
} from "lucide-react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import { logoutUser } from "../auth/authSlice";

// Admin sidebar na navigation links

const adminLinks = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: Package
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: ShoppingCart
  }
];

const AdminLayout = () => {

  // Mobile sidebar open / close

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux mathi admin ni details

  const {
    loggedInUser,
    isLoggingOut,
    logoutError
  } = useSelector((state) => state.auth);

  // Admin logout function

  const handleLogout = async () => {
    try {

      await dispatch(logoutUser()).unwrap();

      setSidebarOpen(false);

      navigate("/login", { replace: true });

    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (

    <div className="min-h-screen bg-[#FFF5F7]">

      {/* Mobile Overlay */}

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Admin Sidebar */}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-[#7B1E35] text-white transition-transform duration-300
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
          lg:translate-x-0`}
      >

        {/* Admin Logo */}

        <div className="flex items-center justify-between border-b border-white/20 px-6 py-6">

          <div>
            <h1 className="font-serif text-3xl tracking-[0.2em]">
              GIVA
            </h1>

            <p className="mt-1 text-xs tracking-widest text-rose-200">
              ADMIN PANEL
            </p>
          </div>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={24} />
          </button>

        </div>

        {/* Sidebar Navigation */}

        <nav className="flex-1 space-y-2 overflow-y-auto p-4">

          {adminLinks.map((link) => {

            const Icon = link.icon;

            return (

              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/admin"}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition
                  ${
                    isActive
                      ? "bg-white/20 font-semibold"
                      : "hover:bg-white/10"
                  }`
                }
              >

                <Icon size={20} />

                {link.name}

              </NavLink>

            );
          })}

        </nav>

        {/* Sidebar Bottom Buttons */}

        <div className="space-y-2 border-t border-white/20 p-4">

          {/* Back to Customer Website */}

          <NavLink
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-white/10"
          >
            <ArrowLeft size={20} />

            Back to Website

          </NavLink>

          {/* Logout */}

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-white/10 disabled:opacity-50"
          >

            <LogOut size={20} />

            {isLoggingOut
              ? "Logging out..."
              : "Logout"}

          </button>

          {logoutError && (
            <p className="text-xs text-rose-200">
              {logoutError}
            </p>
          )}

        </div>

      </aside>

      {/* Main Admin Content */}

      <div className="min-w-0 lg:ml-64">

        {/* Admin Top Navbar */}

        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-rose-100 bg-white px-4 py-4 shadow-sm md:px-8">

          <div className="flex items-center gap-3">

            {/* Mobile Menu Button */}

            <button
              type="button"
              aria-label="Open sidebar"
              onClick={() => setSidebarOpen(true)}
              className="text-[#7B1E35] lg:hidden"
            >
              <Menu size={25} />
            </button>

            <h2 className="text-lg font-semibold text-[#7B1E35] md:text-xl">
              Admin Panel
            </h2>

          </div>

          {/* Admin Profile */}

          <div className="text-right">

            <p className="text-sm font-semibold text-gray-800">
              {loggedInUser?.name || "Admin"}
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>

          </div>

        </header>

        {/* Dynamic Admin Pages */}

        <main className="p-4 md:p-8">

          <Outlet />

        </main>

      </div>

    </div>

  );
};

export default AdminLayout;