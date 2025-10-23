import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../requests/products/getProductById.ts";

export const useGetProductById = (id) => {
  return useQuery({
    queryKey: ["productCard"],
    queryFn: () => getProductById(id).then((res) => res.data),
  });
};
