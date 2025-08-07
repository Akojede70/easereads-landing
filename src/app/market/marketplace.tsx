import { Layout, PromoCard } from '@/app/components'
import React, { useState } from 'react'
// import { InputFieldIcon } from '../components/InputField'
import { Search } from '../assets/icons'
import { MarketCard } from '@/app/components'
import {Video} from '../assets/icons'
import { PhysicsBook, MarketVideo } from '../assets/images'
import { CartButton, TransparentButton, TransparentButton2, TransparentLeftArrowButton } from '../components/shared/button';
import { useRouter } from 'next/navigation';
const marketplace = () => {
  const router = useRouter()

  const handleBack = () => {
    router.back();  
  }
  const [isFocused, setIsFocused] = useState(false);
  return (


    <div className='items-center' >
      <div className='pt-5 pl-10 cursor-pointer' onClick={handleBack}> 
        <TransparentLeftArrowButton />
      </div>
        <div>
          < PromoCard text1='JUPEB PROMO OFFER' text2='Get undefined percent Discount offer to Purchase Jupeb ' text3='Textbooks for ' text4='Mathematics, Chemistry, Government' text5='Promo end on the' text6='14th of April, 2025' text7='Get Offer Now' />
        </div>
        <div className='md:px-12 lg:px-10 sm:px-8'>
      <div className=' pb-10 px-3'>
        <h1 className='font-semibold text-black text-2xl '>Market</h1>
        <p className='pb-5 '>Order Study Materials</p>
         <div className='relative'>
        <input  
        className='md:w-[70%]  sm:w-full flex justify-center h-[50px] border pl-10 border-[#E5E5E5E5] rounded-t-2xl py-5 bg-[#FFFFFF] placeholder:pl-0 sm:placeholder:px-5 focus:outline-none focus:ring-0' 
        placeholder={'Search for Subjects material'}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        />
       <div className='absolute md:right-[31%] sm:right-[10%] top-[4%] text-[#49454F] opacity-50 '> <Search  /></div>
       {/* input big border */}
       {isFocused && (
           <div className='w-[60%] border border-borderColor rounded-b-[20px] pl-[3.2%] bg-primaryWhite'>
        <p className='text-[18px] font-bold mt-[20px]'> Subjects </p>
        <div className=' flex gap-[40px]'>
        <div className='w-[10%] mt-[20px] cursor-pointer border border-borderColor p-2  text-lightWhite rounded-[18px] flex items-center justify-center hover:bg-primaryYellow hover:text-primaryWhite hover:border-primaryYellow hover:shadow-md transition-all duration-300 ease-in-out'>
          <p > Physics</p>
        </div>
        <div className='w-[10%] mt-[20px] cursor-pointer border border-borderColor p-2  text-lightWhite rounded-[18px] flex items-center justify-center hover:bg-primaryYellow hover:text-primaryWhite hover:border-primaryYellow hover:shadow-md transition-all duration-300 ease-in-out'>
          <p > Chemistry</p>
        </div>
        <div className='w-[13%] mt-[20px] cursor-pointer border border-borderColor p-2  text-lightWhite rounded-[18px] flex items-center justify-center hover:bg-primaryYellow hover:text-primaryWhite hover:border-primaryYellow hover:shadow-md transition-all duration-300 ease-in-out'>
          <p > Mathematics</p>
        </div>
        <div className='w-[10%] mt-[20px] cursor-pointer border border-borderColor p-2  text-lightWhite rounded-[18px] flex items-center justify-center hover:bg-primaryYellow hover:text-primaryWhite hover:border-primaryYellow hover:shadow-md transition-all duration-300 ease-in-out'>
          <p > English</p>
        </div>
        </div>

          <p className='text-[18px] font-bold mt-[30px]'> Type of Materials </p>
        <div className=' flex gap-[40px] mb-[30px]'>
          

        <div className='w-[10%] mt-[20px] cursor-pointer border border-borderColor p-2  text-lightWhite rounded-[18px] flex items-center justify-center hover:bg-primaryYellow hover:text-primaryWhite hover:border-primaryYellow hover:shadow-md transition-all duration-300 ease-in-out'>
          <p > Videos </p>
        </div>
        <div className='w-[10%] mt-[20px] cursor-pointer border border-borderColor p-2  text-lightWhite rounded-[18px] flex items-center justify-center hover:bg-primaryYellow hover:text-primaryWhite hover:border-primaryYellow hover:shadow-md transition-all duration-300 ease-in-out'>
          <p > Textbook</p>
        </div>
        </div>

       </div>
        )}
      
    </div>
        
      </div>
   {/* picture cards */}

   <div className=' pt-[50px] pb-[130px] lg:w-[100%] justify-items-center sm:items-center sm:justify-center sm:px-5 '>
   {/* <div className='space-y-[10%] sm:space-y-0 px-[5%]   md:justify-items-center md:pl-[10%] md:flex md:flex-col md:flex-wrap md:space-x-0'>  */}
   <div className='md:flex lg:flex-wrap md:flex-wrap sm:flex-wrap lg:w-[100%] md:gap-[10%] lg:gap-[3%] items-center lg:justify-items-center justify-center  '>
      <div className='py-10'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
      </div>
      {/* video card */}
  <div className='md:flex lg:flex-wrap md:flex-wrap sm:flex-wrap lg:w-[100%] md:gap-[10%] lg:gap-[3%] items-center lg:justify-items-center justify-center  '>
         <div className='py-10'>
         <MarketCard
        imageSrc={MarketVideo.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={MarketVideo.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={MarketVideo.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={MarketVideo.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
      </div>
       {/* picture cards */}
<div className='md:flex lg:flex-wrap md:flex-wrap sm:flex-wrap lg:w-[100%] md:gap-[10%] lg:gap-[3%] items-center lg:justify-items-center justify-center  '>
      <div className='py-10'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={PhysicsBook.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
      </div>
            {/* video card */}
      <div className='md:flex lg:flex-wrap md:flex-wrap sm:flex-wrap lg:w-[100%] md:gap-[10%] lg:gap-[3%] items-center lg:justify-items-center justify-center  '>
         <div className='py-10'>
         <MarketCard
        imageSrc={MarketVideo.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={MarketVideo.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={MarketVideo.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
       <div className='py-10'>
         <MarketCard
        imageSrc={MarketVideo.src}
        name="JUPEB"
        price='N 1,500'
        title="Physics Textbook"
        description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"

      />
      </div>
      </div>
        <div className='md:justify-items-center  md:py-10 pt-10 lg:pl-[380px] md:pl-[100px] sm:pl-[50px] flex lg:gap-[10] lg:justify-items-end md: '>
          <div className=' flex md:justify-items-center  '>
              <div className='flex md:gap-5 sm:gap-1.5 lg:gap-5'>
              <TransparentButton2  />
              <CartButton />
              </div>
              </div>
              <div className='text-[#000000] pt-2  lg:pl-82 pl-3 md:pl-20 sm:pl-0'><div>Page 1 of 400</div></div>

             </div>
      </div>
      
      
     </div>
    </div>
  )
}

export default marketplace 