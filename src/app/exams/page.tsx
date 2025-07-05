import React from 'react'
import { BlogCard, Layout } from '../components'
import { ReviewCard } from '../components/coursecard'
import { Correction, Passport, QuestionMark, Stars, Time } from '../assets/icons'
import { Blog, Practice, Shelf, Typing } from '../assets/images'
import FAQAccordion from '../components/accordion'
import Button from '../components/shared/button'

const page = () => {
  return (
    <Layout>

      <section >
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
                                                               <div className='absolute mx-auto flex items-center justify-center top-[76%] bg-primaryWhite rounded-[200px] h-[75px] w-[1000px]'>
                                                                  <div className='text-primaryBlack flex items-center justify-center gap-[20px]'>
                                                                <div className='flex gap-[10px]'> <QuestionMark /><p className='pt-[8px]'> 5,000+ Exams Questions</p> </div>
                                                                <div className='flex gap-[10px]'>  <Correction/> <p className='pt-[8px]'> After Exam Correction </p> </div>
                                                                <div className='flex gap-[10px]'> <Time /><p className='pt-[8px]'>Lifetime access</p> </div>
                                                                  </div>
                                                              </div>
                                                               </div>
                                                            </section>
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