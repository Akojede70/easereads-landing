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

const CartCard : React.FC<CartCardProps> = ({ imageSrc, title, name, description,price }) => {

  return (
    <div className='bg-white p-10 '>
        <div className='md:flex justify-between'>
       <div className='md:flex md:gap-5 gap-2'>
         <Image src={imageSrc} alt='blog-image'height={100} width={270} className='' />
              <div className='pt-5'>
                <p className='flex gap-2'>{name} <span className='rounded-2xl bg-[#FF9F23] text-[#F7F7F7] py-1 px-2.5 mb-2 font-semibold'>{description}</span></p>
                <p>{title}</p>
              </div>
         </div>
                <div>
                <p className='pt-10 font-semibold'>{price}</p> 
                </div>
        </div>
        {/*  add or remove buttons */}
        <div className='flex justify-between'>
        <RemoveButton />
        <div className='flex '> <Blueremove /> <span>1</span> <BlueAdd/></div> 
        </div>
    </div>
  )
}

export default CartCard;