import { Rainbow } from 'lucide-react'
import React from 'react'

function Navbar() {
  return (
    <div className='flex justify-between px-20 py-10'>
        <div className='group flex text-xl gap-1.5 cursor-pointer'>
           <span className='hover:text-gray-400'>© Code by Rehan Pathn</span>
        </div>
        <ul className='flex justify-between text-xl gap-15'>
            <li className='cursor-pointer hover:text-gray-400'>Projects</li >
            <li className='cursor-pointer hover:text-gray-400'>Experience</li >
            <li className='cursor-pointer hover:text-gray-400'>Contact</li >
        </ul>
    </div>
  ) 
} 

export default Navbar;