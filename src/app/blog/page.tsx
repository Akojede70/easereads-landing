'use client'
import React, {useState } from 'react';
import { Layout } from '../components'
import {All , Jamb, Ijmb, Jupeb} from './tabs';
import { useRouter, useSearchParams } from 'next/navigation';

const landing = () => {
      const router = useRouter();
      const searchParams = useSearchParams();
      const tab = searchParams.get('tab');
      const activeTab = tab || "all";

  const switchTab = (screen: any) => {
    router.push(`?tab=${screen}`);
  };
   


  return (
    <Layout>
      <div className='px-10 items-center bg-[#f5f5f5] h-full'>
        <div className='pt-[10px] '>
            <p className='text-2xl font-bold mb-[12px]'> Blog and News</p>
            <p> Check out every News and blog related to our programs</p>
        </div>

       <div >
                    <div className='flex md:gap-[45px] gap-5 md:pl-[10px] pt-[40px]'>
                          <div
                          className={`cursor-pointer pb-[10px] ${
                            activeTab === 'all' ? 'border-b-2 border-[#FF9F23] font-semibold' : ''
                          }`}
                          onClick={() => {
                            switchTab("all")
                          }}
                        >
                          <p>All</p>
                        
                        </div>

                        <div
                            className={`cursor-pointer pb-[10px] ${
                            activeTab === 'jamb' ? 'border-b-2 border-[#FF9F23] font-semibold' : ''
                          }`}
                            onClick={() => {
                                switchTab("jamb")
                            }}
                        >
                            <p>Jamb</p>
                          
                        </div>
                        <div
                            className={`cursor-pointer pb-[10px] ${
                            activeTab === 'ijmb' ? 'border-b-2 border-[#FF9F23] font-semibold' : ''
                          }`}
                            onClick={() => {
                               switchTab("ijmb")
                            }}
                        >
                            <p>Ijmb</p>
                        </div>

                        <div
                            className={`cursor-pointer pb-[10px] ${
                            activeTab === 'jupeb' ? 'border-b-2 border-[#FF9F23] font-semibold' : ''
                          }`}
                            onClick={() => {
                              switchTab("jupeb")
                            }}
                        >
                            <p>Jupeb</p>
                        </div> 

                    </div>
                        <div className='border border-[#E5E5E5E5] w-[70%]'></div>
                   
                </div>
                     {/* Conditional Rendering of Content Based on Active Tab */}
                    {activeTab === 'all' && <All   />}
                    {activeTab === 'jamb' && <Jamb  />}
                    {activeTab === 'ijmb' && <Ijmb   />}
                    {activeTab === 'jupeb' && <Jupeb   />}

      </div>
    </Layout>
  )
}

export default landing