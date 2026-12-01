import React, { useEffect, useState } from "react";

import {
  Plus,
  Search,
  Pencil,
  Trash2
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import { fetchProducts } from "../product/productSlice";
import AddProductForm from "./AddProductForm";
import EditProductForm from "./EditProductForm";
import DeleteProductModal from "./DeleteProductModal";

const AdminProducts = () => {

  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const[showAddForm , setShowAddForm] = useState(false);
  const[selectedProduct , setSelectedProduct] = useState(null);
  const[productToDelete , setProductToDelete] = useState(null);

  // Redux mathi products melavva

  const {
    products = [],
    loading,
    error
  } = useSelector((state) => state.product);

  // Page open thay tyare products fetch karva

  useEffect(() => {

    dispatch(fetchProducts());

  }, [dispatch]);

  // Product search functionality

  const filteredProducts = products.filter(
    (product) =>
      product.name?.toLowerCase().includes(
        search.toLowerCase()
      )
  );

  return (

    <div className="space-y-6">

      {/* Page Heading */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h1 className="text-2xl font-bold text-gray-800">
            Product Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your jewellery products
          </p>

        </div>

        <button 
        onClick={() => setShowAddForm(true)}
        className="flex items-center justify-center gap-2 rounded-lg bg-[#7B1E35] px-5 py-3 text-white hover:bg-[#601729]">

          <Plus size={20} />

          Add Product

        </button>

      </div>

      {/* Search Bar */}

      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">

        <Search size={20} className="text-gray-400" />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full outline-none"
        />

      </div>

      {/* Total Products */}

      <p className="text-sm text-gray-500">
        Total Products: {filteredProducts.length}
      </p>

      {/* Loading */}

      {loading && (
        <p className="text-center text-gray-500">
          Loading products...
        </p>
      )}

      {/* Error */}

      {error && (
        <p className="text-red-500">
          {error}
        </p>
      )}

      {/* Products Table */}

      <div className="overflow-hidden rounded-xl border border-rose-100 bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="bg-rose-50 text-gray-600">

              <tr>

                <th className="p-4">Product</th>

                <th className="p-4">Category</th>

                <th className="p-4">Price</th>

                <th className="p-4">Stock</th>

                <th className="p-4">Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredProducts.map((product) => (

                <tr
                  key={product._id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >

                  <td className="p-4 font-medium">
                    {product.name}
                  </td>

                  <td className="p-4">
                    {product.category}
                  </td>

                  <td className="p-4">
                    ₹{product.price}
                  </td>

                  <td className="p-4">
                    {product.stock}
                  </td>

                  <td className="p-4">

                    <div className="flex items-center gap-3">

                      {/* Edit Button */}

                      <button
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                        onClick={() => setSelectedProduct(product)}
                        title="Edit Product"
                      >
                        <Pencil size={18} />
                      </button>

                      {/* Delete Button */}

                      <button
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        onClick = {() => setProductToDelete(product)}
                        title="Delete Product"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {!loading && filteredProducts.length === 0 && (

                <tr>

                  <td
                    colSpan={5}
                    className="p-8 text-center text-gray-500"
                  >
                    No products found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {showAddForm &&(
        <AddProductForm onClose={() => setShowAddForm(false)} />
      )}

      {/* //{Edit product popup form} */}

      {selectedProduct && (
        <EditProductForm
        key = {selectedProduct._id}
        product = {selectedProduct}
        onClose = {() => setSelectedProduct(null)}
        />
      )}

      {/* {delete product popup} */}

      {productToDelete && (
        <DeleteProductModal
          product={productToDelete}
          onClose={() => setProductToDelete(null)}
        />
      )}

    </div>

  );
};

export default AdminProducts;