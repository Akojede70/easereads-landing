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
  text6: string;
  text7: string;
}

const PromoCard: React.FC<PromoCardProps> = ({ text1, text2, text3, text4, text5, text6, text7 }) => {
  return (
            <div className="my-[150px] flex items-center justify-center h-[500px] bg-white">
                          <div className="relative w-full h-full bg-gradient-to-r from-[#106EBE] to-[#FF9F23] text-white text-center overflow-hidden">
                            <div className="absolute top-0 left-0 w-1/2 h-full bg-[#FF9F23] transform -skew-x-15 origin-bottom-left"></div>
                            <div className="absolute top-0 right-0 w-[70%] h-full bg-[#106EBE] transform skew-x-15 origin-bottom-right"></div>
                            <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
                              <h2 className="text-4xl font-bold mb-2"> {text1} </h2>
                              <p className="text-[18px]"> { text2}</p>
                              <p className="text-[18px] mb-[30px]"> {text3} <span className='font-bold'> {text4}  </span></p>
                              <p className="text-md mb-4 font-bold">{text5} <span className='text-[#FF9F23]'> {text6}</span></p>
                              <button className="bg-[#FF9F23] mt-[20px] text-white font-semibold py-2 px-6 rounded-[10px] hover:bg-yellow-600 transition duration-300">
                                {text7}
                              </button>
                            </div>
                          </div>
                        </div>
  );
};

export default PromoCard;
