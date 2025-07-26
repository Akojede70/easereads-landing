'use client'
import React from 'react';
import { ServiceRightArrow }from '../assets/icons';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface BlogCardProps {
  imageSrc: any;
  title: string;
  description: string;
  href?: any
}

const ServiceCard = ({ imageSrc, title, description, href }: BlogCardProps,  ) => {
  const router = useRouter()
  return (
    <div 
    onClick={() => router.push(href)}
    className='md:ml-[2%]  lg:mt-[50px] lg:mb-[190px] w-full md:w-[45%] lg:w-[20%] p-2 items-center md:h-[450px] py-5  border border-gray-200 shadow-lg rounded-[10px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'>
      <Image src={imageSrc} alt='blog-image' className='w-[1000px] h-[230px] p-[10px] rounded-t-[10px]' />
      <div className='h-[200px] sm:h-[165px] pt-[20px] pl-[15px] pr-[20px] bg-primaryWhite rounded-b-[10px]'>
        <p className='w-[245px] text-xl font-bold'>{title}</p>
        <p className='pt-[18px]  text-gray-700'>{description}</p>
        <div className='text-primaryBlue md:py-[10px] py-2.5  font-bold hover:underline'>
          <button> <span className='flex items-center gap-[10px] cursor-pointer'> Getting Started  <ServiceRightArrow/></span> </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
