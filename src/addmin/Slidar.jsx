
import React from 'react'
import { Link } from 'react-router-dom'

const Slidar = () => {
  return (
    <div className='bg-gray-800  text-white w-64 min-h-screen p-6 space-y-6'>
        <h2 className='text-2xl font-bold mb-8'>Admin Panel </h2>
        <nav className='space-y-4'>
            <Link to={"/admin"}className="block hover:text-green-600">Dashbord</Link>
               <Link to={"/adminproduct"}className="block hover:text-green-600">manageproduct</Link>
                  <Link to={"/"}className="block text-red-600 hover:underline">Exit To Store</Link>
                  <Link  to={"/manage"}className='block text-red-600 hover:underline'>Manage Query</Link>
        </nav>
    </div>
  )
}

export default Slidar