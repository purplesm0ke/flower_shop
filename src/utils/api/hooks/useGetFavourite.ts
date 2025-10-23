import { useQuery } from "@tanstack/react-query";
import { getFavourite } from "../requests/products/getFavourite.ts";

export const useGetFavourite = () => {
  return useQuery({
    queryKey: ["favourite"],
    queryFn: () => getFavourite().then((res) => res.data),
  });
};
