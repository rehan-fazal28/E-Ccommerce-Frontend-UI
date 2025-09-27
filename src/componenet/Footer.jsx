import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
<footer className='bg-gray-100 mt-16 border-t border-gray-200'>
    <div className='max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 dap-10 sm:gap-16 md:gap-32 text-grey-700 '>
        <div>  <img className='h-24 mb-3' src="https://www.creativefabrica.com/wp-content/uploads/2021/03/02/Shopping-bag-Hand-holding-a-shopping-Graphics-9096002-1.png" alt="" />
<p className=''>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluim, esse!</p>
</div>
<div>
    <h3 className='text-lg font-semibold mb-3'>Quiz Link</h3>
    <ul className='space-y-2 text-sm '>
        <li>
            <Link  className='hover:text-green-500'>Home</Link>
        </li>
         <li>
            <Link  className='hover:text-green-500'>About</Link>
        </li>
         <li>
            <Link  className='hover:text-green-500'>contact</Link>
        </li>
         <li>
            <Link  className='hover:text-green-500'>T&C</Link>
        </li>

    </ul>
</div>
<div>
     <h3 className='text-lg font-semibold mb-3'>Follow Us</h3>
    <div className='space-x-2 text-sm flex '>
    
            <Link  className='hover:text-blue-600'>< FaFacebook/></Link>
        
            <Link  className='hover:text-pink-500'>< FaInstagram /></Link>
        
         
            <Link  className='hover:text-blue-500'>< FaTwitter /></Link>
        
         
            <Link  className='hover:text-green-600'><FaWhatsapp/></Link>
        

    </div>

</div>
       
    </div>
</footer>
  )
}

export default Footer