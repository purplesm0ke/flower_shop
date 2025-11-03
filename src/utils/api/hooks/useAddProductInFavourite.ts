import { useMutation } from "@tanstack/react-query";
import { addProductInFavourite } from "../requests/products/addProductInFavourite.ts";

export const useAddProductInFavourite = () => {
  return useMutation({
    mutationKey: ["favourite"],
    mutationFn: (productId) => addProductInFavourite(productId),
  });
};
