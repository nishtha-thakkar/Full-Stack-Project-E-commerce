import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
  Package,
} from "lucide-react";

import { logoutUser } from "../auth/authSlice";

// Jewellery categories
const categories = ["Rings", "Earrings", "Necklaces", "Pendants", "Bracelets"];

const Navbar = () => {
  // ==========================================
  // 1. REACT STATES
  // ==========================================

  // Mobile menu open che ke close?
  const [menuOpen, setMenuOpen] = useState(false);

  // Search input value
  const [search, setSearch] = useState("");

  // Profile dropdown open che ke close?
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  // Navigation
  const navigate = useNavigate();

  // Redux dispatch
  const dispatch = useDispatch();

  // ==========================================
  // 2. REDUX AUTH DATA
  // ==========================================

  const { loggedInUser, isLoggingOut, logoutError, authChecked } = useSelector(
    (state) => state.auth,
  );

  // ==========================================
  // 3. REDUX CART DATA
  // ==========================================

  const { items } = useSelector((state) => state.cart);

  // Cart ni total quantity
  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);

  // ==========================================
  // 4. HANDLE LOGOUT
  // ==========================================

  const handleLogout = async () => {
    try {
      // Backend logout API call
      await dispatch(logoutUser()).unwrap();

      // Dropdown close
      setAccountMenuOpen(false);

      // Mobile menu close
      setMenuOpen(false);

      // Home page par navigate
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // ==========================================
  // 5. SEARCH FUNCTION
  // ==========================================

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);

      setMenuOpen(false);
      setAccountMenuOpen(false);
    }
  };

  // ==========================================
  // 6. CATEGORY LINK FUNCTION
  // ==========================================

  const categoryLink = (category) =>
    `/products?category=${encodeURIComponent(category)}`;

  // ==========================================
  // 7. CLOSE ACCOUNT DROPDOWN
  // ==========================================

  const closeAccountMenu = () => {
    setAccountMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* ======================================
          MAIN NAVBAR
      ====================================== */}

      <p className=" text-[25px] text-black font-bold text-center flex justify-center items-center bg-[#FFF5F7] py-2 px-4">
  This website is for educational and demonstration
  purposes only. No real purchases or payments
  are processed.
