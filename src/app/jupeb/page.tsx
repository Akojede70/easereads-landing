import React from 'react'
import { Layout, LearningCard, SyallabusCard } from '../components'
import { AnalyticsImage, BookImage, ConversationImage, Group, Live, OnlineImage, VideoImage } from '../assets/images'
import  Button   from '../components/shared/button'
import { Download, RightArrow, } from '../assets/icons';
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
                                                        
                                                       <div className='py[30px] flex items-center justify-center mb-[50px]'>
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
                                                        <p className='pl-[7.5%] text-[25px] font-bold pt-[5%] pb-[1%]'> Syllabus for all Jupeb Subjects </p>
                                                        <div className='flex flex-wrap items-center justify-center gap-[20px]'>
                                                            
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

    </Layout>
  )
}

export default page