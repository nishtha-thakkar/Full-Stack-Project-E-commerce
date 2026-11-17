import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../product/ProductCard";
import { useEffect } from "react";
import { fetchProducts } from "../product/productSlice";

const BestSellers = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.product
  );

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  // Step 1: Select one product from each unique category
  const uniqueCategories = []; // kai category select thai te remeber kre che
  const selectedProducts = [];  // selected product stores here

  products.forEach((product) => {
    const category = String(
      product.category?.name || product.category || ""
    ).toLowerCase().trim();

    if (
      category && // do not empty product category
      !uniqueCategories.includes(category) &&  // category previous select na thayeli hovi joiee
      selectedProducts.length < 6   // aa 3 condition true hoy toh product ne push kro 
    ) {
      uniqueCategories.push(category);
      selectedProducts.push(product);
    }
  });

  // Step 2: Get remaining products without duplicates
  const remainingProducts = products.filter(
    (product) =>
      !selectedProducts.some(
        (item) => item._id === product._id
      )
  );  // i have 5 product that remaining product are 3 so give me remaining product without repiting

  // Step 3: Display exactly 8 products if available
  const bestSellers = [
    ...selectedProducts,
    ...remainingProducts.slice(     //  sperad opeartor banene mix kre che
      0,
      Math.max(0, 8 - selectedProducts.length)
    ),
  ];

  return (
    <section className="w-full bg-white px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#8B2942] md:text-3xl">
            Our Bestsellers
          </h2>
        </div>

        {loading && (
          <p className="py-10 text-center text-gray-500">
            Loading products...
          </p>
        )}

        {error && (
          <p className="py-10 text-center text-red-500">
            {String(error)}
          </p>
        )}

        {!loading && !error && (
          bestSellers.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 md:gap-6">
              {bestSellers.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-gray-500">
              No products available.
            </p>
          )
        )}

      </div>
    </section>
  );
};

export default BestSellers;