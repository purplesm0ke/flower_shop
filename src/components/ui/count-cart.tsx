import { Button } from "./button.tsx";
import { Input } from "./input.tsx";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import { useState } from "react";

export const CountCart = () => {
  const [value, setValue] = useState<number>(0);
  return (
    <div className='flex flex-row gap-8'>
      <div className='flex'>
        <Button
          className='plus'
          variant='outline'
          onClick={() => {
            setValue(value + 1);
          }}
        >
          <FaPlus className='text-green-600' />
        </Button>
        <Input value={value} className='w-[50px] text-center' type='text' disabled />
        <Button
          className='minus'
          variant='outline'
          onClick={() => {
            if (value < 1) {
              return;
            } else {
              setValue(value - 1);
            }
          }}
        >
          <FaMinus className='text-green-600' />
        </Button>
      </div>
      <Button variant='default' size='default' className='bg-green-600'>
        В корзину
      </Button>
    </div>
  );
};
