import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,  // to close mobile menu
} from "lucide-react";

const categories = [
  "Rings",
  "Earrings",
  "Necklaces",
  "Pendants",
  "Bracelets",
  
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);  // menuopen - means  moilemenu open he ke close , initial close che
  const [search, setSearch] = useState(""); // user write in searchbar its stores 
  const navigate = useNavigate(); // without page reload to go on second page

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(   // this m,eans useree gold ring search kryu toh /product -product page parlai jse
        // search-url query parameter
        // encodeURIcomponent{} - search text ne url mate safe banave che
        //%20 - space batave che

        //
        `/products?search=${encodeURIComponent(search.trim())}`
      );
      setMenuOpen(false);
    }
  };

  const categoryLink = (category) =>  // category according url banave che
  // ex: categoryLink = rings // result : /products?category= rings
    `/products?category=${encodeURIComponent(category)}`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

        {/* sticky- scroll krti vakte navbar sticky rakhe che
        top-0 - screen upar rakhe che
        z-50 - navbar n bija elements upar rakhe che */}


      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        {/* mx-auto - xontenier ne center kre che */}
        {/* px-left-right */}
        {/* py- top and bottom */}

        

        {/* Mobile Menu */}
        <button // if user click the menu button !menuopen means menuopen false hoy toh true thse means open thase
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-gray-700 lg:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* GIVA Logo */}
        <Link    // search krya pachimobile menu close kri de che
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex flex-col items-center leading-none"
        >
          <span className="font-serif text-3xl tracking-[0.2em] text-[#7B1E35] md:text-4xl">
            GIVA
          </span>

          <span className="mt-1 text-[7px] tracking-[0.3em] text-gray-500">
            FINE JEWELLERY
          </span>
        </Link>

        {/* Desktop Search */}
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

        {/* Icons */}
        <div className="flex items-center gap-4 text-gray-700 md:gap-6">

          <Link to="/login" aria-label="Login">
            <UserRound
              size={23}
              className="hover:text-[#7B1E35]"
            />
          </Link>

          <Link to="/wishlist" aria-label="Wishlist">
            <Heart
              size={23}
              className="hover:text-[#7B1E35]"
            />
          </Link>

          <Link to="/cart" aria-label="Cart">
            <ShoppingBag
              size={23}
              className="hover:text-[#7B1E35]"
            />
          </Link>

        </div>
      </div>

      {/* Desktop Category Navbar */}
      <nav className="hidden border-t border-gray-100 bg-[#FFF5F7] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-9 px-6 py-3">

            <Link 
            to ="/"
            className="text-sm font-medium text-gray-700 transition hover:text-[#7B1E35]"
            >
            Home
            </Link>

          <Link
            to="/products"
            className="text-sm font-medium text-gray-700 transition hover:text-[#7B1E35]"
          >
            All Jewellery
          </Link>

          {categories.map((category) => (
            <Link
              key={category}
              to={categoryLink(category)}
              className="text-sm font-medium text-gray-700 transition hover:text-[#7B1E35]"
            >
              {category}
            </Link>
          ))}

        </div>
      </nav>

      {/* Mobile Search */}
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

      {/* Mobile Category Menu */}
      {menuOpen && (
        <nav className="absolute left-0 top-full z-50 w-full border-t border-gray-200 bg-white shadow-lg lg:hidden">

          <div className="flex flex-col px-6 py-4">

            <Link
              to="/products"
              onClick={() => setMenuOpen(false)}
              className="border-b border-gray-100 py-3 text-sm font-medium"
            >
              All Jewellery
            </Link>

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