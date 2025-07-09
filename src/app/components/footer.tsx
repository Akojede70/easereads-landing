import React from 'react'
import {Twitter, Facebook, Instagram} from '../assets/icons/'

const Footer = () => {
  return (
    <footer className='w-full h-full bg-primaryBlue text-primaryWhite'>
      <div className='md:flex pl-[30px] sm:pl-0 justify-between pt-[5%] md:p-[5%] '>

        <div>
         <h3 className='mt-[5%] md:mt-0 text-[24px] font-extralight'> Easereads</h3>
         <div className='pt-[15px] text-[15px]'>
           <p> making reading easier, more efficient</p>
         <p> and more enjoyable for everyone</p>
         </div>
           <div className='flex gap-[15px] pt-[30px]'>
            <Instagram />
          <Facebook/>
          <Twitter />
           </div>
          
        </div>


        <div>
           <h4 className='text-[24px] font-extralight mt-[40px] sm:mt-0'> Links</h4>
           <div className='flex flex-col gap-[20px] pt-[10px]'>
             <p>About Us</p>
           <p>Contact Us</p>
           <p>Privacy Policy</p>
           <p>Terms of Service</p>
           </div>
           
        </div>

        <div className='mt-[40px] md:mt-0'>
       <h2 className='text-[24px] font-extralight'> Stay Updated with <span className='text-[#FF9F23]'>Easereads</span> </h2> 
        <p className='pt-[10px]'> Subscribe to our Newsletter for latest update, news releases and exclusive offers</p>
        <div className='pt-[40px]'>
           <input
        className='h-[35px] w-[200px] md:w-[300px] font-extrabold pl-[20px] rounded-[5px] bg-primaryWhite text-[12px] text-[#000]'
        placeholder='Email Address'
        />
        <button className='ml-[30px] h-[40px] sm:w-[15%] w-[22%]  p-1 rounded-[10px] bg-[#FF9F23]'> join us</button>
                <p className='pt-[30px]'>by clicking join us, you agree to the terms and conditions</p>

        </div>
       
        </div>
 
      </div>
       <div className='flex flex-col items-center gap-[18px] pb-[15px]' >
                      <div className='border w-[90%] mt-[8%] sm:mt-0'></div>
                <p>&copy; 2025 Easereads. All rights reserved.</p>
                </div>
      
    </footer>
  )
}

export default Footer