// components/BlogCard.tsx
import React from 'react';
import { ServiceRightArrow }from '../assets/icons';

interface BlogCardProps {
  imageSrc: string;
  title: string;
  description: string;
}

const CourseCard = ({ imageSrc, title, description }: BlogCardProps ) => {
  return (
    <div className='ml-[2%] mt-[50px] mb-[190px] w-[21%] h-[450px] border border-gray-200 shadow-lg rounded-[10px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'>
      <img src={imageSrc} alt='blog-image' className='w-full p-[10px] rounded-t-[10px]' />

      <div className='h-[165px] pt-[20px] pl-[15px] pr-[20px] bg-primaryWhite rounded-b-[10px]'>
        <p className='w-[245px] text-xl font-bold'>{title}</p>
        <p className='pt-[18px] w-[370px]  text-gray-700'>{description}</p>

        <div className='text-primaryBlue py-[10px] font-bold hover:underline'>
          <button> <span className='flex items-center gap-[10px]'> Getting Started  <ServiceRightArrow/></span> </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
