import React from 'react'
import { BlogCard, Layout } from '../components'
import { Greater,  Share } from '../assets/icons'
import Button, { ShareButton } from '../components/shared/button'
import Image from 'next/image'
import { Blog, Robot, People, Writing } from '../assets/images'
import people from '../assets/icons/people'

const news = () => {
  return (
    <Layout>
    <div className='bg-[#F5F5F5]'>
        <div className='flex text-deepWhite md:text-[16px]  pl-2 gap-1 md:gap-5 py-5 md:pl-20 lg:pl-[8%]'>
            <p className='flex md:gap-2 gap-0.5'>Blog <span><Greater/></span></p>
            <p className='flex md:gap-2 gap-0.5'>JAMB <span><Greater/></span></p>
            <p>JAMB Question and answer Session...</p>
        </div>
        {/* jamb news */}
    <div className='md:flex md:flex-row flex flex-col-reverse md:py-2 lg:py-0 lg:pl-[4%] md:pl-10 lg:w-[100%] w-full bg-[#FFFFFF] gap-[10%] lg:h-[15%] '>
     <div className='md:w-[400%] px-5 md:pl-10 lg:pl-10 md:space-y-3 lg:space-y-5 space-y-3 py-3  lg:pt-10  '>
        <p className='bg-[#FF9F23] rounded-2xl h-[10%] md:w-[30%] w-[20%] px-2 py-1 text-white md:px-3  '>JAMB</p>
        <p className='lg:text-2xl lg:font-bold '>JAMB Question and answer Session: <br /> Issue student face during exams</p>
        <p className=' lg:pb-3'>Page Last Updated: February 2025</p>
        {/* <Button text='Share this Article'  className='md:w-[5%]  '/> */}
        <ShareButton />
     </div>
     <div  className='mx-auto md:mx-left w-[90%] md:w-[630%] h-[30%] items-end justify-end '>
         <Image alt='blog' src={Writing}  />
     </div>
    </div>
   <div className='py-10 md:px-20 px-7 md:w-[100%]'>
    <h1>As organizations race to embrace generative AI, many learning and development teams find themselves wondering how to begin upskilling their workforce on this transformative technology. Success in the age of AI requires more than just offering training programs, leaders must use these initiatives to fundamentally reshape how work gets done. In a recent webinar, Udemy leaders shared insights related to the top learning trends for 2025, including a four-stage roadmap for implementing an effective GenAI learning program.
As the Udemy team stressed, in order to best take advantage of the opportunities that GenAI presents, related upskilling initiatives must be broadened to include the entire organization, not limited to technical teams. Drawing from both Udemy’s internal GenAI learning program and guidance provided to Udemy Business customers crafting GenAI learning, here’s a practical approach to including AI in your company’s learning strategy – and why starting small can lead to big wins. 
<br />
As organizations race to embrace generative AI, many learning and development teams find themselves wondering how to begin upskilling their workforce on this transformative technology. Success in the age of AI requires more than just offering training programs, leaders must use these initiatives to fundamentally reshape how work gets done. In a recent webinar, Udemy leaders shared insights related to the top learning trends for 2025, including a four-stage roadmap for implementing an effective GenAI learning program.
As the Udemy team stressed, in order to best take advantage of the opportunities that GenAI presents, related upskilling initiatives must be broadened to include the entire organization, not limited to technical teams. Drawing from both Udemy’s internal GenAI learning program and guidance provided to Udemy Business customers crafting GenAI learning, here’s a practical approach to including AI in your company’s learning strategy – and why starting small can lead to big wins. 

As organizations race to embrace generative AI, many learning and development teams find themselves wondering how to begin upskilling their workforce on this transformative technology. Success in the age of AI requires more than just offering training programs, leaders must use these initiatives to fundamentally reshape how work gets done. In a recent webinar, Udemy leaders shared insights related to the top learning trends for 2025, including a four-stage roadmap for implementing an effective GenAI learning program.
As the Udemy team stressed, in order to best take advantage of the opportunities that GenAI presents, related upskilling initiatives must be broadened to include the entire organization, not limited to technical teams. Drawing from both Udemy’s internal GenAI learning program and guidance provided to Udemy Business customers crafting GenAI learning, here’s a practical approach to including AI in your company’s learning strategy – and why starting small can lead to big wins. </h1>
   </div>
{/* recomended articlle */}
     <div className='bg-[#FFC67D] md:w-[100%]  lg:px-20 md:px-12 px-8'> 
        <div><p className='text-[#000000] py-7 font-semibold text-2xl '>Recommended Articles </p></div>
         <div className=' md:flex md:pl-1 pb-14 flex flex-wrap md:flex-wrap justify-items-center md:justify-items-centers lg:flex-wrap gap-3 lg:gap-3 md:gap-5 lg:w-[100%] lg:h-[25%] '>
              <BlogCard
                imageSrc={Blog.src}
                title="How to Answer Objection Rightly"
                date="April 12th 2025"
                description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
              />
        
              {/* Example: Reuse with another blog post */}
              <BlogCard
                imageSrc={ Robot.src}
                title="Mastering Negotiation Skills"
                date="May 5th 2025"
                description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
              />
               <BlogCard
               imageSrc={People.src}
                title="How to Answer Objection Rightly"
                date="May 5th 2025"
                description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
              />
               <BlogCard
                imageSrc={Blog.src}
                title="How to Answer Objection Rightly"
                date="April 12th 2025"
                description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae tenetur assumenda maiores."
              />
            </div>
     </div>
    </div>
    </Layout>
  )
}

export default news