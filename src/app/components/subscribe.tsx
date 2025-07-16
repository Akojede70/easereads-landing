// components/BlogCard.tsx
import React from 'react';
import Image from 'next/image';
import { Shelf } from '../assets/images';
import Button from './shared/button';
interface SubscribeProps {
  subscribe: string;
  text: string;
  companyName: string;
  click: string;
}


const subscribe: React.FC<SubscribeProps> = ({ companyName, text, subscribe, click }) => {
  return (
     <div
                                className="w-full h-[650px] relative"
                                style={{
                                  backgroundImage: `linear-gradient(to right, rgba(0,0.9,0.8,0.8), rgba(0,0,0,0)), url(${Shelf.src})`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center',
                                  backgroundRepeat: 'no-repeat'
                                }}
                              >
                              <div className=' px-[10px] sm:px-0 absolute top-1/2 sm:left-1/2 transform sm:-translate-x-1/2 -translate-y-1/2 text-primaryWhite text-center'>
                                <p className='text-[20px] sm:text-3xl font-bold mt-[20px] sm:mt-0'> {text} <span className='text-primaryYellow'>{companyName} </span> </p>
                                <p className='my-[30px] md:my-[20px] sm:text-[20px] lg:text-2xl'> {subscribe} </p>

                                <div className='flex flex-col md:flex-row items-center justify-center gap-[20px] '>
                                <input
                                      className='mt-[20px] sm:mt-0 h-[40px] w-[270px] md:w-[430px] md:font-extrabold pl-[20px] rounded-[5px] bg-primaryWhite text-[12px] text-[#000]'
                                      placeholder='Email Address'
                                      />
                                      <div className=''> 
                                        <Button text="Join Us" className='w-[130px] h-[40px]'/>
                                        </div>
                              </div>
                                      <p className=' mt-[15px] md:pr-[80px] text-[13px] sm:text-[20px]'> {click} </p>
                              </div>
                              </div>
  );
};

export default subscribe;
