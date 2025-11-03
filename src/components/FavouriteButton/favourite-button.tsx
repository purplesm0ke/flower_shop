import { FaRegHeart } from "react-icons/fa";
import React, { useState } from "react";
import { Button } from "../ui/button.tsx";
import { FaHeart } from "react-icons/fa";
import { useAddProductInFavourite } from "../../utils/api/hooks/useAddProductInFavourite.ts";
import { useDeleteProductFromFavourite } from "../../utils/api/hooks/useDeleteProductFromFavourite.ts";

export const FavouriteButton = ({ initialState, id }) => {
  const [isFavourite, setIsFavourite] = useState(initialState);
  const mutation = useAddProductInFavourite();
  const del = useDeleteProductFromFavourite();

  return (
    <Button
      size='icon'
      variant='ghost'
      onClick={(event) => {
        event.preventDefault();
        setIsFavourite((prev) => !prev);
        if (!isFavourite) {
          mutation.mutate(id);
        }
        if (isFavourite) {
          del.mutate(id);
        }
      }}
    >
      {isFavourite ? (
        <FaHeart className='FaHeart text-red-500' />
      ) : (
        <FaRegHeart className='FaRegHeart text-red-500' />
      )}
    </Button>
  );
};
