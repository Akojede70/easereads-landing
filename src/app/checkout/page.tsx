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
      <div className='bg-[#F5F5F5] items-center justify-center'>
    <div className=' grid justify-items-center lg:flex justify-center pt-[90px] lg:gap-[100px]'>
    
        <div className='py-10 bg-[#FFFFFF] lg:w-[55%] sm:w-[114%] w-[88%] md:h-[35%] rounded-2xl  '>
           <h1 className='border-b pl-10 font-bold border-[#F5F5F5] pb-3'>Cart(2)</h1>
           <div className='pt-5' >
            {/* cart card */}
            <CartCard 

            imageSrc={PhysicsBook}

            name ="ICAN"
            description='soft copy'
            title='Physics Textbook'
            price='N2,000'

            />
           </div>
           <div className='' >
            {/* cart card */}
            <CartCard 

            imageSrc={PhysicsBook}
            name ="JUPEB"
            description='Hard copy'
            title='English Textbook'
            price='N5,000'

            />
           </div>
        </div>
        {/* cart summary */}
        <div className='lg:w-[27%] md:w-[115%] sm:w-[50%] w-[90%] md:h-[100%] bg-[#FFFFFF] rounded-2xl mt-[40px] md:mt-0 lg:-mt-0 '>
          <p className='text-[18px] border-b py-2 border-[#F5F5F5] p-5 font-bold '>Cart Summary</p>
          <div className='flex justify-between px-5 pb-5 pt-10 font-bold '> Sub Total <span className='font-black'>N7,000 </span></div>
          <div className='px-5 flex justify-items-center py-5  '><BlueButton4  /></div>
        </div>
    </div>
    {/* related product */}
    <div className='bg-[#FFFFFF] w-full  mt-10 '>
    <div className=' '>
    <div >
    <p className=' font-bold pt-10 pb-5 text-xl pl-8 sm:pl-14 lg:pl-30'>Related Product</p>
    {/* cards */}
    <div>
            <div className='ml-[8%] sm:ml-[6%] lg:ml-[6%] md:flex flex-wrap gap-[5%]'>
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