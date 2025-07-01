import React from 'react';
import Practice from '@/app/assets/images/practice.png';
import Button from './shared/button';
import { Whatsapp } from '@/app/assets/icons';

interface PromoCardProps {
  text1: string;
  text2: string;
  text3: string;
  text4: string;
  text5: string;
}

const PromoCard: React.FC<PromoCardProps> = ({ text1, text2, text3, text4, text5 }) => {
  return (
          <div className='bg-primaryWhite py-[100px] mt-[60px]'>
                             <div className='flex pl-[7%] gap-[20%]'>
                             <div className='w-[37%] flex flex-col gap-[35px] text-[17px]'>
                              <h2 className='text-[30px] font-bold mb-[20px]'> {text1} </h2>
                               <p>{text2} </p>
                               <p> {text3} </p>
                               <p> {text4}</p>
                               <p> {text5} </p>
                               <div className='flex gap-[40px]'>
                                 <Button text="Click to join" />
                               <Whatsapp />
                               </div>
                             </div>
                             <div>
                               <img src={Practice.src} alt='practice' height={620} width={620}/>
                             </div>
                             </div>
                             </div>
  );
};

export default PromoCard;
