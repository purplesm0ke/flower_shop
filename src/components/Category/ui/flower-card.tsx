import { Card, CardContent, CardFooter } from "../../ui/card.tsx";
import React from "react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../../ui/hover-card.tsx";
import { Link } from "react-router";
import { CountCart } from "../../ui/count-cart.tsx";

interface FlowerCardProps {
  title: string;
  price: number;
  image: string;
  parts: string[];
  id: string;
}

export const FlowerCard = ({ image, price, title, parts, id }: FlowerCardProps) => {
  return (
    <HoverCard>
      <Link to={`/products/${id}`}>
        <HoverCardTrigger asChild className='h-full'>
          <Card className='flex w-full max-w-xl flex-col justify-between'>
            <CardContent>
              <img src={image} alt={title} />
            </CardContent>
            <CardFooter className='flex flex-col gap-2'>
              <span>{price} ₽</span>
              <span>{title}</span>
            </CardFooter>
          </Card>
        </HoverCardTrigger>
      </Link>
      <HoverCardContent className='w-80 p-0'>
        <div className='pb-6'></div>
        <div className='flex flex-col justify-between gap-4'>
          <div className='flex w-full flex-col items-start gap-2 bg-green-500'>
            {parts?.map((part) => (
              <p className='text-sm text-white'>{part}</p>
            ))}
          </div>
          <div className='pb-4'>
            <CountCart />
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};
