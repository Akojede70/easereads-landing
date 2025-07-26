'use client'
import React from 'react'
import { Cancel } from '../assets/icons'

const preview = () => {
  return (
    <div className='px-74 py-20'>
        <div className='flex justify-between '>
            <h1>Physics Textbook Preview</h1>
            <Cancel />
        </div>
        <div>
        <p>Table of Contents</p>

        <h1>CHAPTER 4 </h1>
        </div>
    </div>
  )
}

export default preview