import React from 'react'
import { LeftArrow, RightArrow, Add, Bin, Cart, Cart2, Share } from '@/app/assets/icons';
import { Icon } from 'next/dist/lib/metadata/types/metadata-types';

interface ButtonProps {
    text: string;
    onClick?: React.MouseEventHandler<HTMLDivElement>;
    className?: string;
   
    
}

export const button = ({ text, onClick, className , }: ButtonProps) => {
  return (
     <div className={`w-[22%] text-center bg-primaryBlue p-[10px] rounded-[10px] text-primaryWhite cursor-pointer ${className}`} onClick={onClick}>
        <button className='cursor-pointer'>{text}</button>
    </div>
  )
}

export const TransparentRightArrowButton = () => {
  return (
    <div >
      <div className='flex gap-5 p-3 justify-center'>Next page <span className='p-1'><RightArrow/></span> </div>
      {/* <button  type={type}>{text}</button> */}
    </div>
  )
}



export const TransparentLeftArrowButton = () => {
  return (
    <div className='border-2 w-[120px] h-[48px] bg-transparent border-deepWhite text-[#333333] rounded-2xl  '>
      <div className='py-3 px-3 justify-center gap-2 flex'><span className='pt-1'>< LeftArrow /></span> Back</div>
    </div>
  )
}
export const TransparentButton = () => {
  return (
    <div  >
      <div className='py-3 px-4 '>View</div>
      {/* <button >{text}</button> */}
    </div>
  )
}
export const TransparentButton2 = () => {
  return (
    <div  >
      <div className='py-3 px-4 border rounded-2xl '>< LeftArrow /></div>
      {/* <button >{text}</button> */}
    </div>
  )
}
export const CartButton = () => {
  return (
    <div className='border-2 md:w-[149px] h-[48px] text-white bg-primaryBlue rounded-2xl'>
      <div className='flex gap-4 py-3 px-1  justify-center'>Add to Cart <span className=''><Cart2/></span> </div>
    </div>
  )
}

export const ShareButton = () => {
  return (
    <div className='border-2 md:w-[170px] h-[48px] text-white bg-primaryBlue rounded-2xl'>
      <div className='flex py-3 px-2 gap-2 justify-center'> Share this Article<span className=''><Share/></span> </div>
    </div>
  )
}

export const BlueAdd = () => {
  return (
    <div className='border w-[20px] h-[20px] text-white bg-primaryBlue rounded-[3px]'>
      <div className='flex justify-center text-center mb-2 font-bold'> + </div>
    </div>
  )
}
export const Blueremove = () => {
  return (
    <div className='border w-[20px] h-[20px] text-white bg-primaryBlue opacity-25 rounded-[3px] '>
      <div className=' flex justify-center text-center mb-2 font-bold '> - </div>
    </div>
  )
}

export const BlueButton = () => {
  return (
    <div className='border-2 w-[149px] h-[48px] text-white bg-primaryBlue rounded-2xl'>
      <div className='flex gap-5 p-3 justify-center'>Next page <span className='p-1'><RightArrow/></span> </div>
    </div>
  )
}

export const BlueButton4 = () => {
  return (
    <div className='border w-[100%] md:w-[170%] h-[45px] text-white bg-primaryBlue rounded-2xl'>
      <div className='flex gap-4 py-3 justify-items-center items-center justify-center md:px-2.5 sm:px-2'>Checkout (N7,000)  </div>
    </div>
  )
}

export const BlueButton3 = () => {
  return (
    <div className='border  lg:w-[96%] md:w-[100%]  h-[45px] text-white bg-primaryBlue rounded-2xl'>
      <div className='flex gap-3 py-3 justify-center'>Add Textbooks to Cart <span className=''><Cart2/></span> </div>
    </div>
  )
}
export const RemoveButton = () => {
  return (
    <div className=' w-[] h-[] bg-transparent  text-deepWhite   '>
      <div className='py-2 flex  '><span><Bin/></span>Remove</div>
    </div>
  )
}

export const TransparentButton4 = () => {
  return (
    <div className='border lg:w-[96%] sm:w-[100%]  h-[45px]  bg-transparent border-primaryBlue text-[#333333] rounded-2xl  '>
      <div className='py-3 flex justify-center '>Preview Textbook</div>
    </div>
  )
}
export const BlueButton2 = () => {
  return (
    <div className='border-2 md:w-[90%] sm:w-[50%] h-[48px] text-white bg-primaryBlue rounded-2xl'>
      <div className='flex gap-4 py-3 px-2 sm:px-1 justify-items-center'>Add to Cart <span className=''><Cart2/></span> </div>
    </div>
  )
}
export default button

