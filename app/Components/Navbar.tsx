import React, { useState } from 'react'
import ToggleButton from './ToggleButton'
import {sacramento } from '../fonts/font'

interface NavbarProps {
  dark: boolean;
  setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
}


function Navbar({dark, setIsDark}: NavbarProps) {
  return (
    <div className='flex w-full px-8 pb-5 shadow-sm border-b-[1.3px] border-gray-200'>
            <ul className='flex justify-between w-full px-4'>
                <li className={`text-4xl text-gray-700 hover:text-gray-950 cursor-pointer font-sans ${sacramento.className}`}>
                   Rehan
                </li>
                <ul className='flex justify-between text-xl items-center gap-15 px-4'>
                <li className='text-gray-400 hover:text-black cursor-pointer'>About</li>
                <li className='text-gray-400 hover:text-black cursor-pointer'>Experience</li>
                <li className='text-gray-400 hover:text-black cursor-pointer'>Projects</li>
                {/* <li className='text-gray-400 hover:text-black cursor-pointer'>Open Source</li> */}
                <li className='text-gray-400 hover:text-black cursor-pointer'>Contact Me</li>
                <li className=''><ToggleButton isDark={dark} setIsDark={setIsDark} /></li>
                </ul>
            </ul>
    </div>
  )
}

export default Navbar