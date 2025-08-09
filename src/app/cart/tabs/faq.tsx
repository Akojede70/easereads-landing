import React from 'react'

const faq = () => {
  return (
    <div className='mt-[10px]  space-y-10 py-7 w-[94%] md:w-[96%] md:px-3 mb-[20px]'>
        <div className='border border-[#E5E5E5] rounded-2xl p-5 md::px-5'>
            <div className='pb-10'>
            <p className='text-deepWhite font-semibold'>Question</p>
            <h1 className='font-semibold'>Are the Jupeb textbooks available for all subjects (001/002/003/004)?</h1>
            </div>
            <div>
            <p className='text-deepWhite font-semibold'>Answer</p>
            <h1> Yes, our Jupeb textbooks cover all topics in subjects 001, 002, 003, and 004, providing detailed explanations to support your <br />learning</h1>
            </div>
        </div>
          <div className='border border-[#E5E5E5] rounded-2xl py-1 px-5'>
            <div className='pb-10'>
            <p className='text-deepWhite font-semibold'>Question</p>
            <h1 className='font-semibold'>Are the Jupeb textbooks available for all subjects (001/002/003/004)?</h1>
            </div>
            </div>
    </div>
  )
}

export default faq