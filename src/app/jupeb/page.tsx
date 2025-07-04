import React from 'react'
import { BlogCard, Layout, LearningCard, MarketCard, NonRecommendedCard, RecommendedCard, ShopCard, SyallabusCard, VideoCard } from '../components'
import { AnalyticsImage, BookImage, ConversationImage, Group, Live, MarketVideo, OnlineImage, VideoImage, PhysicsBook, Schoolgirl, Practice, Blog, Shelf } from '../assets/images'
import  Button   from '../components/shared/button'
import { Correction, Download, MarkIcon, Passport, QuestionMark, RightArrow, Stars, Time, VideoIcon, } from '../assets/icons';
import FAQAccordion from '../components/accordion';
import { ReviewCard } from '../components/coursecard';
// import SyallabusCard from '../components/coursecard';


const page = () => {
  return (
    <Layout>
       <section className="w-full relative h-screen flex  overflow-hidden">
                <div className="absolute w-[52%] h-full bg-gradient-to-r from-[#106EBE] via-[#106EBE]/10 via-[#106EBE]/100 to-transparent z-10"></div>
                <div className="w-full h-full flex">
                  <div className="w-[20%] h-full"></div>
                  <div className="w-[80%] h-full border-amber-300">
                    <img src={Group.src} alt="lady" className="w-[1520] h-[911px]" />
                  </div>
                </div>
  
                <div className='absolute mt-[17%] ml-[10%] z-10'>
                     <div className='w-[40%]'>
                          <h2 className='text-5xl font-bold text-primaryWhite'>Text Books & Videos Available for all JUPEB</h2>
                     </div>
                          <div> 
                           <div className='w-[38%] mt-[7%]'>
                          <p className='text-[17px] text-primaryWhite'>Join other students in reading all topics in 001, 002, 003, 004 for all subject combination</p>
                           </div>
                          </div>
                          <div className='mt-[9%] w-full flex gap-[30px]'>
                          <Button className="bg-primaryYellow " text="start Reading" />
                          <button className=' w-[22%] p-[10px] border rounded-[8px] text-primaryWhite'> <span className='flex items-center justify-center gap-[10px]'> Practice Exams  <RightArrow/> </span> </button>
                          </div>
                                      </div>
                            </section>

                             {/*  students excel */}
                            <section className='mt-[80px]'>
                                                        <div className='text-center mb-[60px]'>
                                                          <p className='text-3xl font-bold py-[20px]'> we help the students excel </p>
                                                            <p className='text-[18px]'> we offer a smart learning platform that bring together. </p>
                            
                                                        </div>
                                                        
                                                       <div className='py[40px] flex items-center justify-center mb-[50px]'>
                                                        <LearningCard 
                                                        title1={'Textbooks to Help'}
                                                        title2={'You Gain Insights'}
                                                        description={"Get access to a curated library of textbooks across subjects and levels. Our materials are organized, concise, and easy to understand- making complex concepts approachable for every learner."}
                                                        bigIcon={BookImage.src}
                                                        />
                                                        <LearningCard 
                                                        title1={'Explanatory Videos'}
                                                        title2={'on Each Topic'}
                                                        description={"Learn visually with high-quality, topic-specific videos, Each lesson is designed to break down core ideas into digestible formats, helping you retain knowledge faster and more effectively."}
                                                        bigIcon={VideoImage.src}
                                                        />
                                                        <LearningCard 
                                                        title1={'Past Questions'}
                                                        title2={'and Answers'}
                                                        description={"Practice smarter with a growing collection of real exam past questions. Explore detailed solutions and pattern that give you a clearer understanding of what to expect and how to prepare confidently"}
                                                        bigIcon={ConversationImage.src}
                                                        />
                                                       </div>
                                                       <div className='flex items-center justify-center mb-[70px]'>
                                                        <LearningCard 
                                                        title1={'Live Exam Practice'}
                                                        title2={'Software'}
                                                        description={"Simulate the real exam experience with our interactive exam platform. Track time, receive instant feedback, and monitor your scores to build the confidence you need before the big day."}
                                                        bigIcon={OnlineImage.src}
                                                        />
                                                        <LearningCard 
                                                        title1={'Weak & Strength Section'}
                                                        title2={'Identification'}
                                                        description={"Stop guessing amd start growing. Our analytics engine identifies your strong points and topics that need more attention, allowing you to focus your study time where it matters the most."}
                                                        bigIcon={AnalyticsImage.src}
                                                        />
                                                         <LearningCard 
                                                        title1={'Join Our Monthly Live'}
                                                        title2={'Sessions'}
                                                        description={"Connect with expert educators in live, interactive sessions each month-get real-time guidance, ask questions, and get more insight and also stay motivated, to prepare for the future ahead"}
                                                        bigIcon={Live.src}
                                                        />
                                                       </div>
                                                      </section>

                                                      <section className='bg-[#f5f5f5] pb-[6%]'>
                                                        <p className='pl-[14%] text-[25px] font-bold pt-[5%] pb-[1%]'> Syllabus for all Jupeb Subjects </p>
                                                            <div className='flex items-center justify-center gap-[20px] pt-[20px]'>
                                                         <SyallabusCard 
                                                           course={"Physics"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern physics. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Chemistry"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Chemistry. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Mathematics"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Mathematics. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Account"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Biology. "}
                                                         />
                                                         </div>
                                                         <div className='flex items-center justify-center gap-[20px] pt-[20px]'>
                                                         <SyallabusCard 
                                                           course={"Economics"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern physics. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Lit-In-Eng"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Chemistry. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Business Studies"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Mathematics. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Visual Art"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Biology. "}
                                                         />
                                                         </div>
                                                         <div className='flex items-center justify-center gap-[20px] pt-[20px]'>
                                                         <SyallabusCard 
                                                           course={"Economics"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern physics. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Lit-In-Eng"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Chemistry. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Business Studies"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Mathematics. "}
                                                         />
                                                          <SyallabusCard 
                                                           course={"Visual Art"}
                                                           description={"This syllabus offers a comprehensive overview of fundamental and advance concepts in Physics, Covering various Topics such as mechanics, thermodynamics, electromagnetism, optics, and modern Biology. "}
                                                         />
                                                         </div>
                                                      </section>
                                    <section className='bg-lightBlue'>
                                                                {/* market and video */}
                                                                  <div>
                                                                    <div className='w-[70%] pt-[70px] font-bold ml-[15%] flex justify-between'>
                                                                    <p className='text-[20px]'> Market Place</p>
                                                                     <p className='text-primaryBlue'> See More</p>
                                                                    </div>
                                                               
                                                                   <p className='ml-[15%] py-[20px]'> Order Study Material</p>
                                                                <div className='flex  items-center justify-center gap-[50px]'>
                                                                  
                                                                  <MarketCard
                                                                          imageSrc={PhysicsBook.src}
                                                                          name="JUPEB"
                                                                          price='N 1,500'
                                                                          title="Physics Textbook"
                                                                          description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"
                                                                        />
                                                                        <MarketCard
                                                                          imageSrc={PhysicsBook.src}
                                                                          name="JUPEB"
                                                                          price='N 1,500'
                                                                          title="Physics Textbook"
                                                                          description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"
                                                                        />
                                                                        <MarketCard
                                                                          imageSrc={PhysicsBook.src}
                                                                          name="JUPEB"
                                                                          price='N 1,500'
                                                                          title="Physics Textbook"
                                                                          description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"
                                                                        />
                                                                        <MarketCard
                                                                          imageSrc={PhysicsBook.src}
                                                                          name="JUPEB"
                                                                          price='N 1,500'
                                                                          title="Physics Textbook"
                                                                          description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"
                                                                        />
                                                                </div>
                                                                   
                                    
                                                              </div>
                                    
                                                                <div>
                                                                 <div className='pt-[130px] pl-[15%]'>
                                                                  <div className='w-[82%] flex justify-between'>
                                                                     <p className='text-3xl font-bold'> Recommended Videos for you</p>
                                                                                                   <p className='text-primaryBlue font-bold'> See More</p>
                                                                  </div>
                                                                  
                                                                  <p className='w-[53%] pt-[1%]'> Explore tailored knowledge with our recommended videos, enhancing your understanding of specific subject topics. Streamline your study sessions with content designed to amplify comprehension and boost academic success</p>
                                                                 </div>
                                                                   <div className=' pt-[20px] pb-[80px] flex items-center justify-center gap-[50px]'>
                                                                    <MarketCard
                                                                          imageSrc={MarketVideo.src}
                                                                          name="JUPEB"
                                                                          price='N 1,500'
                                                                          title="Physics Textbook"
                                                                          description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"
                                                                  
                                                                        />
                                                                         <MarketCard
                                                                          imageSrc={MarketVideo.src}
                                                                          name="JUPEB"
                                                                          price='N 1,500'
                                                                          title="Physics Textbook"
                                                                          description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"
                                                                  
                                                                        />
                                                                         <MarketCard
                                                                          imageSrc={MarketVideo.src}
                                                                          name="JUPEB"
                                                                          price='N 1,500'
                                                                          title="Physics Textbook"
                                                                          description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"
                                                                  
                                                                        />
                                                                         <MarketCard
                                                                          imageSrc={MarketVideo.src}
                                                                          name="JUPEB"
                                                                          price='N 1,500'
                                                                          title="Physics Textbook"
                                                                          description="Topics Discussed physical quality, quality, measurement techniques, galvanometer e.t.c"
                                                                  
                                                                        />
                                                                  </div>
                                                                </div>
                                                               </section>
                                                               {/* promo card */}
                                                               <section>
                                                                <div className="flex h-[500px] bg-white">
                          <div className="relative w-full h-full bg-gradient-to-r from-[#FF9F23] to-[#106EBE] text-white overflow-hidden">
                            <div className="absolute top-0 left-0 w-1/2 h-full bg-[#FF9F23] transform -skew-x-15 origin-bottom-left"></div>
                            <div className="absolute top-0 right-0 w-[92%] h-full bg-[#106EBE] transform skew-x-15 origin-bottom-right"></div>
                            <div className='flex gap-[12%] w-full ml-[15%] border h-full'>
                            <div className="relative z-10 flex justify-center flex-col h-full ">
                              <h2 className="text-4xl font-bold mb-2"> JUPEB PROMO OFFER </h2>
                              <p className="text-[18px]"> Get undefined percent Discount offer to Purchase Jupeb </p>
                              <p className="text-[18px] mb-[30px]"> Textbooks for <span className='font-bold'> Mathematics, Chemistry, Government  </span></p>
                              <p className="text-md mb-4 font-bold"> Promo end on the <span className='text-[#FF9F23]'> 14th of April, 2025 </span></p>
                              <div className='w-[40%]'>
                              <button className=" bg-[#FF9F23] mt-[20px] text-white font-semibold py-2 px-6 rounded-[10px] hover:bg-yellow-600 transition duration-300">
                                Get Offer Now
                              </button>
                              </div>
                            </div>
                            <div className='' >
                              <img src={Schoolgirl.src} alt="schoolgirl" className='absolute w-[49.5%] h-[500px]' />
                            </div>
                            </div>
                          </div>
                        </div>
                                                               </section>
                            
                            <section className='bg-[#f5f5f5] pt-[120px]'>
                              <div className='ml-[11%] space-y-3 mb-[50px]'>
                                <p className='text-3xl font-bold'> Choose a plan for success </p>
                                <p className='text-[18px]'> subscription pricing. Pick a plan to help you achieve outcomes faster.</p>
                                </div>
                              <div className='flex items-center justify-center gap-[40px]'>
                               <NonRecommendedCard
                             headerText1={'90 days'}
                             headerText2={'access'}
                             benefit={'Benefit'}
                             descriptionText1={'Starting at'}
                             descriptionText2={'₦2,500 per month'}
                             text1={'Access  to all jupeb topics in 001, 002, 003, & 004.'}
                             text2={'Ability to practice Jupeb likely exam questions and answers.'}
                             text3={'Discuss forum '}
                             text4={'Jupeb Reading guide and help from experts'}
                             />
                              <NonRecommendedCard
                             headerText1={'90 days'}
                             headerText2={'access'}
                             benefit={'Benefit'}
                             descriptionText1={'Starting at'}
                             descriptionText2={'₦2,500 per month'}
                             text1={'Access  to all jupeb topics in 001, 002, 003, & 004.'}
                             text2={'Ability to practice Jupeb likely exam questions and answers.'}
                             text3={'Discuss forum '}
                             text4={'Jupeb Reading guide and help from experts'}
                             />
                             <RecommendedCard
                             recommendedText={"Recommended"}
                             headerText1={'90 days'}
                             headerText2={'access'}
                             benefit={'Benefit'}
                             descriptionText1={'Starting at'}
                             descriptionText2={'₦2,500 per month'}
                             text1={'Access  to all jupeb topics in 001, 002, 003, & 004.'}
                             text2={'Ability to practice Jupeb likely exam questions and answers.'}
                             text3={'Discuss forum '}
                             text4={'Jupeb Reading guide and help from experts'}
                             />
                             <NonRecommendedCard
                             headerText1={'90 days'}
                             headerText2={'access'}
                             benefit={'Benefit'}
                             descriptionText1={'Starting at'}
                             descriptionText2={'₦2,500 per month'}
                             text1={'Access  to all jupeb topics in 001, 002, 003, & 004.'}
                             text2={'Ability to practice Jupeb likely exam questions and answers.'}
                             text3={'Discuss forum '}
                             text4={'Jupeb Reading guide and help from experts'}
                             />
                             </div>
                            </section>

                            <section className=''>
                           <div className='bg-lightBlue py-[100px]'>
                          <div className='flex pl-[10%] gap-[20%]'>
                          <div className='w-[37%] flex flex-col gap-[35px] text-[17px]'>
                           <h2 className='text-[30px] font-bold mb-[20px]'> Practice Exams Questions</h2>
                           <div className='w-[90%]'>
                             <p>Prepare yourself for JUPEB test, Incourse-exams, mock and Jupeb main Exams by practicing previously asked questions and new question on any topic or Subject of your choice </p>
                           </div>

                           <div className='flex gap-[50px]'>
                            <div className='flex gap-[10px]'> <Time /> <p className='pt-[8px]'> 5,000+ Exams Questions </p>  </div>
                             <div className='flex gap-[10px]'>  <Correction/> <p className='pt-[8px]'> After Exam Correction </p> </div>
                            </div>
                            <div className='flex gap-[10px]'>  <QuestionMark/> <p className='pt-[8px]'> Lifetime access </p> </div>
                            <div >
                              <Button text="Practice Exams" />
                            </div>
                          </div>
                          <div>
                            <img src={Practice.src} alt='practice' height={620} width={620}/>
                          </div>
                          </div>
                          </div>
                          </section>

                           <section className='bg-primaryWhite'>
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