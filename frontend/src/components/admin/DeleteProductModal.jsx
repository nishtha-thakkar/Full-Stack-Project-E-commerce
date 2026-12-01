import React, { useState } from "react";
import { Trash2, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct } from "../product/productSlice";

const DeleteProductModal = ({ product, onClose }) => {

  const dispatch = useDispatch();

  const { deleteLoading } = useSelector(
    (state) => state.product
  );

  const [error, setError] = useState(null);

  // Product delete karva

  const handleDelete = async () => {

    setError(null);

    try {

      await dispatch(
        deleteProduct(product._id)
      ).unwrap();

      alert("Product deleted successfully");

      onClose();

    } catch (error) {

      setError(
        typeof error === "string"
          ? error
          : error?.message || "Failed to delete product"
      );

    }

  };

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        {/* Close Button */}

        <button
          onClick={onClose}
          disabled={deleteLoading}
          className="absolute right-4 top-4 rounded-full p-2 hover:bg-gray-100"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Delete Icon */}

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">

          <Trash2
            size={30}
            className="text-red-600"
          />

        </div>

        {/* Heading */}

        <h2 className="mt-4 text-center text-xl font-bold">
          Delete Product?
        </h2>

        <p className="mt-2 text-center text-sm text-gray-500">

          Are you sure you want to delete this product?
          This action cannot be undone.

        </p>

        {/* Product Details */}

        <div className="my-5 flex items-center gap-4 rounded-xl bg-gray-50 p-3">

          <img
            src={product.image}
            alt={product.name}
            className="h-16 w-16 rounded-lg object-contain"
          />

          <div>

            <h3 className="font-semibold">
              {product.name}
            </h3>

            <p className="text-sm text-gray-500">
              ₹{product.price}
            </p>

          </div>

        </div>

        {/* Error Message */}

        {error && (

          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>

        )}

        {/* Action Buttons */}

        <div className="flex gap-3">

          {/* Cancel Button */}

          <button
            onClick={onClose}
            disabled={deleteLoading}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 hover:bg-gray-100"
          >
            Cancel
          </button>

          {/* Delete Product Button with Trash Icon */}

          <button
            onClick={handleDelete}
            disabled={deleteLoading}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >

            <Trash2 size={18} />

            {deleteLoading
              ? "Deleting..."
              : "Delete Product"}

          </button>

        </div>

      </div>

    </div>

  );

};

export default DeleteProductModal;