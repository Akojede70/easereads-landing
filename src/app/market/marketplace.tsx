import { Layout, PromoCard } from '@/app/components'
import React from 'react'
// import { InputFieldIcon } from '../components/InputField'
import { Search } from '../assets/icons'
import MarketCard from '../components/marketcard'
import {Video} from '../assets/icons'
import { PhysicsBook, MarketVideo } from '../assets/images'
import { CartButton, TransparentButton, TransparentLeftArrowButton } from '../components/shared/button';
const marketplace = () => {
  return (
    <div className='pl-20' >
      <div className='pt-10'> 
        <TransparentLeftArrowButton />
      </div>
        <div>
          < PromoCard text1='JUPEB PROMO OFFER' text2='Get undefined percent Discount offer to Purchase Jupeb ' text3='Textbooks for ' text4='Mathematics, Chemistry, Government' text5='Promo end on the' text6='14th of April, 2025' text7='Get Offer Now' />
        </div>
      <div className=' pb-10'>
        <h1 className='font-semibold text-black'>Market</h1>
        <p className='pb-5'>Order Study Materials</p>
         <div>
        <input  className='md:w-[900px]  w-[350px] flex justify-center h-[50px] border-2 rounded-2xl py-5 bg-white placeholder:pl-10' placeholder={'Search for Subjects material'}/>
    </div>
        
      </div>
   {/* picture cards */}
   <div className=''>
   <div className='md:flex flex flex-wrap gap-2 justify-between '>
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
      <div  className='md:flex flex flex-wrap gap-2 justify-between' >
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
   <div className='md:flex flex flex-wrap gap-2 justify-between '>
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
      <div  className='md:flex flex flex-wrap gap-2 justify-between' >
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
      
        <div className='md:gap-x-60 md:py-20 py-10 md:pl-32 flex justify-center '>
          <div className=' flex md:justify-items-center  '>
              <div className='flex md:gap-10 gap-5'>
              <TransparentButton  />
              <CartButton />
              </div>
              </div>
              <div className='text-[#000000] pt-2  md:pl-36 '><div className='flex md:justify-end justify-center'>Page 1 of 400</div></div>

             </div>
    </div>
  )
}

export default marketplace