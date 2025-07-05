import React from 'react'
import { BlogCard, Layout } from '../components'
import { ProcessCard, ReviewCard } from '../components/card'
import { Correction, Passport, QuestionMark, Stars, Time, Book, OneIcon, TwoIcon, ThreeIcon, FourIcon, QuestionIcon, PerfectionIcon, RingIcon} from '../assets/icons'
import { Blog, Practice, Shelf, Typing, BookImage, VideoImage, ConversationImage, OnlineImage, Sitting } from '../assets/images'
import FAQAccordion from '../components/accordion'
import Button from '../components/shared/button'

const page = () => {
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
                                                                 <p className='text-[60px]'> Practice </p>
                                                                 <p className='text-[70px]'> <span className='text-primaryYellow'> English </span> Exams</p>
                                                                 <p className='text-[60px] mb-[25px]'> Questions </p>
                                                                 <p> Prepare yourself for JUPEB test, Incourse-exams, mock and Jupeb main Exams by practicing </p>
                                                                 <p className='mt-[20px] mb-[35px]'> previously asked questions and new question on any topic or Subject of your choice </p>
                                                                 <div className='flex items-center justify-center'>
                                                                 <Button className='w-[360px]' text={'Click to Practice'}/>
                                                                 </div>
                                                                </div>
                                                               </div>
                                                               <div className='flex justify-center items-center'>
                                                               <div className='absolute mx-auto flex items-center justify-center top-[7%5] bg-primaryWhite rounded-[200px] h-[75px] w-[1000px]'>
                                                                  <div className='text-primaryBlack flex items-center justify-center gap-[20px]'>
                                                                <div className='flex gap-[10px]'> <QuestionMark /><p className='pt-[8px]'> 5,000+ Exams Questions</p> </div>
                                                                <div className='flex gap-[10px]'>  <Correction/> <p className='pt-[8px]'> After Exam Correction </p> </div>
                                                                <div className='flex gap-[10px]'> <Time /><p className='pt-[8px]'>Lifetime access</p> </div>
                                                                  </div>
                                                              </div>
                                                               </div>
                                                            </section>


                                        <section className='bg-white space-y-[20px] py-[100px] pl-[20px'>
                                         <div className="flex flex-col items-center w-full">
  <h2 className="text-[25px] text-center mb-8 font-bold">How it works</h2>

  <div className="flex gap-[40px] items-start mb-8">
    <div className="pt-[40px]">
      <OneIcon />
    </div>
    <ProcessCard 
      icon={BookImage.src}
      headerText="Easy Start Process"
      description="Navigate to Exam page on your Dashboard to read exam instruction."
    />
  </div>

  <div className="flex gap-[40px] items-start mb-8">
    <div className="pt-[40px]">
      <TwoIcon />
    </div>
    <ProcessCard 
      icon={VideoImage.src}
      headerText="Select Topics"
      description="Follow instructions to select subject, section and any topic of your choice and wait for exam questions."
    />
  </div>

  <div className="flex gap-[40px] items-start mb-8">
    <div className="pt-[40px]">
      <ThreeIcon />
    </div>
    <ProcessCard 
      icon={ConversationImage.src}
      headerText="Attempt Question"
      description="Read through all exams question and answer all under the stipulated time."
    />
  </div>

  <div className="flex gap-[40px] items-start">
    <div className="pt-[40px]">
      <FourIcon />
    </div>
    <ProcessCard 
      icon={OnlineImage.src}
      headerText="View Result"
      description="Wait for your exam result to go through and restart the process to see another set of questions to attempt."
    />
  </div>
</div>

                                        </section>
                       {/* our program */}
                                        <section>
                                          <div className='bg-primaryWhite py-[100px]'>
                                                                    <div className=' flex item-center justify-center gap-[5%]'>
                                                                    <div className='w-[37%] flex flex-col gap-[10px] text-[17px]'>
                                                                     <h2 className='text-[30px] font-bold w-[80%] text-primaryBlue'> The most powerful tool to scale your PROGRAM</h2>
                                                                     <div className='w-[90%]'>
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
                                                                      <img src={Sitting.src} alt='practice' height={220} width={620}/>
                                                                    </div>
                                                                    </div>
                                                                    </div>
                                        </section>
       
                                  <section className='bg-lightBlue'>
                                                             <p className='pl-[11%] pt-[8%] text-3xl font-bold'> User reviews and Success stories </p> 
                                                             <div className='flex gap-[70px] justify-center items-center pt-[2%] pb-[10%]'>
                                 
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
                                                           
                                                               <div
                                                                 className="w-full h-[650px] relative"
                                                                 style={{
                                                                   backgroundImage: `linear-gradient(to right, rgba(0,0.9,0.8,0.8), rgba(0,0,0,0)), url(${Shelf.src})`,
                                                                   backgroundSize: 'cover',
                                                                   backgroundPosition: 'center',
                                                                   backgroundRepeat: 'no-repeat'
                                                                 }}
                                                               >
                                                               <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primaryWhite text-center'>
                                                                 <p className='text-3xl font-bold'> Stay Updated with <span className='text-primaryYellow'>Easereads </span> </p>
                                                                 <p className='my-[20px]'> Subscriber to our Newsletter for latest update, news releases and exclusive offers </p>
                                 
                                                                 <div className='flex gap-[20px]'>
                                                                 <input
                                                                       className='h-[40px] w-[430px] font-extrabold pl-[20px] rounded-[5px] bg-primaryWhite text-[12px] text-[#000]'
                                                                       placeholder='Email Address'
                                                                       />
                                                                       <Button text="Join Us" />
                                                               </div>
                                                                       <p className='text-[13px] mt-[15px] pr-[80px]'> By Clicking Join Us, you agree to the terms and conditions </p>
                                                               </div>
                                                               </div>
                                                            </section>
                                 
                                                            <section className='bg-[#f5f5f5]'>
                                                             <div className='w-[76%] pt-[70px] font-bold ml-[12%] flex justify-between'>
                                                                 <p className='text-[25px] font-bold'> Blog and News </p>
                                                                  <p className='text-primaryBlue'> See More</p>
                                                                 </div>
                                                                 <div className='flex item-center justify-center gap-[30px] pt-[50px] pb-[130px]'>
                                                                  
                                                                   <BlogCard
                                                                   imageSrc={Blog.src}
                                                                   title="How to Answer Objection Rightly"
                                                                   date="April 12th 2025"
                                                                   description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda."
                                                                 />
                                 
                                                                 <BlogCard
                                                                   imageSrc={Blog.src}
                                                                   title="Mastering Negotiation Skills"
                                                                   date="May 5th 2025"
                                                                   description="Learn how to navigate high-stakes conversations with confidence and strategy."
                                                                 />
                                                                 <BlogCard
                                                                   imageSrc={Blog.src}
                                                                   title="Mastering Negotiation Skills"
                                                                   date="May 5th 2025"
                                                                   description="Learn how to navigate high-stakes conversations with confidence and strategy."
                                                                 />
                                                                 <BlogCard
                                                                   imageSrc={Blog.src}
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