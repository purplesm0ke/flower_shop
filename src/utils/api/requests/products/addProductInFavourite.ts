import { api } from "../../instance.ts";

export const addProductInFavourite = (id) => api.post(`/favourite`, { id });
