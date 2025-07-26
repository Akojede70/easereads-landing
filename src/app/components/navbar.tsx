'use client';
import React, { useState, useEffect, memo } from 'react';
import { Cart, DownArrow, Mode, Menu, About, BlogIcon, Window, People } from '../assets/icons/';
import Image from 'next/image';
import { Logo } from '../assets/images';
import { FaChevronUp } from 'react-icons/fa';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Navbar = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleClick = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    router.prefetch('/'); // Prioritize homepage
    router.prefetch('/market'); // Example: prefetch only critical routes
  }, [router]);

  return (
    <nav>
      <div className="w-full h-[70px] px-[6%] bg-primaryWhite flex justify-between shadow-2xl">
        <div className="pt-[15px]">
          <Link href="/">
            <Image src={Logo} alt="logo" width={550} height={40} className="w-[130px] md:w-[200px] h-[40px]" priority />
          </Link>
        </div>
        <div className="flex md:gap-[8%]">
          <div className="flex gap-[10px] pt-[20px]">
            <Cart />
            <p>Cart</p>
          </div>
          <div className="flex gap-[20px]">
            <div className="flex md:gap-[10px] pl-[20px] pt-[20px] cursor-pointer relative" onClick={handleClick}>
              <Menu />
              <div className="md:flex hidden w-[10%]">
                <p className="flex">
                  Menu
                  <span className="pt-1.5 ml-5">{isOpen ? <FaChevronUp /> : <DownArrow />}</span>
                </p>
              </div>
              {isOpen && (
                <div className="absolute left-[-35px] top-[71px] w-[150px] md:w-[200px] bg-white shadow-md rounded-lg py-2 z-50 space-y-[15px]">
                  <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                    <People />
                    <Link href="/account" prefetch={false} onMouseEnter={() => router.prefetch('/account')}>
                      <span className="text-gray-800">Account</span>
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                    <Window />
                    <Link href="/market" prefetch={false} onMouseEnter={() => router.prefetch('/market')}>
                      <span className="text-gray-800">Market</span>
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                    <BlogIcon />
                    <Link href="/blog" prefetch={false} onMouseEnter={() => router.prefetch('/blog')}>
                      <span className="text-gray-800">Blog & News</span>
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                    <About />
                    <Link href="/about" prefetch={false} onMouseEnter={() => router.prefetch('/about')}>
                      <span className="text-gray-800">About Us</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <div className="pt-[10px]">
              <Mode />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
});
export default Navbar;