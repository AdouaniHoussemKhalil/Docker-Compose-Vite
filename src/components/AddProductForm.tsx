import React, { useState } from "react";

interface AddProductFormProps {
  open: boolean;
  onConfirm: (product: { name: string; price: number }) => void;
  onClose: () => void;
}

export const AddProductForm: React.FC<AddProductFormProps> = ({
  open,
  onConfirm,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;
    onConfirm({ name, price: parseFloat(price) });
    setName("");
    setPrice("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-gray-900 rounded-xl shadow-xl p-6 w-full max-w-md text-white">
        <h2 className="text-xl font-semibold mb-4">Add New Product</h2>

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
              className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 transition"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
