import "./App.css";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline, IoFlowerOutline } from "react-icons/io5";
import { SearchInput } from "./components/SearchInput/SearchInput.tsx";
import { LuFlower } from "react-icons/lu";
import { RiFlowerLine } from "react-icons/ri";
import { PiFlowerLotusLight } from "react-icons/pi";
import { Category } from "./components/Category/category.tsx";
import { Spinner } from "./components/ui/spinner.tsx";
import { useGetProductsPreview } from "./utils/api/hooks/useGetProductsPreview.ts";
import { Link } from "react-router";
import { FaHeart } from "react-icons/fa";
import { FavouriteButton } from "./components/FavouriteButton/favourite-button.tsx";
import React from "react";

function App() {
  const { data, isPending } = useGetProductsPreview();

  if (isPending) {
    return (
      <div className='flex h-[100vh] items-center justify-center'>
        <Spinner />
      </div>
    );
  }

  console.log("here");

  console.log(data);
  return (
    <>
      <div>
        <div className='MAIN flex items-start gap-30 p-20'>
          <div className='CATEGORIES flex flex-col gap-9'>
            <img src='src/assets/frame_6.png' alt='' />
            <h1 className='font-serif text-3xl text-pink-500'>Категории</h1>
            <div className='flex flex-col justify-start gap-3'>
              <div className='flex flex-row items-center gap-3'>
                <IoFlowerOutline className='season_pass' />
                Сезонное предложение
              </div>
              <div className='flex flex-row items-center gap-3'>
                <LuFlower className='categoryIcon' />
                Хит продаж
              </div>
              <div className='flex flex-row items-center gap-3'>
                <RiFlowerLine className='categoryIcon' />
                Со скидкой
              </div>
              <div className='flex flex-row items-center gap-3'>
                <PiFlowerLotusLight className='categoryIcon' />
                Все категории
              </div>
            </div>
          </div>
          <div>
            <div className='ICONS flex items-center justify-center gap-4 pt-3'>
              <SearchInput />
              <Link to={`/favourite`}>
                <FaHeart className='text-red-500' />
              </Link>
              <IoCartOutline className='IoCartOutline text-green-600' />
            </div>
            <Category data={data} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
