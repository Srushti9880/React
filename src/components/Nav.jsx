import React from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { RiShoppingBag3Line } from "react-icons/ri";
function Nav() {
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8'>
      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl'>
        <MdFastfood  className='w-[30px] h-[30px] text-green-500' />
      </div>
      <form className='w-[45%] h-[60%] bg-white flex items-center px-5 gap-5 shadow-md rounded-md md:w-[70%]'>
        <IoSearch className='w-[20px] h-[20px] text-green-500' />
        <input type='text' placeholder='Search Items....' className='w-[100%] outline-none text-[16px] md:text-[20px]' />
      </form>

      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative'>
        <span className='absolute top-0 right-2 text-[18px] font-semibold text-green-500'>0</span>
        <RiShoppingBag3Line className='w-[30px] h-[30px] text-green-500' />
      </div>
    </div>

  )
}

export default Nav