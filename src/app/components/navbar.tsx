'use client';
import React, { useState, useEffect } from "react";
import {Cart, DownArrow, Mode, Menu, About, BlogIcon, Window, Passport, People, } from '../assets/icons/';
import { Logo } from '../assets/images'
import { FaChevronUp } from 'react-icons/fa';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const router = useRouter();

  const handleClick = () => {
    setIsOpen(prev => !prev)
  }
  
  // use this to ensure faster loading
  // useEffect(() => {
  //   router.prefetch('/');
  //   router.prefetch('/account');
  //   router.prefetch('/market');
  //   router.prefetch('/blog');
  //   router.prefetch('/about');
  // }, [router]);

  return (
                            <nav >
                              <div className="w-full h-[70px] px-[6%]  bg-primaryWhite flex justify-between shadow-2xl">
                              <div className=" pt-[15px]">
                                   <div className="w-[130px] md:w-[30%]">
                                      <Link href="/">
                                   <img src={Logo.src} alt="logo" className="w-[550px] h-[40px]"/>
                                   </Link>
                                   </div>
                                  
                                {/* </h2> */}
                              </div>
                              <div className=" flex md:gap-[8%] ">
                                <div className="flex gap-[10px]  pt-[20px]">
                                <Cart />
                                <p> Cart</p>
                                </div>
                                  <div className="flex gap-[20px] ">

                                <div className="  flex md:gap-[10px] pl-[20px] pt-[20px] cursor-pointer relative" onClick={handleClick}>
                                 <div> <Menu /></div>
                          
                                 <div className=" md:flex hidden w-[10%]"> <p className="flex ">Menu
                                  <span className="pt-[5px] ml-[20px] ">
                                    {isOpen ? <FaChevronUp /> : <DownArrow />}
                                  </span></p></div>

                                  {/* Dropdown */} 
                                  {isOpen && (
                       <div className="absolute  left-[-35px] top-[71px] w-[150px] md:w-[200px] bg-white shadow-md rounded-lg py-2 z-50 space-y-[15px]">
                                  <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                                    <People />
                                    <a href="/account" className="text-gray-800">Account</a>
                                  </div>

                                  <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                                    <Window />
                                    <Link href="/market" passHref>
                                    <span className="text-gray-800">Market</span>
                                  </Link>
                                  </div>

                                  <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                                    <BlogIcon />
                                    <Link href="/blog" passHref>
                                    <span className="text-gray-800">Blog & News</span>
                                  </Link>
                                  </div>
                                 <Link href="/about" >
                                  <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                                    <About />
                                    <span className="text-gray-800">
                                      About Us
                                      </span>
                                  </div>
                                  </Link>
                        </div>
                                  )}
                                </div>
                            <div className=" pt-[10px]">
                              <Mode/>
                            </div>
                            </div>
                            </div>
                            </div>
                          </nav>
  );
};

export default Navbar;