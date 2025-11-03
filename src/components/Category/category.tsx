import { FlowerCard } from "../ui/CARD/flower-card.tsx";
import React from "react";

export const Category = ({ data }) => {
  return (
    <div className='flex flex-col'>
      {data?.map((category) => (
        <div className='flex flex-col items-center gap-4 pt-3'>
          <h2>{category.name}</h2>
          <div className='grid grid-cols-3 gap-6'>
            {category.products.map((product) => (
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
      ))}
    </div>
  );
};
