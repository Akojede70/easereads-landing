'use client';
import React, { useState, useEffect } from "react";
import {Cart, DownArrow, Mode, Menu, About, BlogIcon, Window, Passport, People, } from '../assets/icons/';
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
  useEffect(() => {
    router.prefetch('/');
    router.prefetch('/account');
    router.prefetch('/market');
    router.prefetch('/blog');
    router.prefetch('/about');
  }, [router]);

  return (
                            <nav className="md:w-full h-[70px] bg-primaryWhite flex gap-[80px] md:gap-[55%] shadow-2xl">
                              <div className="ml-[20px] md:ml-[120px] pt-[15px]">
                                <h2 className="text-xl md:text-3xl font-bold text-primaryBlue cursor-pointer">
                                  
                                   <Link href="/">Easereads</Link>
                                </h2>
                              </div>
                              <div className="flex md:gap-[10%]">
                                <div className="flex gap-[10px] pt-[20px]">
                                <Cart />
                                <p> Cart</p>
                                </div>
                                  <div className="flex -space-x-20">

                                <div className="flex w-[200px] md:gap-[10px] pl-[20px] pt-[20px] cursor-pointer relative" onClick={handleClick}>
                                 <div> <Menu /></div>
                          
                                 <div className="md:flex hidden"> <p className="flex ">Menu
                                  <span className="pt-[5px]">
                                    {isOpen ? <FaChevronUp /> : <DownArrow />}
                                  </span></p></div>

                                  {/* Dropdown */} 
                                  {isOpen && (
                                  <div className="absolute left-[-35px] top-[71px] w-[200px] bg-white shadow-md rounded-lg py-2 z-50 space-y-[15px]">
                          <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                            <People />
                            <a href="/account" className="text-gray-800">Account</a>
                          </div>

                          <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                            <Window />
                            <a href="/market" className="text-gray-800"> Market</a>
                          </div>

                          <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                            <BlogIcon />
                            <a href="/blog" className="text-gray-800">Blog & News</a>
                          </div>

                          <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                            <About />
                            {/* <a href="/about" className="text-gray-800">About Us</a> */}
                            <Link href="/about" passHref>
                            <span className="text-gray-800">About Us</span>
                          </Link>
                          </div>
                        </div>
                                  )}
                                </div>
                            <div className="pt-[10px] ">
                              <Mode/>
                            </div>
                            </div>
                            </div>
                          </nav>
  );
};

export default Navbar;