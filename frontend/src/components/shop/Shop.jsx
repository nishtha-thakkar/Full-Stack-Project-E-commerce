import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { fetchProducts } from "../product/productSlice";
import ProductCard from "../product/ProductCard";
import ShopSorting from "./ShopSorting";
import ShopFilters from "./ShopFilters";

const Shop = () => {
  const dispatch = useDispatch();
  const [sortBy , setSortBy] = useState("default"); // in shopsorting mathi ave che
  const[minPrice , setMinPrice]= useState(""); // come from shopfilters
  const[maxPrice , setMaxPrice] = useState(""); // come from shopfilters

  const { products, loading, error } = useSelector( // object destructuring
    (state) => state.product
  );

  const [searchParams] = useSearchParams(); // useSearchParams -to connect navbar and shop page

  const search = searchParams.get("search"); // user navbar ma serach kre ee produc dekhai next step filtering the product krsu

  // if user search rings so it  mekes new url http://localhost:5173/products?search=Ring

  const category = searchParams.get("category");

  useEffect(() => {
    if (products.length === 0 && !loading && !error) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length, loading, error]);

  // Navbar category names -> Database category names
  const categoryMap = {
    rings: "ring",
    earrings: "earrings",
    necklaces: "necklace",
    pendants: "pendant",
    bracelets: "bracelet",
  };

  // Filter products by selected category
  //   const filteredProducts = products.filter((product) => {
  //     if (!category || category.toLowerCase() === "all") {
  //       return true;
  //     }

  //     const selectedCategory = category.trim().toLowerCase();

  //     const productCategory = String(
  //       product.category || ""
  //     ).trim().toLowerCase();  // product that come in backade this line reads the code

  //     const expectedCategory =
  //       categoryMap[selectedCategory] || selectedCategory;

  // ex : selectedcategory - rings
  //categorymap[rings]
  // expectedcategory = ring

  // Match singular and plural category names
  //     return (
  //       productCategory === expectedCategory ||
  //       productCategory === selectedCategory ||
  //       productCategory === `${expectedCategory}s`
  //     );
  //   });   - serach pachi aa code delete kri ne new code lakhvano

  const filteredProducts = products.filter((product) => {
    const selectedCategory = category?.trim().toLowerCase();

    const productCategory = String(
      product.category || ""
    ).trim().toLowerCase(); // to read category product that comes into bakend

    const expectedCategory =
      categoryMap[selectedCategory] || selectedCategory;

    const matchesCategory =
      !selectedCategory || // user did not select category
      selectedCategory === "all" || // user selected all jewellery
      productCategory === expectedCategory || //database category matchd with mapping
      productCategory === selectedCategory || // both categories name are same
      productCategory === `${expectedCategory}s`; // singular ne name ne last ma s lagavi ne match kre che

    const searchText = search?.trim().toLowerCase();
    // navbar search bar ma user ee lakhelu text ready kre che
    // if user write sliver so searchtext - sliver

    const productName = String( // here to readproduct name
      // if product.name in bakend -    Sliver Diamond Ring
      // toh - productName= sliverdiamond ring
      product.name || ""
    ).toLowerCase();

    // NEW: product name ne separate words ma divide karse
    // ex: "silver diamond ring" -> ["silver", "diamond", "ring"]
    const searchWords = productName.split(/\s+/);

    // NEW: search text na alag alag words banavse
    // ex: "silver ring" -> ["silver", "ring"]
    const searchTerms = searchText
      ? searchText.split(/\s+/)
      : [];

    // NEW: word ne singular form ma convert karva mate
    const normalizeWord = (word) => {
      // earrings ne earring ane rings ne ring banavse
      if (word.endsWith("s") && word.length > 1) {
        return word.slice(0, -1);
      }

      return word;
    };

    const matchesSearch =
      !searchText ||
      searchTerms.every((term) => {
        const normalizedSearch = normalizeWord(term);

        return searchWords.some((word) => {
          const normalizedWord = normalizeWord(word);

          // exact word match karse
          // ex: ring === ring -> true
          // ex: earring === ring -> false
          return normalizedWord === normalizedSearch;
        });
      });

    // productName.includes(searchText);
    // here 2 conditions are check
    // 1. !searchText - user did not search anything , every products name pass the condition
    //2.includes - check product name ma search text che ke nai

    // NEW: every() - search na badha words match thava joie
    // NEW: some() - product name ma koi ek word match thavo joie

// price filtering logic - come from shopfilters

const productPrice = Number(product.price);

const matchesMinPrice = minPrice === "" || productPrice >= Number(minPrice)

const matchesMaxPrice = maxPrice === ""|| productPrice <= Number(maxPrice)



    return (matchesCategory && 
            matchesSearch   &&
            matchesMinPrice &&
            matchesMaxPrice

    );
  });

// Sorting Logic - filtered products ne order ma gothavse

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    // [...filteredProducts] - original array change na thay
    // sort() - products ne selected option pramane arrange kre

    const priceA = Number(a.price) || 0;
    const priceB = Number(b.price) || 0;

    switch (sortBy) {
      case "priceLow":
        return priceA - priceB; // Low to High

      case "priceHigh":
        return priceB - priceA; // High to Low

      case "nameAZ":
        return String(a.name || "").localeCompare(
          //localcompare - string method - to compare two string according alphabetical order
          String(b.name || "")
        ); // A to Z

      case "nameZA":
        return String(b.name || "").localeCompare(
          String(a.name || "")
        ); // Z to A

      default:
        return 0; // Original Order
    }
  });

  // bne condition true hovi joiee

  // aa code mostly 2 items check kre che
  //1. // category filtering - if user select the ring , shows the ring to user
  //2. search filtering - user search sliver , to show sliver products to user

  // aa 3 mathi koi condition sachi thase toh product filter mainclude thase

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">

      {/* <h1 className="text-center font-serif text-3xl font-bold text-[#8B2942]">
        {category ? `Shop ${category}` : "Shop All Jewellery"}
      </h1> */}

      <h1 className="text-center font-serif text-3xl font-bold text-[#8B2942]">
        {search
          ? `Search Results for "${search}"`
          : category
          ? `Shop ${category}`
          : "Shop All Jewellery"
        }
      </h1>

      <p className="mt-2 text-center text-gray-600">
        Explore Our Beautiful Jewellery Collection
      </p>

      {!loading && !error && (
        <p className="mt-6 text-sm text-gray-600">
          Showing {filteredProducts.length} Products
        </p>
      )}
       {/* // parent componene od shopsorting and pass the props in shopsorting */}
      <ShopSorting
      sortBy={sortBy}
      setSortBy={setSortBy}
      />  

      <ShopFilters
      minPrice={minPrice}
      setMinPrice={setMinPrice}
      maxPrice={maxPrice}
      setMaxPrice={setMaxPrice}
      />


      {loading && (
        <p className="mt-8 text-center">
          Loading products...
        </p>
      )}

      {error && (
        <p className="mt-8 text-center text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <p className="mt-12 text-center text-gray-500">
          {search
            ? `No products found for "${search}".`
            : "No products found in this category."
          }
        </p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      )}

    </section>
  );
};

export default Shop;