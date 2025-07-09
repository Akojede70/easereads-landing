// components/BlogCard.tsx
import Link from 'next/link';
import React from 'react';

interface BlogCardProps {
  imageSrc: string;
  title: string;
  date: string;
  description: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ imageSrc, title, date, description }) => {
  return (
    
    <div className='lg:w-[25%] md:w-[40%] bg-white border border-gray-200 shadow-lg rounded-[10px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'>
    <Link href={'/news'}>
      <img src={imageSrc} alt='blog-image' className='w-full   rounded-t-[10px]' />
      <div className=' bg-contain px-5 py-5  '>
      <div className='  '> 
        <p className='lg:w-[] lg:text-xl font-normal  lg:font-bold'>{title}</p>
        <p className='pt-[20px] pb-[10px] text-gray-500'>{date}</p>
        <p className='lg:w-[90%] lg:h-[100%] text-gray-700'>{description}</p>

        <div className='text-primaryBlue py-[20px] font-bold hover:underline'>
          <button><p>Read More...</p></button> </div>
        </div>
      </div>
      </Link>
    </div>
    
  );
};

export default BlogCard;
