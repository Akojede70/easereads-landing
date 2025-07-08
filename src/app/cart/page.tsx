'use client'
import React, {useState } from 'react';
import { Layout } from '../components';
import { CartButton, TransparentLeftArrowButton, TransparentButton, TransparentButton4, BlueButton3 } from '../components/shared/button';
import { PhysicsBook,Man, Woman,Anime } from '../assets/images';
import Image from 'next/image';
import { List, Stars, Tick } from '../assets/icons';
import { BookDescription,BookReview ,Faq } from './tabs';
import MarketCard from '../components/marketcard'
import Link from 'next/link';




const cart = () => {
      const [activeTab, setActiveTab] = useState('book description');
       const r = {
        switchTab(screen: string) {
            setActiveTab(screen); 
        },
    }
return(
<Layout>
<div className='bg-[#E5E5E5E5] '>
<div className='py-10 md:px-20  '>
<div className='md:pl-0 pl-5'><TransparentLeftArrowButton /></div>
<br />

<div className='bg-white pl-10 rounded-2xl  '>
    <div className='p-10 md:flex md:gap-14 gap-5 items-center '>
        <div><Image src={PhysicsBook}  alt='physics' className='w-[420px]'/></div>
        <div className=' '>
            <div className='md:flex md:gap-10 gap-3 py-3 '>
            <h1 className='text-primaryBlue font-bold text-2xl  '>Physics Textbook</h1> 
            <h1 className='bg-primaryBlue text-[#F7F7F7] border rounded-2xl px-2 py-1.5 md:w-[80px] w-[200px]'>JUPEB</h1>
           </div>
           <p className=' text-[14px]'>This course explores the fundamentals of mechanics, including motion, force, <br /> and energy, as well as the physical properties of solids, liquids, and gases. <br /> <p className='py-5'>Next, you’ll dive into the study of thermodynamics, wave phenomena, <br /> and the fundamentals of light and optical instruments.</p></p>

        <div className='md:flex md:gap-4 gap-5 py-5'> 
            <div className='flex -space-x-1.5 h-[40px] '>
                {/* image */}
                <Image src={Man} alt='man' className='rounded-full'/>
                <Image src={Woman} alt='womman' className='rounded-full'/>
                <Image src={Anime} alt='anime' className='rounded-full'/>
                 <p className='px-3 py-2 rounded-full bg-[#F5F5F5] '>+1</p> 
             </div>

             <p className='bg-[#FF9F23] rounded-full border p-[10px] h-[40px] md:w-[120px] w-[200px] '>2300 Enrolled</p>            
            <p className='flex py-2'><List/><span>462 pages</span></p>
            <div className='flex py-1'>
                <Stars />
                <Stars />
                <Stars />
                <Stars />
                <Stars />
            </div>
            <p className='py-2 '>5.0</p>
        </div>
          <div className='space-y-3 py-5'>
          <div> <Link href={'/preview'} > <TransparentButton4 /></Link></div>
          <div> <Link href={'/checkout'} > <BlueButton3 /></Link></div>
        </div>
        </div>
    </div>
    {/* benefits */}
    <div className='md:pl-10 pb-5'>
      <div className=' md:px-40 px-3 rounded-2xl bg-[#DEE8F0] w-[250px] md:w-[1070px] '> 
            <p className='py-5'>Benefits</p>
            <div className='py-5'>
                <ul className='md:flex flex flex-wrap md:gap-10 gap-3'>
                    <li className='flex gap-2'><span><Tick/></span>One Month Access</li>
                    <li className='flex gap-2'><span><Tick/></span>Discussion Forums</li>
                     <li className='flex gap-2'><span><Tick/></span>Access To Study Planner</li>
                       <li className='flex gap-2'><span><Tick/></span>Access to Practice Unlimited Chemistry exam Questions</li>
                </ul>
            </div>
        </div>
        </div>
        {/* tab */}
         <div className='flex md:gap-[45px]  md:pl-[20px] pl-3 pt-[40px]'>
                          <div
                          className={`cursor-pointer pb-[10px] ${
                            activeTab === 'book description' ? 'border-b-2 border-[#FF9F23] font-semibold' : ''
                          }`}
                          onClick={() => {
                            setActiveTab('book description');
                            r.switchTab('book description');
                          }}
                        >
                          <p>Book Description</p>
                        </div>

                        <div
                            className={`cursor-pointer pb-[10px] ${
                            activeTab === 'book review' ? 'border-b-2 border-[#FF9F23] font-semibold' : ''
                          }`}
                            onClick={() => {
                                setActiveTab('book review');
                                r.switchTab('book review');
                            }}
                        >
                            <p>Book Review</p>
                        </div>
                        <div
                            className={`cursor-pointer pb-[10px] ${
                            activeTab === 'faq' ? 'border-b-2 border-[#FF9F23] font-semibold' : ''
                          }`}
                            onClick={() => {
                                setActiveTab('faq');
                                r.switchTab('faq');
                            }}
                        >
                            <p>FAQ</p>
                        </div>
                          </div>
                    {activeTab === 'book description' && <BookDescription   />}
                    {activeTab === 'book review' && <BookReview  />}
                    {activeTab === 'faq' && <Faq   />}

</div>
<div>
    <p className='pt-10 font-medium text-xl md:pl-20 '>Related Product</p>
    {/* cards */}
    <div>
      <div className='md:flex  gap-8 md:gap-2 justify-between '>
      <div className='py-5'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-5'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-5'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-5'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
      </div>
    </div>
</div>
</div>
      
</div>
</Layout>
)
}
    export default cart