import { Tick } from '@/app/assets/icons'
import React from 'react'

const bookdesc = () => {
  return (
    <div className='pr-5'>
        <div className='border-t py-5 md:w-[96%]'>
            <p>This Book explores the fundamentals of mechanics, including motion, force, and energy, as well as the physical properties of solids,<br /> liquids, and gases.</p>
        </div>
        <div>
            <p className='text-primaryBlue font-semibold '>What You’ll Learn</p>

            <div className='py-10'>
                <ul className='space-y-5'>
                    <li className='flex gap-4 '><Tick/> <span>Newton's laws of motion, conservation laws, work, energy, power, fluid mechanics, and elasticity.</span></li>
                     <li className='flex gap-4 '><Tick/> <span>Newton's laws of motion, conservation laws, work, energy, power, fluid mechanics, and elasticity.</span></li>
                      <li className='flex gap-4 '><Tick/> <span>Newton's laws of motion, conservation laws, work, energy, power, fluid mechanics, and elasticity.</span></li>
                       <li className='flex gap-4 '><Tick/> <span>Newton's laws of motion, conservation laws, work, energy, power, fluid mechanics, and elasticity.</span></li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default bookdesc