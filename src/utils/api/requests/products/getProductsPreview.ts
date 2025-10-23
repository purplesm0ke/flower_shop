import { api } from "../../instance.ts";

export const getProductsPreview = () => api.get("/products/preview");
