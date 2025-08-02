import Link from 'next/link';
import React from 'react';
import { TransparentRightArrowButton, TransparentLeftArrowButton, TransparentButton, CartButton } from './shared/button';
import Image from 'next/image';

interface MarketCardProps {
  imageSrc: any;
  title: string;
  name: string;
  description: string;
  price: string;
}

const MarketCard: React.FC<MarketCardProps> = ({ imageSrc, name, price, title, description, }) => {
  return (
    <div className=' '>
{/* <<<<<<< HEAD
    <div className='w-[300px] h-[430px] px-3 border border-[#E5E5E5E5] bg-[#FFFFFF] rounded-2xl '>
         <div className='p-5 px-3 flex justify-center'>     
               <img src={imageSrc} alt="market-image" />
======= */}
    <div className='w-full md:w-[70%] sm:w-[30%] lg:w-[90%] h-auto border border-[#E5E5E5E5] bg-[#FFFFFF]  rounded-2xl '>
         <div className='py-2 flex justify-center rounded-t-[10px]'>     
               <Image src={imageSrc} alt="market-image" height={230} width={250} />
               {/* {imageSrc} */}
         </div>
         <div className='p-3 py-3 px-7 '>
         <div className='flex justify-between pb-2'>
            <p className='text-[#FF9F23] border-[#E5E5E5E5] border rounded-2xl font-semibold px-2 py-1'>{name}</p>
             <p className='text-deepWhite font-semibold'>{price}</p>
         </div>
         <div>
             <p className='font-bold text-[#333333] py-2'>{title}</p>
              <p className='font-normal text-sm font-sans pb-5 text-[#333333]'>{description}</p>
         </div>
         {/* buttons */}
         <div className='flex justify-between pb-10 '>
            <TransparentButton />
            <CartButton />
         </div>
         </div>
    </div>
    </div>
  )
}

export default MarketCard