// components/BlogCard.tsx
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';

interface BlogCardProps {
  imageSrc: any;
  title: string;
  date: string;
  description: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ imageSrc, title, date, description }) => {
  return (
    <div  className='w-full  md:w-[43%] lg:w-[18%] h-auto border border-gray-200 shadow-lg rounded-[10px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'>
    {/* <div  className='w-full md:w-[45%] lg:w-[32%] h-auto border border-gray-200 shadow-lg rounded-[10px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'> */}
     <Link href={'/blog-page'}>
      <Image src={imageSrc} alt='blog-image' className='w-full h-[230px] rounded-t-[10px]' height={230} width={200} />
      <div className='h-[290px] pt-[20px] px-[7%] bg-primaryWhite rounded-b-[10px] items-center'>
        <p className='w-[245px] text-xl font-bold'>{title}</p>
        <p className='pt-[20px] pb-[10px] text-gray-500'>{date}</p>
        <p className='w-[245px] text-gray-700'>{description}</p>

        <div className='text-primaryBlue py-[20px] font-bold hover:underline'>
          <button><p>Read More...</p></button> </div>
        </div>
        </Link>
      </div>
     
 
    
  );
};

export default BlogCard;
