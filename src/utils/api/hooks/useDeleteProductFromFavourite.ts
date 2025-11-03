import { useMutation } from "@tanstack/react-query";
import { deleteProductFromFavourite } from "../requests/products/deleteProductFromFavourite.ts";

export const useDeleteProductFromFavourite = () => {
  return useMutation({
    mutationKey: ["favourite"],
    mutationFn: (productId) => deleteProductFromFavourite(productId),
  });
};
