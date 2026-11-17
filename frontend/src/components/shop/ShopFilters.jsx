import { SlidersHorizontal } from "lucide-react";

const ShopFilters = ({
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
}) => {
  return (
    <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">

      {/* Price Filter Heading */}
      <div className="mb-5 flex items-center gap-3">
        <SlidersHorizontal
          size={20}
          className="text-[#8B2942]"
        />

        <h3 className="font-serif text-lg font-semibold text-[#7B1E35]">
          Filter by Price
        </h3>
      </div>

      {/* Minimum and Maximum Price */}
      <div className="grid grid-cols-2 gap-4">

        <div>
          <label className="mb-2 block text-sm text-gray-600">
            Min Price (₹)
          </label>

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            //customer input badile tyre state update kre che
            placeholder="0"
            className="w-full rounded-xl border border-rose-200 bg-[#FFF8FA] px-3 py-3 outline-none focus:border-[#8B2942]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-600">
            Max Price (₹)
          </label>

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Any"
            className="w-full rounded-xl border border-rose-200 bg-[#FFF8FA] px-3 py-3 outline-none focus:border-[#8B2942]"
          />
        </div>

      </div>
{/* reset price filter buttons */}

<button 
type="button"
onClick={() => {
    setMinPrice("");
    setMaxPrice("")
}}
className="mt-5 w-full rounded-xl border border-[#8B2942] bg-white px-5 py-3 text-sm font-semibold text-[#8B2942] transition duration-300 hover:bg-[#8B2942] hover:text-white"

>
    Reset Price Filters
</button>

{/* // react state update thai atle products farithi filter thase ane price limit dur thase */}

    </div>
  );
};

export default ShopFilters;