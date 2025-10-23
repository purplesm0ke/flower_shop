import { api } from "../../instance.ts";

export const getFavourite = () => api.get("/favourite");
