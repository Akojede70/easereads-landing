import React from 'react'
import Image from 'next/image'
import { User } from '@/app/assets/images'
import {Stars} from '@/app/assets/icons'

const bookrev = () => {
  return (
    <div className='border-t lg:w-[1070px] px-5 '>
    <div className='flex gap-10 py-10 '>
      <div>
        <Image  src={User} alt=''/>
      </div>
      <div className=' space-y-5'>
      <div className='flex gap-3'>
        <p className='font-semibold'>Emmanuel</p>
         <div className='flex '>
                <Stars />
                <Stars />
                <Stars />
                <Stars />
                <Stars />
            </div>
      </div>
      <div className='space-y-5'>
        <p>An excellent resource for understanding the fundamentals of physics. The textbook's clear layout and real-world examples make even the most challenging topics easy to follow.</p>
        <h1 className=''>3 days ago</h1>
      </div>
      </div>
    </div>
     <div className='flex gap-10 '>
      <div>
        <Image  src={User} alt=''/>
      </div>
      <div className=' space-y-5'>
      <div className='flex gap-3'>
        <p className='font-semibold'>Emmanuel</p>
         <div className='flex '>
                <Stars />
                <Stars />
                <Stars />
                <Stars />
                <Stars />
            </div>
      </div>
      <div className='space-y-5'>
        <p>An excellent resource for understanding the fundamentals of physics. The textbook's clear layout and real-world examples make even the most challenging topics easy to follow.</p>
        <h1 className=''>3 days ago</h1>
      </div>
      </div>
    </div>
     <div className='flex gap-10 py-10'>
      <div>
        <Image  src={User} alt=''/>
      </div>
      <div className=' space-y-5'>
      <div className='flex gap-3'>
        <p className='font-semibold'>Emmanuel</p>
         <div className='flex '>
                <Stars />
                <Stars />
                <Stars />
                <Stars />
                <Stars />
            </div>
      </div>
      <div className='space-y-5'>
        <p>An excellent resource for understanding the fundamentals of physics. The textbook's clear layout and real-world examples make even the most challenging topics easy to follow.</p>
        <h1 className=''>3 days ago</h1>
      </div>
      </div>
    </div>
    </div>
  )
}

export default bookrev