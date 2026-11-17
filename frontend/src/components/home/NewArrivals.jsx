import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../product/productSlice";
import ProductCard from "../product/ProductCard";

const NewArrivals = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.product
  );

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  // Select the latest 4 products
  const newArrivals = [...products]  // only pendant ave che why
  // products - bakend mathi bdha products lve che
  //sort - last products pela gothve che
  // slice - first 4 product mathi 4 products selcet kre che
    .sort((a, b) => { 
      const dateA = new Date(a.createdAt || 0);  // crateAt date - date according new product first arrange kre che
      const dateB = new Date(b.createdAt || 0);

      return dateB - dateA;
    })
    .slice(0, 4); // first 4 products select kre che

//  const categories = ["rings", "earrings", "necklace", "pendant"];

// const selectedProducts = categories
//   .map((category) =>
//     products.find(
//       (product) =>
//         product.category?.toLowerCase() === category
//     )
//   )
//   .filter(Boolean);

// const remainingProducts = products.filter(
//   (product) =>
//     !selectedProducts.some(
//       (item) => item._id === product._id
//     )
// );

// const newArrivalProducts = [
//   ...selectedProducts,
//   ...remainingProducts.slice(0, 4 - selectedProducts.length),
// ];
  return (
    <section className="w-full bg-[#FFF8FA] px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#8B2942] md:text-3xl">
          Trending Pendants
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Discover Our Latest Pendant Collection
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500">
            Loading products...
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="text-center text-red-500">
            {String(error)}
          </p>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          newArrivals.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 md:gap-6">
              {newArrivals.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">
              No New Arrivals Available
            </p>
          )
        )}

      </div>
    </section>
  );
};

export default NewArrivals;