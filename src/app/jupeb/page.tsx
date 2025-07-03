import React from 'react'
import { Layout, LearningCard, MarketCard, ShopCard, SyallabusCard, VideoCard } from '../components'
import { AnalyticsImage, BookImage, ConversationImage, Group, Live, MarketVideo, OnlineImage, VideoImage, PhysicsBook, Schoolgirl } from '../assets/images'
import  Button   from '../components/shared/button'
import { Download, MarkIcon, RightArrow, VideoIcon, } from '../assets/icons';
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
                                                                <div className="mb-[100px] flex h-[500px] bg-white">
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
                                {/*  plan card */}
                            <section className='relative'>
                              <p className="absolute bg-primaryYellow rounded-t-[10px] -top-[5.7%] left-[16.2%]  px-4 py-1 text-[17px] text-primaryWhite ">
                                  Recommended
                                </p>
                             <div className='ml-[4%] pl-[30px] mb-[10%] w-[20%] border-4 border-t-[15px] border-primaryBlue rounded-[6px] rounded-t-[12px] rounded-tl-lg'>
                              <p className='text-[25px] font-bold pt-[35px]'><span className='text-primaryYellow'> 90 days </span> access </p>
                              <p className='pt-[20px] text-[18px]'> Starting at <span className='font-bold'> ₦2,500 per month </span> </p>
                              <div className='pt-[30px]'>
                              <Button className='w-[275px]' text='Select'/>
                              </div>

                              <p className='text-[20px] font-bold my-[25px]'> Benefit </p>
                              
                              <div className='flex flex-col gap-[10px] mb-[80px]'>
                                <div className='flex gap-[10px]'>
                                  <MarkIcon/>
                                <p className='w-[75%] text-[19px]'> Access  to all jupeb topics in 001, 002, 003, & 004.</p>
                                </div>

                                  <div className='flex gap-[10px]'>
                                  <MarkIcon/>
                                <p className='w-[75%] text-[19px]'> Ability to practice Jupeb likely exam questions and answers. </p>
                                </div>
                                
                                <div className='flex gap-[10px]'>
                                  <MarkIcon/>
                                <p className='w-[75%] text-[19px]'> Discuss forum </p>
                                </div>

                                  <div className='flex gap-[10px]'>
                                  <MarkIcon/>
                                <p className='w-[75%] text-[19px]'> Jupeb Reading guide and help from experts </p>
                                </div>
                               
                                 
                              </div>
                             </div>
                            </section>

                                          

    </Layout>
  )
}

export default page