</p>

     
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8 mt-4">
        {/* ======================================
            MOBILE MENU BUTTON
        ====================================== */}

        <button
          type="button"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setAccountMenuOpen(false);
          }}
          className="text-gray-700 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* ======================================
            GIVA LOGO
        ====================================== */}

        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);
            setAccountMenuOpen(false);
          }}
          className="flex flex-col items-center leading-none"
        >
          
          <span className="font-serif text-3xl tracking-[0.2em] text-[#7B1E35] md:text-4xl">
            ZIVA
          </span>

          <span className="mt-1 text-[7px] tracking-[0.3em] text-gray-500">
            FINE JEWELLERY
          </span>
        </Link>

        {/* ======================================
            DESKTOP SEARCH BAR
        ====================================== */}

        <form
          onSubmit={handleSearch}
          className="hidden max-w-xl flex-1 items-center rounded-full border border-gray-200 bg-gray-50 px-4 py-2 lg:flex"
        >
          <Search size={20} className="text-gray-500" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for jewellery..."
            className="ml-3 w-full bg-transparent text-sm outline-none"
          />
        </form>

        {/* ======================================
            NAVBAR ICONS
        ====================================== */}

        <div className="flex items-center gap-4 text-gray-700 md:gap-6">
          {/* ====================================
              ACCOUNT / PROFILE DROPDOWN
          ==================================== */}

          <div className="relative">
            {/* Profile Icon Button */}
            <button
              type="button"
              onClick={() => {
                setAccountMenuOpen(!accountMenuOpen);
                setMenuOpen(false);
              }}
              aria-label="Account menu"
              aria-expanded={accountMenuOpen}
              aria-haspopup="true"
              className="flex items-center justify-center transition hover:text-[#7B1E35]"
            >
              <UserRound size={23} />
            </button>

            {/* ======================================
                ACCOUNT DROPDOWN
            ====================================== */}

            {accountMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-4 w-64 rounded-xl border border-rose-100 bg-white p-4 shadow-xl">
                {/* ====================================
                    STEP 1: CHECK AUTHENTICATION
                ==================================== */}

                {!authChecked ? (
                  // Profile API response ni wait
                  <p className="py-3 text-center text-sm text-gray-500">
                    Checking your account...
                  </p>
                ) : loggedInUser ? (
                  // ====================================
                  // STEP 2: USER IS LOGGED IN
                  // ====================================

                  <div>
                    {/* Logged-in User Details */}
                    <div className="mb-4 border-b border-gray-100 pb-4">
                      <p className="mb-1 text-xs text-gray-500">Welcome Back</p>

                      <h3 className="text-sm font-semibold text-[#7B1E35]">
                        {loggedInUser.name}
                      </h3>

                      <p className="mt-1 break-all text-xs text-gray-500">
                        {loggedInUser.email}
                      </p>
                    </div>
                    {/* 
                    {my order link} */}

                    {/* My Orders Link */}
                    <Link
                      to="/my-orders"
                      onClick={closeAccountMenu}
                      className="mb-3 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-rose-50 hover:text-[#7B1E35]"
                    >
                      <Package size={18} />
                      My Orders
                    </Link>

                    {/* Logout Button */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="w-full rounded-lg bg-[#7B1E35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5E1729] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoggingOut ? "Logging Out..." : "Logout"}
                    </button>

                    {/* Logout API Error */}
                    {logoutError && (
                      <p
                        role="alert"
                        className="mt-2 text-center text-xs text-red-500"
                      >
                        {logoutError}
                      </p>
                    )}
                  </div>
                ) : (
                  // ====================================
                  // STEP 3: USER IS NOT LOGGED IN
                  // ====================================

                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-[#7B1E35]">
                      My Account
                    </h3>

                    <p className="mb-4 text-xs text-gray-500">
                      Welcome to GIVA Jewellery
                    </p>

                    {/* Login Link */}
                    <Link
                      to="/login"
                      onClick={closeAccountMenu}
                      className="mb-3 block rounded-lg bg-[#7B1E35] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#5E1729]"
                    >
                      Login
                    </Link>

                    {/* Register Link */}
                    <Link
                      to="/register"
                      onClick={closeAccountMenu}
                      className="block rounded-lg border border-[#7B1E35] px-4 py-2.5 text-center text-sm font-semibold text-[#7B1E35] transition hover:bg-rose-50"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ====================================
              WISHLIST ICON
          ==================================== */}

          <Link to="/wishlist" aria-label="Wishlist" onClick={closeAccountMenu}>
            <Heart size={23} className="hover:text-[#7B1E35]" />
          </Link>

          {/* ====================================
              CART ICON
          ==================================== */}

          <Link
            to="/cart"
            aria-label="Cart"
            onClick={closeAccountMenu}
            className="relative flex items-center justify-center"
          >
            <ShoppingBag size={23} className="hover:text-[#7B1E35]" />

            {/* Cart quantity badge */}
            {totalQuantity > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8B2942] px-1 text-xs font-semibold text-white">
                {totalQuantity}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* ======================================
          DESKTOP CATEGORY NAVBAR
      ====================================== */}

      <nav className="hidden border-t border-gray-100 bg-[#FFF5F7] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-9 px-6 py-3">
          {/* Home */}
          <Link
            to="/"
            onClick={closeAccountMenu}
            className="text-sm font-medium text-gray-700 transition hover:text-[#7B1E35]"
          >
            Home
          </Link>

          {/* All Jewellery */}
          <Link
            to="/products"
            onClick={closeAccountMenu}
            className="text-sm font-medium text-gray-700 transition hover:text-[#7B1E35]"
          >
            All Jewellery
          </Link>

          {/* Dynamic Category Links */}
          {categories.map((category) => (
            <Link
              key={category}
              to={categoryLink(category)}
              onClick={closeAccountMenu}
              className="text-sm font-medium text-gray-700 transition hover:text-[#7B1E35]"
            >
              {category}
            </Link>
          ))}
        </div>
      </nav>

      {/* ======================================
          MOBILE SEARCH BAR
      ====================================== */}

      <form
        onSubmit={handleSearch}
        className="flex items-center border-t border-gray-100 px-4 py-3 lg:hidden"
      >
        <Search size={19} className="text-gray-500" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search jewellery..."
          className="ml-3 w-full text-sm outline-none"
        />
      </form>

      {/* ======================================
          MOBILE CATEGORY MENU
      ====================================== */}

      {menuOpen && (
        <nav className="absolute left-0 top-full z-50 w-full border-t border-gray-200 bg-white shadow-lg lg:hidden">
          <div className="flex flex-col px-6 py-4">
            {/* All Jewellery */}
            <Link
              to="/products"
              onClick={() => setMenuOpen(false)}
              className="border-b border-gray-100 py-3 text-sm font-medium"
            >
              All Jewellery
            </Link>

            {/* Dynamic Categories */}
            {categories.map((category) => (
              <Link
                key={category}
                to={categoryLink(category)}
                onClick={() => setMenuOpen(false)}
                className="border-b border-gray-100 py-3 text-sm font-medium text-gray-700"
              >
                {category}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
