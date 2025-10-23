import { useParams } from "react-router";
import { CountCart } from "../../components/ui/count-cart.tsx";
import { Spinner } from "../../components/ui/spinner.tsx";
import React from "react";
import { useGetProductById } from "../../utils/api/hooks/useGetProductById.ts";

const FlowerCard = () => {
  const params = useParams();
  console.log("params", params);
  const { data, isPending } = useGetProductById(params.id);
  if (isPending) {
    return (
      <div className='flex h-[100vh] items-center justify-center'>
        <Spinner />
      </div>
    );
  }
  return (
    <div>
      <div className='flex flex-row items-start gap-9 pt-10'>
        <img src={data?.image} alt='' />
        <div className='flex flex-col items-start gap-6 pt-10'>
          <h1 className='font-serif text-[38px] font-medium uppercase'>"{data?.name}"</h1>
          <p className='text-[38px] font-medium text-green-600 uppercase'>{data?.price} ₽</p>
          <CountCart />
          <div className='flex flex-col items-start gap-4'>
            <p className='font-serif text-[18px] font-normal'>Состав</p>
            {data?.structure.map((elem) => (
              <div>{elem}</div>
            ))}
            <div className='flex flex-row gap-77'>
              <p className='font-serif text-[18px] font-normal'>Размер</p>
              <p>{data?.size}</p>
            </div>
            <div className='flex flex-row gap-77'>
              <p className='font-serif text-[18px] font-normal'>Доставка</p>
              <p>Бесплатно</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FlowerCard;
