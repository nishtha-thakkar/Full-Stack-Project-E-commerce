import React, { useState } from "react";

import { X } from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import { updateProduct } from "../product/productSlice";

const EditProductForm = ({ product, onClose }) => {

  const dispatch = useDispatch();

  const { updateLoading, updateError } = useSelector(
    (state) => state.product
  );

  // Existing product ni details form ma lavva

  const [form, setForm] = useState({
    name: product.name ?? "",
    price: product.price ?? "",
    description: product.description ?? "",
    category: product.category ?? "",
    stock: product.stock ?? ""
  });

  // Input change handle karva

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  // Product update karva

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await dispatch(
        updateProduct({
          id: product._id,
          productData: {
            ...form,
            name: form.name.trim(),
            category: form.category.trim(),
            price: Number(form.price),
            stock: Number(form.stock)
          }
        })
      ).unwrap();

      alert("Product updated successfully");

      onClose();

    } catch (error) {

      console.log("Update product error:", error);

    }

  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#7B1E35]";

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

        {/* Form Header */}

        <div className="flex items-center justify-between border-b p-5">

          <h2 className="text-xl font-bold text-gray-800">
            Edit Product
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={updateLoading}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            <X size={22} />
          </button>

        </div>

        {/* Edit Product Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-5"
        >

          {/* Existing Product Image */}

          <div className="flex justify-center">

            <img
              src={product.image}
              alt={product.name}
              className="h-32 w-32 rounded-xl border object-contain"
            />

          </div>

          {/* Product Name */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className={inputClass}
              required
            />

          </div>

          {/* Description */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className={inputClass}
              required
            />

          </div>

          {/* Price and Stock */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div>

              <label className="mb-2 block text-sm font-medium">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                min="1"
                step="0.01"
                className={inputClass}
                required
              />

            </div>

            <div>

              <label className="mb-2 block text-sm font-medium">
                Stock
              </label>

              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                min="0"
                step="1"
                className={inputClass}
                required
              />

            </div>

          </div>

          {/* Category */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Category
            </label>

            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              className={inputClass}
              required
            />

          </div>

          {/* Error Message */}

          {updateError && (

            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {updateError}
            </p>

          )}

          {/* Form Buttons */}

          <div className="flex flex-col gap-3 sm:flex-row">

            <button
              type="button"
              onClick={onClose}
              disabled={updateLoading}
              className="flex-1 rounded-lg border border-gray-300 px-5 py-3 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={updateLoading}
              className="flex-1 rounded-lg bg-[#7B1E35] px-5 py-3 font-medium text-white hover:bg-[#601729] disabled:opacity-50"
            >

              {updateLoading
                ? "Updating Product..."
                : "Update Product"}

            </button>

          </div>

        </form>

      </div>

    </div>

  );

};

export default EditProductForm;