import { Camera, Heart, Mail } from "lucide-react";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="w-full bg-[#FFF5F7] text-gray-700 mt-16">

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">

        {/* Footer Columns */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-serif text-3xl tracking-[5px] text-[#8B2942]">
              ZIVA
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-600">
              Discover elegant jewellery designed to
              celebrate your special moments.
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex gap-4">
              <Camera size={22} />
              <Mail size={22} />
              <Heart size={22} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-[#8B2942]">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-[#8B2942]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#8B2942]">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#8B2942]">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#8B2942]">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 font-semibold text-[#8B2942]">
              Customer Service
            </h3>

            <ul className="space-y-3 text-sm">
              <li>Contact Us</li>
              <li>Shipping Policy</li>
              <li>Return Policy</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="mb-4 font-semibold text-[#8B2942]">
              Stay Connected
            </h3>

            <p className="mb-4 text-sm text-gray-600">
              Subscribe for jewellery updates and offers.
            </p>

            <div className="flex overflow-hidden rounded-md border border-gray-300 bg-white">
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email address"
                className="min-w-0 flex-1 px-3 py-3 text-sm outline-none"
              />

              <button
                type="button"
                disabled
                title="Newsletter subscription coming soon"
                className="bg-[#8B2942] px-4 text-sm text-white disabled:opacity-60"
              >
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 border-t border-[#E8CDD5] pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} GIVA Inspired Jewellery.
            All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;