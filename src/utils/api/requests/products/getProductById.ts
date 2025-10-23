import { api } from "../../instance.ts";

export const getProductsById = () => api.get(`/products/${params.id}`);
