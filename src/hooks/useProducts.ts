import { useMutation, useQuery } from "@tanstack/react-query";
import { ProductServices } from "../api/services/ProductServices";
import type { CreateProductDTO } from "../api/models/CreateProductDTO";
import type { UpdateProductDTO } from "../api/models/UpdateProductDTO";

export const useGetProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: () => ProductServices.getAll()
  });
};

export const useGetProductById = (id: string) => {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => ProductServices.getById(id),
    enabled: !!id,
  });
};

export const useCreateProduct = () => {
  return useMutation({
    mutationFn: (createProduct: CreateProductDTO) =>
      ProductServices.create(createProduct),
  });
};

export const useUpdateProduct = (id: string) => {
  return useMutation({
    mutationFn: (updateProduct: UpdateProductDTO) =>
      ProductServices.update(id, updateProduct),
  });
};

export const useDeleteProduct = (id: string) => {
  return useMutation({
    mutationFn: () => ProductServices.delete(id),
  });
};
