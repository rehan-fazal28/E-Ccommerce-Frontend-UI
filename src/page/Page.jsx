import React from 'react'

const Page = () => {
  return (
    <div className='max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-xl '>
        <h2 className='text-2xl font-bold text-green-500 text-center mb-4'>Query Form</h2>
          <form
          action=""
        
        >
          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Your Name
          </label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Your Email
          </label>
          <input
            type=" Your Email"
            placeholder="Email"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
           <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Your Query 
          </label>
<textarea  placeholder='Your Query' name="" id=""className='w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500'></textarea>
         
       
          <button className=" mt-4 bg-green-500 text-white px-6 py-2 rounded hover:bg-green-700 w-full transition">Submit Query</button>
        </form>
       

    </div>
  )
}

export default Page