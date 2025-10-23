import { useQuery } from "@tanstack/react-query";
import { getProductsPreview } from "../requests/products/getProductsPreview.ts";

export const useGetProductsPreview = () => {
  return useQuery({
    queryKey: ["preview"],
    queryFn: () => getProductsPreview().then((res) => res.data),
  });
};
