import React from 'react'
import {Twitter, Facebook, Instagram} from '../assets/icons/'

const Footer = () => {
  return (
    <footer className='w-full h-[480px] bg-primaryBlue text-primaryWhite font-Open San'>
      <div className='flex justify-between pt-[5%] p-[120px] '>

        <div>
         <h3 className='text-[24px] font-extralight'> Easereads</h3>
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
           <h4 className='text-[24px] font-extralight'> Links</h4>
           <div className='flex flex-col gap-[20px] pt-[10px]'>
             <p>About Us</p>
           <p>Contact Us</p>
           <p>Privacy Policy</p>
           <p>Terms of Service</p>
           </div>
           
        </div>

        <div>
       <h2 className='text-[24px] font-extralight'> Stay Updated with <span className='text-[#FF9F23]'>Easereads</span> </h2> 
        <p className='pt-[10px]'> Subscribe to our Newsletter for latest update, news releases and exclusive offers</p>
        <div className='pt-[40px]'>
           <input
        className='h-[35px] w-[300px] font-extrabold pl-[20px] rounded-[5px] bg-primaryWhite text-[12px] text-[#000]'
        placeholder='Email Address'
        />
        <button className='pl-[30px]'> join us</button>
                <p className='pt-[30px]'>by clicking join us, you agree to the terms and conditions</p>

        </div>
       
        </div>
 
      </div>
       <div className='flex flex-col items-center gap-[18px] pb-[15px]' >
                      <div className='border w-[90%]'></div>
                <p>&copy; 2025 Easereads. All rights reserved.</p>
                </div>
      
    </footer>
  )
}

export default Footer