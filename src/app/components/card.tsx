'use client'
import React from 'react';
import { Download, MarkIcon, OneIcon, ProductIcon, Stars } from '../assets/icons';
import Button from './shared/button';
import { BookImage } from '../assets/images';
import Image from 'next/image';
import { useRouter } from 'next/navigation';


interface LearningCardProps {
  bigIcon?: any;
  title1: string;
  title2: string;
  description: string;
}

export const LearningCard = ({ bigIcon, title1, title2,  description }: LearningCardProps ) => {
  return (
    <div className='w-[94%] md:w-[80%] lg:w-[23%] pb-[30px] flex flex-col gap-[15px] md:px-5 items-center md:justify-center mb-[20px] sm:ml-[20px] h-auto border border-gray-200 shadow-lg rounded-[10px]'>
      <Image src={bigIcon} alt='blog-image'className='pt-[30px]' width={50} height={80}  />
      <div className='text-center font-bold text-xl text-primaryBlue'>
            <p className='md:w-[250px]'>{title1}</p>
        <p className=''>{title2}</p>
      </div>
              <p className=' px-[20px] md:px-0 text-gray-700'>{description}</p>
    </div>
  );
};


interface ShopCardProps {
  book?: any;
  courseType: string;
  courseText: string;
  price: string;
  description: string;
  href?: any
}

export const ShopCard = ({ book, courseType, courseText,  description, price, href }: ShopCardProps ) => {
  const router = useRouter()
  return (
   <div 
   onClick={() => router.push(href)}
   className='pl-[20px] sm:ml-[20px] border w-[320px] h-[330px] bg-primaryWhite border-gray-200 shadow-lg rounded-[10px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'>
                              <div className='  flex gap-[20px] pt-[25px]' >
                                   {book}
                              <div className='flex flex-col gap-[13px]'>
                                <p className='border text-[13px] text-primaryWhite w-[60px] rounded-[12px] bg-primaryYellow p-[6px]'>{courseType}</p>
                                <p className='w-[30px] text-[18px] font-bold'>{courseText}</p>
                                <p className='text-primaryBlue font-bold'>{price}</p>
                              </div>
                              </div>
                              <p className='w-[270px] mt-[20px] ' >{description}</p>
                                <p className='text-primaryBlue pt-[20px]'> <span className='flex gap-[15px]'> View Product <span className='pt-[5px]'>< ProductIcon/> </span> </span> </p>
                                
                            </div>
  );
};

interface VideoCardProps {
  videoImage?: React.ReactNode
  courseType: string;
  courseSubject: string;
  description: string;
}

export const VideoCard = ({ videoImage, courseType, courseSubject,  description, }: VideoCardProps ) => {
  return (
   <div className='border mt-[20px] pl-[20px] sm:ml-[20px] w-[320px] h-[360px] bg-primaryWhite border-gray-200 shadow-lg rounded-[10px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'>
                          <div className='w-[200px] mt-[17px]'>
                            {videoImage}
                          </div>
                             <div className='pt-[12px] w-[260px] flex justify-between'>
                              <p className='border text-[13px] text-primaryWhite w-[60px] rounded-[12px] bg-primaryYellow p-[6px]'>{courseSubject}</p>
                              <p> {courseType}</p>
                             </div>
                              <p className='w-[270px] mt-[20px]' >{description}</p>
                                <p className='text-primaryBlue pt-[20px]'> <span className='flex gap-[15px]'> Watch Video <span className='pt-[5px]'>< ProductIcon/> </span> </span> </p>
                            </div>
  );
};


interface ReviewCardProps {
  passportImage?: React.ReactNode;
  star?: React.ReactNode;
  name: string;
  courseType: string;
  description: string;
}

