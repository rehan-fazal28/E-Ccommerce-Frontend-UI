import React from 'react'
import Slidar from './Slidar'

const Addminpanel = () => {
  return (
    <div className='mt-16 flex'>
        <Slidar/>
        <div className='flex-1 p-10 bg-gray-50 min-h-screen '>
            <h2 className='text-3xl font-bold text-gray-800'>Admin Dashbord</h2>
            <div className='grid grid-cols-1 '>
                <div className='bg-white p-6 rounded shadow'>
                <h2 className='text-xl font-semibold text-gray-700 '> Total product </h2>
                <p>332</p>
                </div>
            </div>


        </div>
    </div>
  )
}

export default Addminpanel