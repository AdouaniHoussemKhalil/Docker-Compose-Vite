import type { ProductDTO } from "@/api/models/ProductDTO";
import React, { useState, useEffect } from "react";


interface UpdateProductFormProps {
  open: boolean;
  product: ProductDTO | null;
  onConfirm: (updatedProduct: { id: string; name: string; price: number }) => void;
  onClose: () => void;
}

export const UpdateProductForm: React.FC<UpdateProductFormProps> = ({
  open,
  product,
  onConfirm,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price?.toString());
    }
  }, [product]);

  if (!open || !product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;
    onConfirm({ id: product.id, name, price: parseFloat(price) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-gray-900 rounded-xl shadow-xl p-6 w-full max-w-md text-white">
        <h2 className="text-xl font-semibold mb-4">Update Product</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-1">Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Price (€)</label>
            <input
              type="number"
              step="0.01"
              className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md bg-gray-700 hover:bg-gray-600 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-green-600 hover:bg-green-500 transition"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