export const ReviewCard = ({ passportImage, courseType,  description, star, name }: ReviewCardProps ) => {
  return (
    <div className='pl-[20px] ml-[20px] mt-[30px] border w-[310px] h-[300px] bg-primaryWhite border-gray-200 shadow-lg rounded-[10px]'>
                              <div className='flex pt-[35px] gap-[25px]'>
                                <div>
                                  {passportImage}
                                </div>
                                <div className='flex flex-col gap-[10px]'>
                                  <p className='text-[17px] font-bold'> {name}</p>
                                  <p className='text-[15px]'> {courseType}</p>
                                </div>
                              </div>
                              <div className='pt-[30px]'>
                                <p className='w-[90%]'> {description}</p>
                              </div>
                              <div className='w-[90%] border mt-[20px]'></div>
                              <div className='flex gap-[5px] pt-[20px] pb-[28px]'>
                                {star}
                                {star}
                                {star}
                              </div>
                              </div>
  );
};

                                interface SyallabusCardProps {
                              course: string;
                              description: string;
                              download: string
                            }

                            export const SyallabusCard = ({ course,  description, download }: SyallabusCardProps ) => {
                              return (
                              <div className=' w-[100%] sm:w-[80%] pl-[25px] pt-[30px]  pb-[30px] flex flex-col gap-[15px] mb-[20px] h-auto border border-gray-200 shadow-lg rounded-[10px]'>
                                  <div className='font-bold text-xl text-primaryBlue'>
                                        <p className='w-[250px]  text-primaryBlack border'>Syllabus for </p>
                                    <p className='w-[230px] border'>{course}</p>
                                  </div>
                                          <p className='w-[270px] text-gray-700 border'>{description}</p>
                                          <div className="flex gap-[10px] items-center border">
                                      <a 
                                        href={download} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-primaryBlue flex items-center gap-2 hover:underline"
                                      >
                                        <span>Download</span>
                                        <Download />
                                      </a>
                                    </div>
                                </div> 
                              );
                            };

               interface RecommendedCardProps {
                              headerText1: string;
                              headerText2: string;
                              descriptionText1: string;
                              descriptionText2: string;
                              recommendedText?: string;
                              benefit: string;
                              text1: string;
                              text2: string;
                              text3: string;
                              text4: string;
                            }

                            export const RecommendedCard = ({ headerText1, headerText2,  descriptionText1, descriptionText2, recommendedText, benefit, text1, text2, text3, text4 }: RecommendedCardProps ) => {
                              return (
                                <div className='relative pl-[30px] mb-[6%] w-[90%] md:w-[40%] lg:w-[18%] border-4 border-t-[15px] border-primaryBlue rounded-[15px] rounded-t-[5px] rounded-tl-lg'>
                              <p className="absolute bg-primaryYellow rounded-t-[10px] -top-[8.4%] sm:-top-[8%] lg:-top-[8.4%] left-[57%] sm:left-[52%] lg:left-[57%]  px-4 py-1 text-[17px] text-primaryWhite ">
                                                              {recommendedText}
                                                            </p>
                                                         <div className=''>
                                                          <p className='text-[25px] font-bold pt-[35px]'><span className='text-primaryYellow'> {headerText1} </span> {headerText2} </p>
                                                          <p className='pt-[20px] text-[18px]'> {descriptionText1} <span className='font-bold'> {descriptionText2} </span> </p>
                                                          <div className='pt-[30px]'>
                                                          <Button className='w-[275px]' text='Select'/>
                                                          </div>
                            
                                                          <p className='text-[20px] font-bold my-[25px]'> {benefit} </p>
                                                          
                                                          <div className='flex flex-col gap-[10px] mb-[80px]'>
                                                            <div className='flex gap-[10px]'>
                                                              <MarkIcon/>
                                                            <p className='w-[84%] text-[19px]'> {text1}</p>
                                                            </div>
                            
                                                              <div className='flex gap-[10px]'>
                                                              <MarkIcon/>
                                                            <p className='w-[84%] text-[19px]'> {text2} </p>
                                                            </div>
                                                            
                                                            <div className='flex gap-[10px]'>
                                                              <MarkIcon/>
                                                            <p className='w-[84%] text-[19px]'> {text3} </p>
                                                            </div>
                            
                                                              <div className='flex gap-[10px]'>
                                                              <MarkIcon/>
                                                            <p className='w-[85%] text-[19px]'> {text4} </p>
                                                            </div>
                                                           
                                                             
                                                          </div>
                                                         </div> 
                                                         </div>

                              );
                            };

                            interface NonRecommendedCardProps {
                              headerText1: string;
                              headerText2: string;
                              descriptionText1: string;
                              descriptionText2: string;
                              benefit: string;
                              text1: string;
                              text2: string;
                              text3: string;
                              text4: string;
                            }

                            export const NonRecommendedCard = ({ headerText1, headerText2,  descriptionText1, descriptionText2, benefit, text1, text2, text3, text4 }: NonRecommendedCardProps ) => {
                              return (
                                                         <div className='pl-[30px] mb-[6%] w-[90%] md:w-[40%] lg:w-[18%]  border-gray-300 shadow-md border-t-[15px] border-primaryBlue rounded-[6px] rounded-t-[20px]'>
                                                          <p className='text-[25px] font-bold pt-[35px]'><span className='text-primaryYellow'> {headerText1} </span> {headerText2} </p>
                                                          <p className='pt-[20px] text-[18px]'> {descriptionText1} <span className='font-bold'> {descriptionText2} </span> </p>
                                                          <div className='pt-[30px]'>
                                                          <Button className='w-[275px]' text='Select'/>
                                                          </div>
                            
                                                          <p className='text-[20px] font-bold my-[25px]'> {benefit} </p>
                                                          
                                                          <div className='flex flex-col gap-[10px] mb-[80px]'>
                                                            <div className='flex gap-[10px]'>
                                                              <MarkIcon/>
                                                            <p className='w-[84%] text-[19px]'> {text1}</p>
                                                            </div>
                            
                                                              <div className='flex gap-[10px]'>
                                                              <MarkIcon/>
                                                            <p className='w-[84%] text-[19px]'> {text2} </p>
                                                            </div>
                                                            
                                                            <div className='flex gap-[10px]'>
                                                              <MarkIcon/>
                                                            <p className='w-[84%] text-[19px]'> {text3} </p>
                                                            </div>
                            
                                                              <div className='flex gap-[10px]'>
                                                              <MarkIcon/>
                                                            <p className='w-[85%] text-[19px]'> {text4} </p>
                                                            </div>
                                                           
                                                             
                                                          </div>
                                                         </div> 
                              );
                            };


interface ProcessCardProps {
                              headerText: string;
                              description: string;
                              icon: any;
                            }

                            export const ProcessCard = ({ headerText, description, icon }: ProcessCardProps ) => {
                              return (
                                            <div className='bg-primaryWhite shadow-md h-[150px] sm:h-[150px] rounded-[10px] w-[270px] sm:w-[600px] text-[14px] sm:text-[17px]'>
                                              <div className='flex justify-center gap-[10px] sm:gap-[30px] pt-[30px]'>
                                                <Image src={icon} alt="book" width={45} height={60}/>
                                                <div className='flex flex-col'>
                                                  <p className='text-[18px] text-primaryBlue'> {headerText}</p>
                                              <p className='w-[200px] sm:w-[400px]'> {description} </p>
                                                </div>
                                              </div>
                                              </div>
                              );
                            };



export default SyallabusCard;




