import React from 'react'
import Slidar from "./Slidar";
import { useNavigate } from "react-router-dom";

const EditProduct = () => {
      const navigate=useNavigate()
  return (
     <div className="mt-16 flex">
      <Slidar />
      <div className="flex-1 p-10 bg-gray-50 min-h-screen ">
        <h2 className="text-3xl font-bold text-gray-800">Edit Product </h2>
        <button onClick={()=>navigate("/adminproduct")} className="bg-green-400 px-4 py-1 text-center text-white text-md mt-5 rounded shadow hover:bg-blue-950 hover:text-white">
          Back
        </button>
        <form
          action=""
          className="bg-white  shadow-md rounded-xl p-6 mx-auto space-y-6 max-w-3xl"
        >
          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            product name
          </label>
          <input
            type="text"
            placeholder="fresh fruites"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            price
          </label>
          <input
            type="text"
            placeholder="price 999"
          
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 mb-1"
          />
           <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            categry
          </label>
          
          <select className="w-full px-4 py-2 rounded border border-gray-300 " name="" id="">
             <option value="">....select...</option>
             <option value="">cafe</option>
              <option value="">Home</option>
               <option value="">Toys</option>
                <option value="">fresh</option>
                 <option value="">Electronics</option>
                  <option value="">mobile</option>
                   <option value="">Beauty</option>
          </select>
           <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Action
          </label>
           <select className="w-full px-4 py-2 rounded border border-gray-300 " name="" id="">
             <option value="">....select...</option>
             <option value="">In-Stock</option>
                 <option value="">Out-Of-Stock</option>
             
          </select>

           <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            product Image
          </label>
          <input type="file"className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 mb-1" />
       
          <button className="  bg-purple-500 text-white px-6 py-2 rounded hover:bg-purple-700">Add product</button>
        </form>
      </div>
    </div>
  
  )
}

export default EditProduct