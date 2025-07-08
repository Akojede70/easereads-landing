// components/BlogCard.tsx
import React from 'react';

interface BlogCardProps {
  imageSrc: string;
  title: string;
  date: string;
  description: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ imageSrc, title, date, description }) => {
  return (
    <div className='md:w-[22%] w-auto h-auto border border-gray-200 shadow-lg rounded-[10px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'>
      <img src={imageSrc} alt='blog-image' className='w-full rounded-t-[10px]' />

      <div className='h-[290px] pt-[20px] pl-[30px] pr-[20px] bg-primaryWhite rounded-b-[10px]'>
        <p className='w-[245px] text-xl font-bold'>{title}</p>
        <p className='pt-[20px] pb-[10px] text-gray-500'>{date}</p>
        <p className='w-[245px] text-gray-700'>{description}</p>

        <div className='text-primaryBlue py-[20px] font-bold hover:underline'>
          <button><p>Read More...</p></button>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
