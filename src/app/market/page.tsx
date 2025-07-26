'use client'
import React, {useState } from 'react';
import { Layout } from '../components'
import Marketplace from './marketplace';


const market = () => {
      const [activeTab, setActiveTab] = useState('marketplace');
       const r = {
        switchTab(screen: string) {
            setActiveTab(screen); 
        },
    }


  return (
    <Layout>
    <div className='bg-[#F5F5F5]'>
         {/* <div
                          className={`cursor-pointer pb-[10px] ${
                            activeTab === 'all' ? 'border-b-2 border-[#FF9F23] font-semibold' : ''
                          }`}
                          onClick={() => {
                            setActiveTab('marketplace');
                            r.switchTab('marketplace');
                          }}
                        >
                           
                          <p>places</p>
                        </div>
                        {activeTab === 'all' && <Marketplace   />} */}

              <Marketplace />          
    </div>
     </Layout>
  )
}

export default market