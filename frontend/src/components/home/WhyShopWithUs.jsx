import {
  Truck,
  ShieldCheck,
  Gift,
  Headphones,
} from "lucide-react";

const benefits = [
  {
    id: 1,
    icon: Truck,
    title: "Fast Delivery",
    description: "Convenient delivery to your doorstep",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Shop with confidence and security",
  },
  {
    id: 3,
    icon: Gift,
    title: "Beautiful Gifting",
    description: "Make every occasion special",
  },
  {
    id: 4,
    icon: Headphones,
    title: "Customer Support",
    description: "We're here to help you",
  },
];

const WhyShopWithUs = () => {
  return (
    <section className="w-full bg-[#FFF5F7] px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#8B2942] md:text-3xl">
            Why Shop With Us?
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            A beautiful shopping experience awaits you
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">

          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.id}
                className="flex flex-col items-center rounded-xl bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >

                {/* Icon */}
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F3]">
                  <Icon   // select krelo icon showthai che
                    size={30}
                    className="text-[#8B2942]"
                  />
                </div>

                {/* Title */}
                <h3 className="font-serif text-base font-semibold text-[#8B2942] md:text-lg">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-xs leading-5 text-gray-500 md:text-sm">
                  {benefit.description}
                </p>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

// translayte -y-1 - hover krtacard upar jse 

export default WhyShopWithUs;