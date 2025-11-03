import { Spinner } from "../../components/ui/spinner.tsx";
import { useGetFavourite } from "../../utils/api/hooks/useGetFavourite.ts";
import { FlowerCard } from "../../components/ui/CARD/flower-card.tsx";
import React from "react";

export const Favourite = () => {
  const { data, isPending } = useGetFavourite();

  if (isPending) {
    return (
      <div className='flex h-[100vh] items-center justify-center'>
        <Spinner />
      </div>
    );
  }
  console.log("dat", data);
  return (
    <div>
      <h1>Избранное</h1>
      <div className='grid max-w-[800px] grid-cols-3 gap-6'>
        {data.map((product) => (
          <FlowerCard
            image={product.image}
            price={product.price}
            title={product.title}
            parts={product.parts}
            id={product.id}
            isFavourite={product?.isFavourite}
          />
        ))}
      </div>
    </div>
  );
};
