import { ArrowDownUp, SlidersHorizontal } from "lucide-react";

const ShopSorting = ({ sortBy, setSortBy }) => {
  return (
    <div className="my-6 flex flex-col gap-4 rounded-2xl border border-rose-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">

      {/* Left Side - Collection Title */}
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-[#FFF1F4] p-3 text-[#8B2942]">
          <SlidersHorizontal size={20} />
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold text-[#7B1E35]">
            Shop Collection
          </h3>
          <p className="text-xs text-gray-500">
            Discover your perfect jewellery
          </p>
        </div>
      </div>

      {/* Right Side - Sorting Dropdown */}
      <div className="flex items-center gap-3">
        <ArrowDownUp
          size={18}
          className="shrink-0 text-[#8B2942]"
        />

        <label
          htmlFor="sort"
          className="whitespace-nowrap text-sm font-medium text-gray-700"
        >
          Sort By
        </label>

        <select
          id="sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="min-w-0 flex-1 cursor-pointer rounded-xl border border-rose-200 bg-[#FFF8FA] px-4 py-3 text-sm font-medium text-[#7B1E35] outline-none transition hover:border-[#8B2942] focus:border-[#8B2942] sm:flex-none"
        >
          <option value="default">Featured</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="nameAZ">Name: A to Z</option>
          <option value="nameZA">Name: Z to A</option>
        </select>
      </div>
    </div>
  );
};

export default ShopSorting;