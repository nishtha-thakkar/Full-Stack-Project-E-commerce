import React, { useState, useEffect } from "react";

import { X, ImagePlus } from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import { addProduct } from "../product/productSlice";

const AddProductForm = ({ onClose }) => {

  const dispatch = useDispatch();

  const { addLoading, addError } = useSelector(
    (state) => state.product
  );

  // Product form data

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    stock: ""
  });

  // Image state

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  // Input change handle karva

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  // Image select karva

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    setImage(file || null);

  };

  // Image preview banavva

  useEffect(() => {

    if (!image) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(image);

    setPreview(url);

    return () => URL.revokeObjectURL(url);

  }, [image]);

  // Form submit karva

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!image) {
      alert("Please select product image");
      return;
    }

    // Backend mate FormData banavvu

    const formData = new FormData();

    formData.append("name", form.name.trim());
    formData.append("price", form.price);
    formData.append("description", form.description);
    formData.append("category", form.category.trim());
    formData.append("stock", form.stock);
    formData.append("image", image);

    try {

      await dispatch(addProduct(formData)).unwrap();

      alert("Product added successfully");

      onClose();

    } catch (error) {

      console.log("Add product error:", error);

    }

  };

  // Common input styling

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#7B1E35]";

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

        {/* Form Header */}

        <div className="flex items-center justify-between border-b p-5">

          <h2 className="text-xl font-bold text-gray-800">
            Add New Product
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={addLoading}
            className="rounded-full p-2 hover:bg-gray-100"
          >

            <X size={22} />

          </button>

        </div>

        {/* Product Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-5"
        >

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
              placeholder="Enter product name"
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
              placeholder="Enter product description"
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
                placeholder="Enter price"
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
                placeholder="Enter stock"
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
              placeholder="Enter product category"
              className={inputClass}
              required
            />

          </div>

          {/* Product Image */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Product Image
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-rose-200 p-6 hover:bg-rose-50">

              {preview ? (

                <img
                  src={preview}
                  alt="Product preview"
                  className="h-40 w-40 rounded-lg object-contain"
                />

              ) : (

                <>

                  <ImagePlus
                    size={40}
                    className="text-[#7B1E35]"
                  />

                  <p className="mt-3 text-sm font-medium">
                    Click to upload image
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    JPG, JPEG, PNG
                  </p>

                </>

              )}

              <input
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleImageChange}
                className="sr-only"
                required
              />

            </label>

          </div>

          {/* Error Message */}

          {addError && (

            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {addError}
            </p>

          )}

          {/* Form Buttons */}

          <div className="flex flex-col gap-3 sm:flex-row">

            <button
              type="button"
              onClick={onClose}
              disabled={addLoading}
              className="flex-1 rounded-lg border border-gray-300 px-5 py-3 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={addLoading}
              className="flex-1 rounded-lg bg-[#7B1E35] px-5 py-3 font-medium text-white hover:bg-[#601729] disabled:opacity-50"
            >

              {addLoading
                ? "Adding Product..."
                : "Add Product"}

            </button>

          </div>

        </form>

      </div>

    </div>

  );
};

export default AddProductForm;