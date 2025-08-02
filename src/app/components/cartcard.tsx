import React from 'react'
import { BlueAdd, Blueremove, RemoveButton } from '../components/shared/button';
import { Add, Remove, } from '../assets/icons';
import Image from 'next/image';


interface CartCardProps {


    imageSrc: any;
    title: string;
    name: string;
    description: string;
    price: string
  }

const CartCard : React.FC<CartCardProps> = ({ imageSrc  , title, name, description,price }) => {

  return (
    <div className='bg-[#FFFFFF] p-3 px-10 space-y-3 justify-center'>
        <div className='md:flex sm:flex-row md:justify-between'>
       <div className='md:flex md:gap-5 gap-2'>

        {/* // <img src={ImgSrc} alt="" className='w-[40%] h-[120%]' /> */}

         <Image src={imageSrc} alt='blog-image'height={100} width={270} className='' />
 
              <div className='pt-8'>
                <p className='flex gap-3 font-bold '>{name} <span className='rounded-2xl bg-[#FF9F23] text-[#F7F7F7] md:px-0.5 md:py-1 lg:px-2 md:mb-1 px-2 mb-2 font-semibold'>{description}</span></p>
                <p className='font-bold'>{title}</p>
              </div>
         </div>
                <div>
                <p className='pt-14 font-semibold'>{price}</p> 
                </div> 
        </div>
        {/*  add or remove buttons */}
        <div className='flex justify-between p-3 pt-3'>
        <RemoveButton />
        <div className='flex gap-3 md:py-0 py-2 '> <Blueremove /> <span>1</span> <BlueAdd/></div> 
        </div>
    </div>
  )
}

export default CartCard;