import { api } from "../../instance.ts";

export const deleteProductFromFavourite = (id) => api.delete(`/favourite/${id}`);
