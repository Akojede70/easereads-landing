'use client'
import React from 'react'
import { BlogCard, Layout, Subscribe } from '../components'
import { ProcessCard, ReviewCard } from '../components/card'
import { Correction, Passport, QuestionMark, Stars, Time, Book, OneIcon, TwoIcon, ThreeIcon, FourIcon, QuestionIcon, PerfectionIcon, RingIcon} from '../assets/icons'
import { Blog, Practice, Shelf, Typing, BookImage, VideoImage, ConversationImage, OnlineImage, Sitting } from '../assets/images'
import FAQAccordion from '../components/accordion'
import Button from '../components/shared/button'
import Image from 'next/image'
import { useRouter } from 'next/navigation';
 
const page = () => {
  const router = useRouter()
  return (
    <Layout>
        <section >
                                                               <div
                                                                 className="w-full h-[650px] relative"
                                                                 style={{
                                                                   backgroundImage: `linear-gradient(to right, rgba(0,0.9,0.8,0.8), rgba(0,0,0,0)), url(${Typing.src})`,
                                                                   backgroundSize: 'cover',
                                                                   backgroundPosition: 'center',
                                                                   backgroundRepeat: 'no-repeat'
                                                                 }}
                                                               >
                                                               <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primaryWhite text-center'>
                                                                 <p className='text-[40px] sm:text-[50px] lg::text-[60px]'> Practice </p>
                                                                 <p className='text-[40px] sm:text-[40px] lg:text-[70px]'> <span className='text-primaryYellow'> English </span> Exams</p>
                                                                 <p className='text-[40px] sm:text-[40px] lg:text-[60px] mb-[25px]'> Questions </p>
                                                                 <p className='sm:text-[22px] lg:text-[17px]'> Prepare yourself for JUPEB test, Incourse-exams, mock and Jupeb main Exams by practicing </p>
                                                                 <p className='mt-[20px] mb-[35px] sm:text-[22px] lg:text-[17px]'> previously asked questions and new question on any topic or Subject of your choice </p>
                                                                 <div className='flex items-center justify-center'>
                                                                 <Button className='w-[300px] sm:w-[360px]' text={'Click to Practice'}/>
                                                                 </div>
                                                                </div>
                                                               </div>
                                                               <div className='flex justify-center items-center'>
                                                               <div className='hidden lg:block absolute mx-auto lg:flex items-center justify-center top-[75%] bg-primaryWhite rounded-[200px] h-[75px] w-[1000px]'>
                                                                  <div className='text-primaryBlack flex items-center justify-center pt-[15px] gap-[20px]'>
                                                                <div className='flex gap-[10px]'> <QuestionMark /><p className='pt-[8px]'> 5,000+ Exams Questions</p> </div>
                                                                <div className='flex gap-[10px]'>  <Correction/> <p className='pt-[8px]'> After Exam Correction </p> </div>
                                                                <div className='flex gap-[10px]'> <Time /><p className='pt-[8px]'>Lifetime access</p> </div>
                                                                  </div>
                                                              </div>
                                                               </div>
                                                            </section>


                                        <section className='bg-white space-y-[20px] py-[100px] sm:pl-[20px'>
                                         <div className="flex flex-col items-center w-full">
                                          <h2 className="text-[25px] text-center mb-8 font-bold">How it works</h2>

                                          <div className="flex gap-[10px] sm:gap-[40px] items-start mb-8">
                                            <div className="pt-[40px]">
                                              <OneIcon />
                                            </div>
                                            <ProcessCard 
                                              icon={BookImage}
                                              headerText="Easy Start Process"
                                              description="Navigate to Exam page on your Dashboard to read exam instruction."
                                            />
                                          </div>

                                          <div className="flex gap-[10px] sm:gap-[40px] items-start mb-8">
                                            <div className="pt-[40px]">
                                              <TwoIcon />
                                            </div>
                                            <ProcessCard 
                                              icon={VideoImage}
                                              headerText="Select Topics"
                                              description="Follow instructions to select subject, section and any topic of your choice and wait for exam questions."
                                            />
                                          </div>

                                          <div className="flex gap-[10px] sm:gap-[40px] items-start mb-8">
                                            <div className="pt-[40px]">
                                              <ThreeIcon />
                                            </div>
                                            <ProcessCard 
                                              icon={ConversationImage}
                                              headerText="Attempt Question"
                                              description="Read through all exams question and answer all under the stipulated time."
                                            />
                                          </div>

                                          <div className="flex gap-[10px] sm:gap-[40px] items-start">
                                            <div className="pt-[40px]">
                                              <FourIcon />
                                            </div>
                                            <ProcessCard 
                                              icon={OnlineImage}
                                              headerText="View Result"
                                              description="Wait for your exam result to go through and restart the process to see another set of questions to attempt."
                                            />
                                          </div>
                                        </div>

                                        </section>
                       {/* our program */}
                                        <section>
                                          <div className='bg-primaryWhite py-[100px]'>
                                                                    <div className='lg:flex lg:flex-row flex flex-col-reverse lg:pl-[7%] gap-[20%]  item-center justify-center '>
                                                                    <div className='pl-[10%] lg:pl-0 mx-auto lg:mx-0 w-[100%] lg:w-[37%] flex flex-col gap-[10px] text-[17px]'>
                                                                     <h2 className=' text-[17px] md:text-[20px] lg:text-[30px] font-bold w-[80%] text-primaryBlue'> The most powerful tool to scale your PROGRAM</h2>
                                                                     <div className=' w-[90%]'>
                                                                       <p >Prepare yourself for jupeb forthcoming exams</p>
                                                                     </div>
                                          
                                                                     <div className='mt-[20px]'>
                                                                      <div className='flex gap-[15px] '> <QuestionIcon /> 
                                                                      <div className='flex flex-col gap-[15px]'>
                                                                         <p className='font-bold'> Likely Exams Question </p> 
                                                                      <p className='w-[80%]'> Some of the questions you will practice will likely come out in your exam </p>
                                                                      </div>
                                                                      </div>
                                                                      <div className='flex gap-[15px] pt-[35px]'> <PerfectionIcon /> 
                                                                      <div className='flex flex-col gap-[15px]'>
                                                                         <p className='font-bold'> Perfection </p> 
                                                                      <p className='w-[80%]'> Engaging in our exams prepare you for the final exam. </p>
                                                                       
                                                                      </div>
                                                                      </div>
                                                                      <div className='flex gap-[15px] pt-[35px]'> <RingIcon /> 
                                                                      <div className='flex flex-col gap-[15px]'>
                                                                         <p className='font-bold'> Knowledge Base </p> 
                                                                      <p className='w-[80%]'> Practicing likely questions help prepare you mentally for exams </p>
                                                                       
                                                                      </div>
                                                                      </div>
                                                                      </div>
                                                                      
                                                                    </div>
                                                                    <div >
                                                                      <Image src={Sitting} alt='practice' height={220} width={620}/>
                                                                    </div>
                                                                    </div>
                                                                    </div>
                                        </section>
       
                                  <section className='bg-lightBlue'>
                                                             <p className='pl-[11%] pt-[8%] text-3xl font-bold'> User reviews and Success stories </p> 
                                                             <div className='w-[92%] mx-auto lg:mx-0 md:flex flex-wrap gap-[30px] justify-center items-center pt-[2%] pb-[10%]'>
                                 
                                                               <ReviewCard
                                                               passportImage={<Passport/>}
                                                               name={"Dorcas Adebisi"}
                                                               courseType={'JUPEB'}
                                                               description='EaseReads helped me pass JUPEB on my first try. The textbooks are gold!'
                                                               star={<Stars/>}
                                                               />
                                 
                                                               <ReviewCard
                                                               passportImage={<Passport/>}
                                                               name={"John D"}
                                                               courseType={'ICAN'}
                                                               description='ICAN exams felt easier with the practice tools and videos provided by easereads to ace the exams'
                                                               star={<Stars/>}
                                                               />
                                 
                                                               <ReviewCard
                                                               passportImage={<Passport/>}
                                                               name={"Sarah Adebayo"}
                                                               courseType={'IJMB'}
                                                               description='Flexible and Comprehensive! The site flexibility to take exams on any subject, or topic is a game-changer'
                                                               star={<Stars/>}
                                                               />
                                 
                                                               <ReviewCard
                                                               passportImage={<Passport/>}
                                                               name={"Samuel Ochigo"}
                                                               courseType={'JUPEB'}
                                                               description='Easereads helped me pass JUPEB with ease The textbooks and WhatsApp group were lifesavers'
                                                               star={<Stars/>}
                                                               />
                                 
                                                                                           </div>      
                                                            </section>
                                                               {/* updated Easereads */}
                                                            <section >
                                                               <Subscribe 
                                                               subscribe={'Subscribe to our Newsletter for latest update, news releases and exclusive offers'}
                                                              text={'Stay Updated with'}
                                                              companyName={'Easereads'}
                                                              click={' By Clicking Join Us, you agree to the terms and conditions'}
                                                               />
                                                            </section>
                                 
                                                            <section className='bg-[#f5f5f5]'>
                                                             <div className='w-[76%] pt-[70px] font-bold ml-[12%] flex justify-between'>
                                                                 <p className='text-[25px] font-bold'> Blog and News </p>
                                                                  <p className='text-primaryBlue cursor-pointer'  onClick={() => router.push('/market')} > See More</p>
                                                                 </div>
                                                                 <div className='space-y-[10%] sm:space-y-0 px-[5%] md:px-0 flex flex-wrap item-center justify-center gap-[30px] pt-[50px] pb-[130px]'>
                                                                  
                                                                   <BlogCard
                                                                   imageSrc={Blog}
                                                                   title="How to Answer Objection Rightly"
                                                                   date="April 12th 2025"
                                                                   description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda."
                                                                 />
                                 
                                                                 <BlogCard
                                                                   imageSrc={Blog}
                                                                   title="Mastering Negotiation Skills"
                                                                   date="May 5th 2025"
                                                                   description="Learn how to navigate high-stakes conversations with confidence and strategy."
                                                                 />
                                                                 <BlogCard
                                                                   imageSrc={Blog}
                                                                   title="Mastering Negotiation Skills"
                                                                   date="May 5th 2025"
                                                                   description="Learn how to navigate high-stakes conversations with confidence and strategy."
                                                                 />
                                                                 <BlogCard
                                                                   imageSrc={Blog}
                                                                   title="Mastering Negotiation Skills"
                                                                   date="May 5th 2025"
                                                                   description="Learn how to navigate high-stakes conversations with confidence and strategy."
                                                                 />
                                                                 </div>
                                                             
                                                            </section>
                                 
                                                            <section className='mb-[100px]'>
                                                             <p className='text-center text-[25px] font-bold mt-[100px]'> Frequently Asked Questions </p>
                                 
                                                             <div>
                                                               <FAQAccordion />
                                                             </div>
                                                            </section>
    </Layout>
  )
}

export default page