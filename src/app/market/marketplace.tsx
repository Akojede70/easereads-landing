import { Layout, PromoCard } from '@/app/components'
import React from 'react'
// import { InputFieldIcon } from '../components/InputField'
import { Search } from '../assets/icons'
import MarketCard from '../components/marketcard'
import {Video} from '../assets/icons'
import { PhysicsBook, MarketVideo } from '../assets/images'
import { CartButton, TransparentButton, TransparentButton2, TransparentLeftArrowButton } from '../components/shared/button';
import { useRouter } from 'next/navigation';
const marketplace = () => {
  const router = useRouter()

  const handleBack = () => {
    router.back();  
  }
  return (


    <div  >
      <div className='pt-5 pl-10 cursor-pointer' onClick={handleBack}> 
        <TransparentLeftArrowButton />
      </div>
        <div>
          < PromoCard text1='JUPEB PROMO OFFER' text2='Get undefined percent Discount offer to Purchase Jupeb ' text3='Textbooks for ' text4='Mathematics, Chemistry, Government' text5='Promo end on the' text6='14th of April, 2025' text7='Get Offer Now' />
        </div>
        <div className='px-10 '>
      <div className=' pb-10'>
        <h1 className='font-semibold text-black text-2xl'>Market</h1>
        <p className='pb-5'>Order Study Materials</p>
         <div className='relative'>
        <input  className='md:w-[70%]  w-[350px]  flex justify-center h-[50px] border pl-10 border-[#E5E5E5E5] rounded-2xl py-5 bg-[#FFFFFF] placeholder:pl-0' placeholder={'Search for Subjects material'}/>
       <div className='absolute md:right-[31%] sm:right-[10%] top-[4%] text-[#49454F] opacity-50 '> <Search  /></div>
    </div>
        
      </div>
   {/* picture cards */}
   <div className='md:px-6 lg:px-0 md:pl-10 justify-items-center'> 
   <div className='md:flex flex flex-wrap md:gap-5  '>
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
      <div  className='md:flex flex flex-wrap md:gap-5' >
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
   <div className='md:flex flex flex-wrap md:gap-5'>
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
      <div  className='md:flex flex flex-wrap md:gap-5' >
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
      </div>
      
        <div className='md:justify-items-center md:py-10 py-10 lg:pl-[380px] md:pl-[100px] flex lg:justify-items-end md: '>
          <div className=' flex md:justify-items-center  '>
              <div className='flex md:gap-5 gap-2'>
              <TransparentButton2  />
              <CartButton />
              </div>
              </div>
              <div className='text-[#000000] pt-2  lg:pl-96 pl-3 md:pl-20 '><div className='flex lg:justify-items-end md:pr-10'>Page 1 of 400</div></div>

             </div>
     </div>
    </div>
  )
}

export default marketplace