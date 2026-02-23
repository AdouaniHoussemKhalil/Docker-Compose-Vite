import api from "../../lib/axios";
import type { CreateProductDTO } from "../models/CreateProductDTO";
import type { ProductDTO } from "../models/ProductDTO";
import type { UpdateProductDTO } from "../models/UpdateProductDTO";

export const ProductServices = {
  getAll: async (): Promise<ProductDTO[]> => {
    const response = api.get<ProductDTO[]>("/products");
    return (await response).data;
  },
  getById: async (id: string): Promise<ProductDTO> => {
    const response = api.get<ProductDTO>(`/products/${id}`);
    return (await response).data;
  },
  delete: async (id: string): Promise<void> => {
    await api.delete<void>(`/products/${id}`);
  },
  create: async (request: CreateProductDTO): Promise<void> => {
    await api.post<void>("/products", request);
  },
  update: async (id: string, request: UpdateProductDTO): Promise<void> => {
    await api.put<void>(`/products/${id}`, request);
  },
};
