"use client"; 
import React from 'react'
import { Layout, LearningCard } from '../components'
import { Vision, Practice, Support, Affiliate, Interactive, Creator, Shake } from '../assets/images';
import {Shared} from '../components';
import { RightArrow } from '../assets/icons';
import Image from 'next/image';
const { Button} = Shared

const page = () => {
  return (
    <Layout>
       <section className="relative w-full h-[911px] bg-[#002e78] text-white overflow-hidden">
  <Image
    src={Practice} 
    alt="Students studying" 
    className="absolute inset-0 w-full h-full object-cover opacity-50" 
  />

  {/* Content */}
  <div className="w-full h-full pl-[10%] pt-[22%] relative z-10 flex flex-col">
    <h2 className="text-3xl font-bold text-[#FF9F23] mb-6">About Us</h2>
    <p className="w-[95%] sm:w-[55%] text-[18px] mb-4">
      Welcome to EaseReads, where learning meets innovation! At our core, we're driven by a commitment to revolutionize your academic journey. Explore a wealth of resources, from textbooks to engaging videos and EaseReads AI for instant clarity.
    </p>
    <p className="w-[95%] sm:w-[55%] text-[18px] mb-4">
      Our user-friendly study planner and flexible exam options cater to your unique needs, ensuring a personalized approach to your academic goals. We're not just a platform; we're a dynamic space designed to empower students.
    </p>
    <p className="w-[95%] sm:w-[55%] text-[18px] mb-4">
      Every feature, from EaseReads AI to customizable exams, is crafted to make learning accessible, interactive, and enjoyable. Join us in this transformative experience!
    </p>
    <p className="w-[95%] sm:w-[55%] text-[18px]">
      At EaseReads, we believe in a future where education is limitless, and success is within reach. Welcome to a platform that's redefining the way you learn and prepare for exams.
    </p>
  </div>
</section>

{/*  */}
     <section>
                                 <div className='bg-[#f5f5f5] py-[100px] pt-[60px]'>
                          <div className='lg:flex lg:flex-row flex flex-col-reverse lg:pl-[7%] gap-[20%]'>
                          <div className='mx-auto lg:mx-0 w-[90%]  md:w-[90%] lg:w-[37%] flex flex-col gap-[35px] text-[17px]'>
                           <h2 className='text-[30px] font-bold mb-[20px]'> Our Vision </h2>
                            <p>Guided by our passion for education, we envision Easereads as a leading force in redefining the future of learning. </p>
                            <p> Our vision is to create a global community of empowered learners who embrace knowledge with enthusiasm, curiosity, and confidence.</p>
                            <p> we aspire to be at the forefront of educational innovation, continually expanding our reach and impact, and contributing to a world where every student has the tools and support needed to thrive academically</p>
                            <div className='flex gap-[40px]'>
                              
                            </div>
                            

                          </div>
                          <div className='mx-auto w-[300px] lg:w-[620px] mb-[50px] lg:mb-0'>
                            <Image src={Vision} alt='practice' height={620} width={620}/>
                          </div>
                          </div>
                          </div>
                             </section>
  
                        {/* what we offer  */}
                             <section className='mt-[100px]'>
                              <div className='text-center'>
                                <p className='text-[30px] font-bold'> What We offer</p>
                                <p className='text-[19px] py-[35px]'>We offer a smart learning platform that brings together:</p>
                              </div>
                               <div className='px-[60px] py[30px] sm:flex flex-wrap items-center justify-center mb-[50px]'>
                                                          <LearningCard 
                                                          title1={'Support for'}
                                                          title2={'Educators'}
                                                          description={"Clear, concise, and engaging resources designed for better understanding and retention"}
                                                          bigIcon={Interactive}
                                                          />
                                                          <LearningCard 
                                                          title1={'Support for'}
                                                          title2={'Educators'}
                                                          description={"Tools to help teachers create, share, and track content effortlessly"}
                                                          bigIcon={Support}
                                                          />
                                                          <LearningCard 
                                                          title1={'Creator-Friendly'}
                                                          title2={'Market Place'}
                                                          description={"Earn by sharing your original educational content with students across the world"}
                                                          bigIcon={Creator}
                                                          />
                                                           <LearningCard 
                                                          title1={'Affiliate'}
                                                          title2={'Opportunities'}
                                                          description={"Promote learning and get rewarded-join our affiliate network to earn while making an impact"}
                                                          bigIcon={Affiliate}
                                                          />
                                                         </div>

                             </section>
                                   {/* join the easereads */}
                             <section>
                                <section>
                                                             <div className='bg-[#DEE8F0] py-[100px]'>                               
                                                         <div className='mx-auto lg:mx-0 w-[90%]  md:w-[90%] lg:flex  gap-[35px] text-[17px]'>

                                                           <div className='mx-auto w-[300px] lg:w-[620px] mb-[50px] lg:mb-0'>
                                                           <Image src={Shake} alt='practice' height={620} width={620}/>
                                                         </div>
                               
                                                         <div className='mx-auto lg:mx-0 w-[90%]  md:w-[90%] lg:w-[37%] flex flex-col gap-[35px] text-[17px]'>
                                                      <p className='text-3xl font-bold'> Join the Easereads </p>
                                                           <p className='text-17px'>We are building the future of learning- accesible, intelligent, and empowering for everyone Involved. whether you are here to study, teach, manage, or grow a community, Easreads gives you the tools and the interface to do it better.</p>
                                                           <p className='text-[15px] font-bold'> Easereads - Where Education Meets Experience </p>
                                                           {/* <Button text="Learn More" /> */}
                                                           <div className='w-[45%] sm:w-[22%] cursor-pointer text-center bg-primaryBlue p-[10px] rounded-[10px] text-primaryWhite'>
                                                                <button className='flex gap-[10px]'>Learn More <span className='pt-[7px]'> <RightArrow/> </span></button>
                                                            </div>
                                                         </div>
                                                        
                                                         </div>
                                                         </div>
                                                         </section>
                             </section>


    </Layout>
  )
}

export default page