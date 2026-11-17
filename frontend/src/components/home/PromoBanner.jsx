import { Link } from "react-router-dom";

// Import Banner Image
import promoBanner from "../../../public/images/promo-banner/promo-banner.jpg";

const PromoBanner = () => {
  return (
    <section className="w-full bg-[#FFF5F7] py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        <div className="relative overflow-hidden rounded-2xl shadow-md">

          {/* Banner Image */}
          <img
            src={promoBanner}
            alt="Jewellery Promotional Banner"
            className="block h-auto w-full"
          />

          {/* Clickable Shop Now */}
          <Link
            to="/products"
            aria-label="Shop Jewellery Collection"
            className="absolute bottom-[19%] left-[65%] h-[12%] w-[20%]"
          />

        </div>
      </div>
    </section>
  );
};

export default PromoBanner;