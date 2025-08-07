import React from 'react';
import { Blog, People, Robot } from '@/app/assets/images';
import { BlogCard } from '@/app/components';
import { BlueButton, TransparentButton, TransparentButton2 } from '@/app/components/shared/button';
const All = () => {
  return (
   <div className='justify-items-center items-center sm:px-2 lg:px-8 md:px-0'>

   <div className='py-[20px] md:flex md:px-2  lg:px-3 justify-items-center justify-center items-center flex flex-wrap md:flex-wrap lg:flex-wrap md:gap-10 lg:gap-4 gap-5 '>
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
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
       <BlogCard
        imageSrc={People.src}
        title="How to Answer Objection Rightly"
        date="May 5th 2025"
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
       <BlogCard
        imageSrc={Blog.src}
        title="How to Answer Objection Rightly"
        date="April 12th 2025"
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
    </div>

     <div className='py-[20px] md:flex md:px-2  lg:px-3 justify-items-center justify-center items-center flex flex-wrap md:flex-wrap lg:flex-wrap md:gap-10 lg:gap-4 gap-5 '>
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
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
       <BlogCard
        imageSrc={People.src}
        title="How to Answer Objection Rightly"
        date="May 5th 2025"
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
       <BlogCard
        imageSrc={Blog.src}
        title="How to Answer Objection Rightly"
        date="April 12th 2025"
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
    </div>

  <div className='py-[20px] md:flex md:px-2  lg:px-3 justify-items-center justify-center items-center flex flex-wrap md:flex-wrap lg:flex-wrap md:gap-10 lg:gap-4 gap-5 '>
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
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
       <BlogCard
        imageSrc={People.src}
        title="How to Answer Objection Rightly"
        date="May 5th 2025"
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
       <BlogCard
        imageSrc={Blog.src}
        title="How to Answer Objection Rightly"
        date="April 12th 2025"
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
      />
    </div>

    {/* buttons */}
   <div className='md:justify-between  md:py-10 py-10 lg:pl-[35%] sm:gap-3  sm:pl-0  flex lg:justify-items-end md:justify-items-center '>
                              <div className=' flex md:justify-items-center  '>
                                  <div className='flex md:gap-5 gap-1.5'>
                                  <TransparentButton2  />
                                  <BlueButton />
                                  </div>
                                  </div>
                                  <div className='text-[#000000] pt-2 lg:pl-96 '><div className='flex lg:justify-items-end text-[10px] py-2 md:text-[16px] '>Page 1 of 400</div></div>
                    </div>
    </div>
  );
};

export default All;
