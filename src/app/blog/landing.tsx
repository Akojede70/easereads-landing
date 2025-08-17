'use client'
import React, { useEffect, useState } from 'react';
import { Layout } from '../components'
import {All , Jamb, Ijmb, Jupeb} from './tabs';
import { useRouter, useSearchParams } from 'next/navigation';
import { getAllBlogs } from '../services/api';


const Landing = () => {
      const router = useRouter();
      const searchParams = useSearchParams();
      const tab = searchParams.get('tab');
      const activeTab = tab || "all";

  const switchTab = (screen: string) => {
    router.push(`?tab=${screen}`);
  };
   
  const [allBlog, setAllBlog] = useState()
  console.log("first", allBlog)

useEffect(() => {
   
  const fetchBlogs = async () => {
    try {
      const response = await getAllBlogs()
      setAllBlog(response.blogs)
    } catch {

    } 
  };

  fetchBlogs();
}, []);
   

  return (
    <Layout>
      <div className='px-10 items-center bg-[#f5f5f5] h-full'>
        <div className='w-[100%] pt-[150px] sm:pl-[8%] lg:pl-[20%]' >
            <p className='text-2xl font-bold mb-[12px]'> Blog and News</p>
            <p> Check out every News and blog related to our programs</p>
        </div>

       <div >
                    <div className='flex  w-[20%] sm:pl-[22%] md:pl-[8%] lg:pl-[20%] md:gap-[45px] gap-5 pt-[40px]'>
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
                        <div className='border border-[#E5E5E5E5] md:ml-[7%] lg:ml-[20%] w-[100%] sm:w-[77%] md:w-[87%] lg:w-[60.3%]'></div>
                   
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

export default Landing