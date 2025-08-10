'use client'
import React, {useState } from 'react';
import { Layout } from '../components';
import { CartButton, TransparentLeftArrowButton, TransparentButton, TransparentButton4, BlueButton3 } from '../components/shared/button';
import { Book,Man, Woman,Anime,PhysicsBook } from '../assets/images';
import Image from 'next/image';
import { List, Stars, Tick } from '../assets/icons';
import { BookDescription,BookReview ,Faq } from './tabs';
import MarketCard from '../components/marketcard'
import Link from 'next/link';
import { useRouter } from 'next/navigation';




const cart = () => {
  const router = useRouter();
  const handleBack = () => {
    router.back();  
  }

      const [activeTab, setActiveTab] = useState('faq');
       const r = {
        switchTab(screen: string) {
            setActiveTab(screen); 
        },
    }
return(
<Layout>
<div className='bg-[#E5E5E5E5]'>
<div className='py-10 md:px-10 justify-center items-center'>
<div className='md:pl-0 pl-5 cursor-pointer' onClick={handleBack}>
  <TransparentLeftArrowButton />
  </div>
<br />

<div className='bg-white pl-4 md:pl-10 rounded-2xl mx-auto w-[90%] md:w-[100%]'>
    <div className=' lg:flex lg:items-center lg:justify-center md:p-10 md:flex md:flex-col lg:flex-row lg:gap-20 gap-5 justify-items-center pr-3 '>
        <div className='pt-[30px]'><Image src={Book}  alt='physics' className='md:w-[%] md:h-[%]'/></div>
        <div className='lg:w-[55%]'>
            <div className=' md:flex md:w-[70%] lg:w-[70%] flex  md:gap-10 gap-3 py-5  '>
            <h1 className=' text-primaryBlue md:font-bold font-semibold md:text-2xl text-[20px] '>Physics Textbook</h1> 
            <h1 className='bg-primaryBlue text-[#F7F7F7] border rounded-2xl md:px-2 py-1.5 md:w-[80px] w-[80px] text-center '>JUPEB</h1>
           </div>
           <p className=' text-[15px] md:text-[20px] lg:text-[16px] sm:w-[100%] lg:w-[75%]'>This course explores the fundamentals of 
            mechanics, including motion, force, and energy, as well as the physical 
            properties of solids, liquids, and gases. </p>
             <p className='mt-[20px] text-[15px] md:text-[20px] lg:text-[16px] sm:w-[100%] lg:w-[75%]'>Next, you’ll dive into the study of thermodynamics, wave phenomena,  and the fundamentals of light and optical instruments.</p>

        <div className=' md:w-[75%] lg:w-[75%] md:flex flex flex-wrap md:gap-4 gap-5 py-2'> 
            <div className='flex -space-x-2 h-[40px] '>
                {/* image */}
                <Image src={Man} alt='man' className='rounded-full'/>
                <Image src={Woman} alt='womman' className='rounded-full'/>
                <Image src={Anime} alt='anime' className='rounded-full'/>
                 <p className='px-3 py-2 rounded-full bg-[#F5F5F5] '>+1</p> 
             </div>

             <p className='bg-[#FF9F23] rounded-full p-[10px] h-[40px] md:w-[120px] w-[140px] '>2300 Enrolled</p>            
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
          <div className='space-y-5 py-5 md:mr-5 '>
          <div> <Link href={'/preview'} > <TransparentButton4 /></Link></div>
          <div> <Link href={'/checkout'} > <BlueButton3 /></Link></div>
        </div>
        </div>
    </div>
    {/* benefits */}
    <div className='md:pl-0 pb-5 justify-items-center mr-4 '>
      <div className=' md:px-16 md:pr-16 px-2 rounded-2xl bg-[#DEE8F0] w-[90%] md:w-[92%] lg:w-[100%] '> 
            <p className='pt-5 font-bold'>Benefits</p>
            <div className='py-5'>
                <ul className=' flex-col flex-wrap space-y-4'>
                   <div className='flex flex-wrap gap-3'> <li className='flex gap-2'><span><Tick/></span>One Month Access</li>
                    <li className='flex gap-2 lg:ml-[10px]'><span><Tick/></span>Discussion Forums</li>
                     <li className='flex gap-2 lg:ml-[10px]'><span><Tick/></span>Access To Study Planner</li></div>
                       <li className='flex gap-2 text-[15px]'><span><Tick/></span>Access to Practice Unlimited Chemistry exam Questions</li>
                </ul>
            </div>
        </div>
        </div>
        {/* tab */}
         <div className='flex md:gap-[45px] gap-[18px] pr-1 pt-[40px]'>
                          <div
                          className={`cursor-pointer pb-[10px] ${
                            activeTab === 'book description' ? 'border-b-2 border-[#FF9F23] font-semibold -mb-[2px]' : ''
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
                            activeTab === 'book review' ? 'border-b-2 border-[#FF9F23] font-semibold -mb-[2px]' : ''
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
                            activeTab === 'faq' ? 'border-b-2 border-[#FF9F23] font-semibold -mb-[2px]' : ''
                          }`}
                            onClick={() => {
                                setActiveTab('faq');
                                r.switchTab('faq');
                            }}
                        >
                            <p>FAQ</p>
                        </div>
                          </div>
                          <div className='border border-[#E5E5E5] w-[92%] sm:w-[93%] lg:w-[70%] sm:px-2'></div>

                    {activeTab === 'book description' && <BookDescription   />}
                    {activeTab === 'book review' && <BookReview  />}
                    {activeTab === 'faq' && <Faq   />}

</div>
<div>
  <div className='ml-[7%] sm:ml-[2%] lg:ml-[1%]'>
    <p className='pt-10 text-xl font-bold'>Related Product</p>
  </div>
    {/* cards */}
    <div  className='flex items-center justify-center sm:block sm:items-start sm:justify-start'>
      <div className=' sm:flex sm:flex-wrap sm:w-[100%] lg:w-[100%] md:gap-[10%] lg:gap-[3%] sm:px-1 '>
      <div className='py-5'>
         <MarketCard
        imageSrc={PhysicsBook}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-5'>
         <MarketCard
        imageSrc={PhysicsBook}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-5'>
         <MarketCard
        imageSrc={PhysicsBook}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-5'>
         <MarketCard
        imageSrc={PhysicsBook}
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