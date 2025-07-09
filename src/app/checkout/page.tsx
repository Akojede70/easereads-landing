'use client'
import React from 'react'
import { CartCard, Layout ,MarketCard } from '../components'
import Image from 'next/image'
import { PhysicsBook } from '../assets/images'
// import { Physics } from '../assets/icons'
import { BlueButton4 } from    '../components/shared/button'

const checkout = () => {
  return (
    <Layout >
      <div className='  bg-[#F5F5F5]'>
    <div className='md:flex justify-center justify-items-center md:gap-20  md:py-10   '>
    
        <div className='py-10 bg-[#FFFFFF] md:w-[739px] md:h-[42%] rounded-2xl  '>
           <h1 className='border-b pl-10 font-bold border-[#F5F5F5]'>Cart(2)</h1>
           <div className='p' >
            {/* cart card */}
            <CartCard 
            ImgSrc={PhysicsBook.src}
            name ="ICAN"
            description='soft copy'
            title='Physics Textbook'
            price='N2,000'

            />
           </div>
           <div className='' >
            {/* cart card */}
            <CartCard 
            ImgSrc={PhysicsBook.src}
            name ="JUPEB"
            description='Hard copy'
            title='English Textbook'
            price='N5,000'

            />
           </div>
        </div>
        {/* cart summary */}
        <div className='md:w-[30%] md:h-[200px] bg-[#FFFFFF] rounded-2xl md:pt-10  '>
          <p className='border-b py-2 border-[#F5F5F5] p-5 '>Cart Summary</p>

          <div className='flex justify-between px-5 pb-10'> Sub Total <span className='font-black'>N7,000 </span></div>
          <div className='px-5 flex justify-center  '><BlueButton4  /></div>
        
        </div>
    </div>
    {/* related product */}
    <div className='bg-[#FFFFFF] w-full justify-items-center mt-10  '>
    <div className=' '>
    <div >
    <p className=' font-bold pt-10 pb-5 text-xl'>Related Product</p>
    {/* cards */}
    <div>
      <div className='md:flex gap-4 justify-items-center '>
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
    </div>
     </Layout> 
  )
}

export default checkout