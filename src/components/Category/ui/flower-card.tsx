import {Card, CardContent, CardFooter} from "./card.tsx";
import React from "react";

interface FlowerCardProps {
    title: string;
    price: number;
    image: string;
}


export const FlowerCard = ({image, price, title}: FlowerCardProps) => {
    return (
        <Card className="w-full max-w-xl flex flex-col justify-between">
            <CardContent>
                <img src={image} alt={title}/>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                <span>{price} ₽</span>
                <span>{title}</span>
            </CardFooter>
        </Card>
    )
}