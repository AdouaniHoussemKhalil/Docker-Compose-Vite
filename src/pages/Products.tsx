import { useState } from "react";
import {
  useCreateProduct,
  useDeleteProduct,
  useGetProducts,
  useUpdateProduct,
} from "../hooks/useProducts";
import type { ProductDTO } from "@/api/models/ProductDTO";
import { UpdateProductForm } from "@/components/UpdateProductForm";
import { AddProductForm } from "@/components/AddProductForm";
import { DeleteConfirmationModal } from "@/components/DeleteConfirmationModal";
import type { CreateProductDTO } from "@/api/models/CreateProductDTO";

export const Products = () => {
  const { data: products, isLoading } = useGetProducts();

  const [initialState, setInitialState] = useState({
    isDeleteModalOpen: false,
    isAddItemFormOpen: false,
    isUpdateItemFormOpen: false,
    selectedProduct: {} as ProductDTO,
  });

  const { mutate: create } = useCreateProduct();

  const { mutate: remove } = useDeleteProduct(
    initialState?.selectedProduct?.id ?? "",
  );

  const { mutate: update } = useUpdateProduct(
    initialState?.selectedProduct?.id ?? "",
  );

  const handleDeleteConfirmation = () => {
    remove();
    setInitialState({
      ...initialState,
      isDeleteModalOpen: false,
      selectedProduct: {} as ProductDTO,
    });
  };

  const handleEditClick = (product: ProductDTO) => {
    setInitialState({
      ...initialState,
      isUpdateItemFormOpen: true,
      selectedProduct: product,
    });
  };

  const handleConfirmUpdate = (updated: {
    id: string;
    name: string;
    price: number;
  }) => {
    console.log("Updated product:", updated);
    update({ id: updated.id, name: updated.name, price: updated.price });
    setInitialState({
      ...initialState,
      isUpdateItemFormOpen: false,
      selectedProduct: {} as ProductDTO,
    });
  };

  const handleAddProduct = (product: { name: string; price: number }) => {
    console.log("Adding product:", product);
    create({ name: product.name, price: product.price } as CreateProductDTO);
    setInitialState({ ...initialState, isAddItemFormOpen: false });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + Add Button */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Products</h1>

          <button
            onClick={() =>
              setInitialState({ ...initialState, isAddItemFormOpen: true })
            }
            className="bg-blue-600 hover:bg-blue-500 transition px-5 py-2 rounded-lg font-medium shadow-lg"
          >
            + Add Product
          </button>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8">
          {isLoading ? (
            <div className="space-y-4">
              <div className="h-4 bg-gray-800 rounded animate-pulse" />
              <div className="h-4 bg-gray-800 rounded animate-pulse" />
              <div className="h-4 bg-gray-800 rounded animate-pulse" />
            </div>
          ) : products && products.length > 0 ? (
            <table className="w-full border-collapse">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-800">
                  <th className="pb-4">Product</th>
                  <th className="pb-4 text-right">Price</th>
                  <th className="pb-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-800 hover:bg-gray-800 transition"
                  >
                    <td className="py-4 font-medium">{item.name}</td>

                    <td className="py-4 text-right">
                      {item.price.toFixed(2)} €
                    </td>

                    {/* Actions */}
                    <td className="py-4 text-right space-x-2">
                      <button
                        onClick={() => handleEditClick(item)}
                        className="bg-yellow-600 hover:bg-yellow-500 px-3 py-1 rounded-md text-sm transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          setInitialState({
                            ...initialState,
                            isDeleteModalOpen: true,
                            selectedProduct: item,
                          })
                        }
                        className="bg-red-600 hover:bg-red-500 px-3 py-1 rounded-md text-sm transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-500 py-10">
              No products found.
            </p>
          )}
        </div>
      </div>
      <DeleteConfirmationModal
        open={initialState.isDeleteModalOpen}
        onConfirm={handleDeleteConfirmation}
        onClose={() =>
          setInitialState({
            ...initialState,
            isDeleteModalOpen: false,
          })
        }
      />

      <AddProductForm
        open={initialState.isAddItemFormOpen}
        onConfirm={handleAddProduct}
        onClose={() =>
          setInitialState({ ...initialState, isAddItemFormOpen: false })
        }
      />

      <UpdateProductForm
        open={initialState.isUpdateItemFormOpen}
        product={initialState.selectedProduct}
        onConfirm={handleConfirmUpdate}
        onClose={() =>
          setInitialState({ ...initialState, isUpdateItemFormOpen: false })
        }
      />
    </div>
  );
};
