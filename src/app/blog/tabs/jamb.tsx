import React from 'react';
import { Blog, People, Robot } from '@/app/assets/images';
import { BlogCard } from '@/app/components';
import { BlueButton, TransparentButton } from '@/app/components/shared/button';

const jamb = () => {
  return (
   <div>
   
       <div className='py-[20px] flex flex-wrap gap-8'>
         <BlogCard
           imageSrc={Blog.src}
           title="How to Answer Objection Rightly"
           date="April 12th 2025"
           description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
         />
   
         {/* Example: Reuse with another blog post */}
         <BlogCard
           imageSrc={ Robot.src}
           title="Mastering Negotiation Skills"
           date="May 5th 2025"
           description="Learn how to navigate high-stakes conversations with confidence and strategy."
         />
          <BlogCard
           imageSrc={People.src}
           title="How to Answer Objection Rightly"
           date="May 5th 2025"
           description="Learn how to navigate high-stakes conversations with confidence and strategy."
         />
          <BlogCard
           imageSrc={Blog.src}
           title="How to Answer Objection Rightly"
           date="April 12th 2025"
           description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
         />
       </div>
   
         <div className='py-[20px] flex flex-wrap gap-8'>
         <BlogCard
           imageSrc={Blog.src}
           title="How to Answer Objection Rightly"
           date="April 12th 2025"
           description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
         />
   
         {/* Example: Reuse with another blog post */}
         <BlogCard
           imageSrc={ Robot.src}
           title="Mastering Negotiation Skills"
           date="May 5th 2025"
           description="Learn how to navigate high-stakes conversations with confidence and strategy."
         />
          <BlogCard
           imageSrc={People.src}
           title="How to Answer Objection Rightly"
           date="May 5th 2025"
           description="Learn how to navigate high-stakes conversations with confidence and strategy."
         />
          <BlogCard
           imageSrc={Blog.src}
           title="How to Answer Objection Rightly"
           date="April 12th 2025"
           description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
         />
       </div>
   
        <div className='py-[20px] flex flex-wrap gap-8'>
         <BlogCard
           imageSrc={Blog.src}
           title="How to Answer Objection Rightly"
           date="April 12th 2025"
           description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
         />
   
         {/* Example: Reuse with another blog post */}
         <BlogCard
           imageSrc={ Robot.src}
           title="Mastering Negotiation Skills"
           date="May 5th 2025"
           description="Learn how to navigate high-stakes conversations with confidence and strategy."
         />
          <BlogCard
           imageSrc={People.src}
           title="How to Answer Objection Rightly"
           date="May 5th 2025"
           description="Learn how to navigate high-stakes conversations with confidence and strategy."
         />
          <BlogCard
           imageSrc={Blog.src}
           title="How to Answer Objection Rightly"
           date="April 12th 2025"
           description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
         />
       </div>
   
       {/* buttons */}
       <div className='gap-x-60 py-20 pl-32 flex justify-center '>
       <div className=' flex justify-items-center  '>
           <div className='flex gap-10'>
           <TransparentButton />
           <BlueButton />
           </div>
           </div>
           <div className='text-[#000000] pt-2  pl-40 '><div className='flex justify-end'>Page 1 of 400</div></div>
          
          </div>
       </div>
  )
}

export default jamb