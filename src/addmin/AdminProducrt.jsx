import React from 'react'
import Slidar from './Slidar'
import { Link } from 'react-router-dom'

const AdminProducs = () => {
  return (
    <div className='mt-16 flex'>
        <Slidar/>
        <div className='flex-1 p-10 bg-gray-50 min-h-screen '>
            <h2 className='text-3xl font-bold text-gray-800'>manage products </h2>
            <Link to={"/addproduct"}>
            <button className='flex items-center gap-2 bg-green-500 text-white px-4 py-2  rounded hover:bg-green-800  mt-2'> Add product</button>
            </Link>
           <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-5'>
            {
                [1,2,3,4,5,6,7,8,9,10].map((item,index)=>(
                     <div className='bg-white rounded-xl hover:shadow-xl shadow p-4'>
                <img src="asaxd" alt=""className='w-full h-40 object-cover rounded-md mb-4 border' />
                <h1 className='text-xl font-semibold text-gray-700 '>product name</h1>
                <p className='text-sm text-gray-600'>categry:Home</p>
                <p className='text-green-500 font-bold mt-1'>99</p>
                <div className='mt-4 flex justify-between'>
                 <Link to={"/edit"} className='text-purple-600 text-md hover:text-purple-900'>edit</Link>
                 <Link className='text-red-500 text-md hover:text-red-700'>Delete</Link>

                </div>
            </div>

                ))
            }

           
           </div>


        </div>
    </div>
  )
}

export default AdminProducs