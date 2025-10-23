import { api } from "../../instance.ts";

export const getProductById = (id) => api.get(`/products/${id}`);
