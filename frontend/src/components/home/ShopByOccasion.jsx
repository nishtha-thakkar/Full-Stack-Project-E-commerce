import { Link } from "react-router-dom";

// Images from public folder
const festiveImg = "/images/rings/ring-4.jpg";
const everydayImg = "/images/pendent/p-6.jpg";
const giftingImg = "/images/bracelets/bracelet-1.jpg";

// Occasion Data
const occasions = [
  {
    id: 1,
    name: "Festive",
    image: festiveImg,
  },
  {
    id: 2,
    name: "Everyday",
    image: everydayImg,
  },
  {
    id: 3,
    name: "Gifting",
    image: giftingImg,
  },
];

const ShopByOccasion = () => {
  return (
    <section className="w-full bg-white px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#8B2942] md:text-3xl">
            Shop By Occasion
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Find the perfect jewellery for every moment
          </p>
        </div>

        {/* Occasion Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {occasions.map((occasion) => (
            <Link
              key={occasion.id}
              to="/products"
              className="group overflow-hidden rounded-xl bg-[#FFF5F7] shadow-sm transition hover:shadow-lg"
            >

              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={occasion.image}
                  alt={`${occasion.name} Jewellery`}
                  className="h-72 w-full object-cover transition-transform duration-300 group-hover:scale-105 md:h-96"
                />
              </div>

              {/* Content */}
              <div className="p-4 text-center">
                <h3 className="font-serif text-xl font-semibold text-[#8B2942]">
                  {occasion.name} Jewellery
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  Explore Collection
                </p>
              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ShopByOccasion;