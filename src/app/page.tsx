"use client"; 
import React from 'react'
import { BlogCard, Layout, PromoCard, ShopCard, VideoCard } from './components';
import { Book, RightArrow, Video, Whatsapp, Correction, Time, QuestionMark, PhysicsBook, VideoIcon, Passport, Stars, } from './assets/icons';
import { Blog,  } from '@/app/assets/images';
import {YoungLady, Practice, AnalyticsImage, ConversationImage, VideoImage, OnlineImage, BookImage, Readers, Shelf } from './assets/images';
import { ServiceCard, LearningCard } from './components';
import { Shared } from './components';
import { ReviewCard } from './components/card';
import Image from 'next/image';
import FAQAccordion from './components/accordion';
import { useRouter } from 'next/navigation';

const  {Button} = Shared
const Page = () => {
  const router = useRouter()
  return (
    <Layout>
              <div>
                {/* first appearance */}
              <section className="w-full relative h-[490px] sm:h-screen flex  overflow-hidden">
                <div className="absolute w-[39%] h-full md:h-full bg-gradient-to-r from-black  via-black/100 to-transparent z-10"></div>
                <div className="w-full h-full flex">
                  <div className="w-[20%] h-full"></div>
                  <div className="w-full h-full border-amber-300">
                    <Image src={YoungLady} alt="lady" className="w-full h-full sm:h-full" />
                  </div>
                </div>
  
                <div className='absolute mt-[8%] ml-[6%] z-10'>
                     <div className='w-[60%] pt-[55px] sm:pt-[150px] lg:pt-[10px]'>
                          <h2 className='md:text-5xl text-3xl md:font-bold font-medium text-primaryWhite'>Ace Your Exams with <span className='text-[#FF9F23]'>EaseReads</span></h2>
                     </div>
                          <div> 
                           <div className='w-[42%] sm:w-[38%] mt-[7%]'>
                          <p className='text-[15px] sm:text-[21px] text-primaryWhite'>Get access to the best study materials, past questions, and exam prep tools for JUPEB, IJMB, ICAN, and more.</p>
                           </div>
                          </div>
                          <div className='mt-[4%] sm:mt-[9%] w-full sm:flex gap-[30px]'>
                          <Button text="Start Reading " className='w-[40%]  sm:w-[20%]' onClick={ () =>  window.location.href = 'https://app.easereads.com?reading'}/>
                          <button className='mt-[30px] sm:mt-0 w-[w-30%] sm:w-[22%] h-[43%] p-[10px] border rounded-[8px] text-primaryWhite'> <span className='flex items-center justify-center gap-[10px] cursor-pointer' onClick={ () =>  window.location.href = 'https://app.easereads.com?exams'}> Practice Exams  <RightArrow/> </span> </button>
                          </div>
                                   <div className='mt-[20%] w-[150%] bg-primaryBlue rounded-[30px] text-primaryWhite hidden lg:flex justify-around align-center  p-[20px]'>
                            <div className='w-[28%] flex gap-[20px] border-r-2'>
                          <p className='text-2xl font-bold'> 30 + </p>
                          <div className='w-[25%]'>
                            <p >   Tutorial <span className='pl-[2px]'> Videos</span> </p>
                          </div>
                          
                            <Video  />
                            </div>
                           <div className='w-[28%] flex gap-[20px] border-r-2'>
                          <p className='text-2xl font-bold'> 12 + </p>
                          <div className='w-[30%]'>
                            <p >   Textbooks <span className='pl-[2px]'> Available</span> </p>
                          </div>
                          
                            <Book  />
                            </div>
                            <div>

                            <div className='w-[90%]'> <span className='text-xl font-bold'> Unlimited </span> Exam Practice </div>
                            </div>
                          </div>
                                      </div>

                              
                            </section>
          
                                {/* service overview */}
                            <section id="service-overview">
                            <div className='mb-[15%] sm:mb-0'>
                              <h2 className='text-[30px] font-bold ml-[7%] pt-[70px]'> Service Overview </h2>
                              <div className='px-[5%] sm:px-0 space-y-[40px] md:space-y-[20px] lg:space-y-0 md:flex flex-wrap items-center justify-center lg:gap-[10px]'>
                          <ServiceCard 
                          imageSrc={Readers}
                          title="IJMB"
                          description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
                          />
                            <ServiceCard 
                          imageSrc={Readers}
                          title="ICAN"
                          description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
                          />
                            <ServiceCard 
                          imageSrc={Readers}
                          title="JUPEB"
                          description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
                          href={'/jupeb'}
                          />
                            <ServiceCard 
                          imageSrc={Readers}
                          title="JAMB"
                          description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
                          />
                            </div>
                            </div>
                          </section>

                              {/*  About US */}
                             <section >
                              <div className='bg-[#DEE8F0] py-[50px] md:mt-[100px] lg:mt-0 lg:py-[100px]'>
                          <h2 className='text-[30px] font-bold mb-[20px] ml-[7%]'> About Us </h2>

                          <div className='lg:flex flex lg:flex-row flex-col-reverse pl-[7%] gap-[20%] '>

                          <div className='w-[90%] mt-[20px] lg:mt-0 lg:w-[37%] flex flex-col gap-[35px] text-[17px] md:text-[22px] lg:text-[17px] py-5'>
                            <p>Welcome to Easereads, where learning meets innovation! At our core, we are driven by a commitment to revolutionize your academic journey. Explore a wealth of resources, from textbooks to engaging videos and Easereads AI for instant clarity </p>
                            <p> Our User-friendly study planner and flexible exam options cater to your unique needs, ensuring a personalized approach to your academic goals. we are not just a platform; we are dynamic space designed to empower students.</p>
                            <p>Every feature, from Easereads AI to customizable exams, is crafted to make learning accessible, interactive, and enjoyable. Join us in this transformative experience</p>
                            <p> At Easereads, we believe in a future where education is limitless, and success is with in reach. Welcome to a platform that is redefining the way you learn and prepare for exams</p>
                            <div>
                              
                            </div>
                            <Button 
                            text="Learn More" 
                            className='w-[150px] lg:w-[200px] cursor-pointer'
                            onClick={() => router.push('/about')}
                            />
                          </div>
                          <div>
                            <Image src={Practice.src} alt='practice' height={620} width={620} className='w-[90%] lg:w-[620px]'/>
                          </div>
                          </div>
                          </div>
                          </section>
  
                             {/*  student excel */}
                          <section className='mt-[80px]'>
                            <div className='ml-[7%] sm:text-center mb-[60px]'>
                              <p className='text-[18px] sm:text-3xl font-bold py-[20px]'> we help the students excel </p>
                                <p className='text-[18px]'> we offer a smart learning platform that bring together. </p>

                            </div>
                            
                           <div className='w-[80%] mx-auto py-[30px] flex flex-wrap gap-5 items-center justify-center mb-[50px]'>
                            <LearningCard 
                            title1={'Textbooks to Help'}
                            title2={'You Gain Insights'}
                            description={"Get access to a curated library of textbooks across subjects and levels. Our materials are organized, concise, and easy to understand- making complex concepts approachable for every learner."}
                            bigIcon={BookImage}
                            />
                            <LearningCard 
                            title1={'Explanatory Videos'}
                            title2={'on Each Topic'}
                            description={"Learn visually with high-quality, topic-specific videos, Each lesson is designed to break down core ideas into digestible formats, helping you retain knowledge faster and more effectively."}
                            bigIcon={VideoImage}
                            />
                            <LearningCard 
                            title1={'Past Questions'}
                            title2={'and Answers'}
                            description={"Practice smarter with a growing collection of real exam past questions. Explore detailed solutions and pattern that give you a clearer understanding of what to expect and how to prepare confidently"}
                            bigIcon={ConversationImage}
                            />
                            <LearningCard 
                            title1={'Live Exam Practice'}
                            title2={'Software'}
                            description={"Simulate the real exam experience with our interactive exam platform. Track time, receive instant feedback, and monitor your scores to build the confidence you need before the big day."}
                            bigIcon={OnlineImage}
                            />
                            <LearningCard 
                            title1={'Weak & Strength Section'}
                            title2={'Identification'}
                            description={"Stop guessing amd start growing. Our analytics engine identifies your strong points and topics that need more attention, allowing you to focus your study time where it matters the most."}
                            bigIcon={AnalyticsImage}
                            />
                           </div>
                          </section>
                            
                            {/* promo section */}
                          <section>
                         <PromoCard 
                          text1={'JUPEB PROMO OFFER'}
                          text2={'Get undefined percent Discount offer to Purchase Jupeb'}
                          text3={'Textbooks for'}
                          text4 ={'Mathematics, Chemistry, Government '}
                          text5={'Promo end on the'}
                          text6={'14th of April, 2025'}
                          text7={'Get Offer Now'}
                          />

                          </section>

                              <section>
                             <div className='bg-primaryWhite py-[100px] mt-[60px]'>
                                                          <div className='flex lg:flex-row flex-col-reverse md:pl-[7%] gap-[15%]'>
                                                          <div className='mx-auto lg:mx-0 w-[85%] lg:w-[37%] flex flex-col gap-[35px] text-[17px]'>
                                                           <h2 className='text-[30px] font-bold mb-[20px]'> Join Our Whatsapp community for free </h2>
                                                            <p>Get help with Jupeb-related questions and study resources provided by easereads. </p>
                                                            <p> Connect with students from different schools for collaborative learning </p>
                                                            <p> Find motivation and support during your Jupeb exam preparation Journey</p>
                                                            <p> Stay informed about Jupeb exam important announcements </p>
                                                            <div className='flex gap-[40px]'>
                                                              <Button 
                                                              onClick={() => window.open('https://chat.whatsapp.com/IpVaZqvpmmp0wMq4copvrC', '_blank')}
                                                              text="Click to join" 
                                                              className='w-[150px] cursor-pointer' />
                                                            <Whatsapp />
                                                            </div>
                                                          </div>
                                                          <div className='mx-auto w-[300px] lg:w-[620px] mb-[50px] lg:mb-0'>
                                                            <Image src={Practice} alt='practice' height={620} width={620} />
                                                          </div>
                                                          </div>
                                                          </div>
                                </section>

                           <section className='bg-lightBlue'>
                            {/* market and video */}
                              <div>
                                <div className='px-[10%] sm:px-0 sm:w-[72.8%] pt-[70px] font-bold sm:ml-[14%] flex justify-between'>
                                <p className='text-[25px]'> Market Place</p>
                                 <p className='text-primaryBlue cursor-pointer underline'
                                 onClick={() => router.push('/market')}
                                 > See More</p>
                                </div>
                           
                               <p className='ml-[10%] sm:ml-[14%] py-[20px]'> Order Study Material</p>
                            <div className=' flex flex-col md:flex-row md:flex-wrap space-y-5  items-center justify-center gap-[20px]'>
                               <ShopCard 
                                href={"/market"}
                                book={<PhysicsBook/>}
                                courseType={"JUPEB"}
                                courseText={"Physics"}
                                price={"N 1500"}
                                description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, quia."}
                              />

                               <ShopCard 
                               href={"/market"}
                                book={<PhysicsBook/>}
                                courseType={"JUPEB"}
                                courseText={"Physics"}
                                price={"N 1500"}
                                description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, quia."}
                              />

                               <ShopCard 
                               href={"/market"}
                                book={<PhysicsBook/>}
                                courseType={"JUPEB"}
                                courseText={"Physics"}
                                price={"N 1500"}
                                description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, quia."}
                              />

                               <ShopCard 
                               href={"/market"}
                                book={<PhysicsBook/>}
                                courseType={"JUPEB"}
                                courseText={"Physics"}
                                price={"N 1500"}
                                description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, quia."}
                              />
                            </div>
                               

                          </div>

                            <div>
                             <div className='pt-[40px] sm:pt-[90px]'>
                              <div className='px-[7%] sm:px-0 sm:w-[72.8%] pt-[70px] font-bold sm:ml-[14%] flex justify-between'>
                                 <p className='w-[40%] sm:w-[45%] text-[18px] sm:text-3xl font-bold'> Recommended Videos for you</p>
                                   <p className=' text-primaryBlue font-bold underline'> See More</p>
                              </div>
                              
                              <p className='text-center md:text-left px-[5%] md:px-[14%] lg:w-[53%] pt-[10%] md:pt-[2%]'> Explore tailored knowledge with our recommended videos, enhancing your understanding of specific subject topics. Streamline your study sessions with content designed to amplify comprehension and boost academic success</p>
                             </div>
                               <div className='pb-[3%] flex flex-col md:flex-row md:flex-wrap space-y-5  items-center justify-center gap-[20px] mt-[30px] sm:mt-[20px]'>
                              
                              <VideoCard 
                              videoImage={<VideoIcon/>}
                              courseType={"JUPEB"}
                              courseSubject={"English"}
                              description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, quia."}
                              />
                              <VideoCard 
                              videoImage={<VideoIcon/>}
                              courseType={"JUPEB"}
                              courseSubject={"English"}
                              description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, quia."}
                              />
                              <VideoCard 
                              videoImage={<VideoIcon/>}
                              courseType={"JUPEB"}
                              courseSubject={"English"}
                              description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, quia."}
                              /><VideoCard 
                              videoImage={<VideoIcon/>}
                              courseType={"JUPEB"}
                              courseSubject={"English"}
                              description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, quia."}
                              />
                              </div>
                            </div>
                           </section>

                          {/* practice Exams Questions */}
                          <section>
                           <div className='bg-primaryWhite py-[100px] mt-[60px]'>
                          <div className='lg:flex lg:flex-row flex flex-col-reverse lg:pl-[7%] gap-[20%]'>
                          <div className='mx-auto lg:mx-0 w-[90%]  md:w-[90%] lg:w-[37%] flex flex-col gap-[35px] text-[17px]'>
                           <h2 className='mx-auto lg:mx-0 text-[20px]  lg:text-[30px] font-bold mb-[20px]'> Practice Exams Questions</h2>
                           <div className=' md:w-[90%]'>
                             <p>Prepare yourself for JUPEB test, Incourse-exams, mock and Jupeb main Exams by practicing previously asked questions and new question on any topic or Subject of your choice </p>
                           </div>

                           <div className='flex gap-[50px]'>
                            <div className='flex gap-[10px]'> <Time /> <p className='pt-[8px]'> 5,000+ Exams Questions </p>  </div>
                             <div className='flex gap-[10px]'>  <Correction/> <p className='pt-[8px]'> After Exam Correction </p> </div>
                            </div>
                            <div className='flex gap-[10px]'>  <QuestionMark/> <p className='pt-[8px]'> Lifetime access </p> </div>

                            
                            <div >
                              <Button 
                              onClick={() => router.push('/exams')}
                              text="Practice Exams" 
                              className='w-[44%] md:w-[90%] lg:w-[22%] cursor-pointer' />
                            </div>
                          </div>
                          <div className='mx-auto w-[300px] lg:w-[620px] mb-[50px] lg:mb-0'>
                            <Image src={Practice} alt='practice' height={620} width={620}/>
                          </div>
                          </div>
                          </div>
                          </section>


                            {/* review */}
                           <section className='bg-lightBlue'>
                            <div className='text-center lg:text-left'>
                            <p className='lg:pl-[10%] pt-[8%] text-[17px] md:text-[22px] lg:text-3xl font-bold'> User reviews and Success stories </p> 
                            </div>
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
                                <p className='text-[20px] sm:text-3xl font-bold mt-[20px] sm:mt-0'> Stay Updated with <span className='text-primaryYellow'>Easereads </span> </p>
                                <p className='my-[30px] md:my-[20px] sm:text-[20px] lg:text-2xl'> Subscriber to our Newsletter for latest update, news releases and exclusive offers </p>

                                <div className='flex flex-col md:flex-row items-center justify-center gap-[20px] '>
                                <input
                                      className='mt-[20px] sm:mt-0 h-[40px] w-[270px] md:w-[430px] md:font-extrabold pl-[20px] rounded-[5px] bg-primaryWhite text-[12px] text-[#000]'
                                      placeholder='Email Address'
                                      />
                                      <div className=''> 
                                        <Button text="Join Us" className='w-[130px] h-[40px]'/>
                                        </div>
                              </div>
                                      <p className=' mt-[15px] md:pr-[120px] text-[13px] sm:text-[15px]'> By Clicking Join Us, you agree to the terms and conditions </p>
                              </div>
                              </div>
                           </section>

                           <section className='bg-[#f5f5f5]'>
                            <div className='w-[76%] pt-[70px] font-bold ml-[12%] flex justify-between'>
                                <p className='text-[25px] font-bold'> Blog and News </p>
                                 <p className='text-primaryBlue cursor-pointer underline' onClick={() => router.push('/blog?tab=jupeb')}> See More</p>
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
                          </div>
                         
    </Layout>
   
  )
}

export default Page