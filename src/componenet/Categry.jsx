import React from 'react'
import { FaShoppingBag } from "react-icons/fa";
import { FaCoffee } from "react-icons/fa";
import { FaCouch } from "react-icons/fa6";
import { FaPuzzlePiece } from "react-icons/fa6";
import { FaAppleWhole } from "react-icons/fa6";

import { FaLaptopCode } from "react-icons/fa6";
import { FaMobile } from "react-icons/fa";

import { GiFingernail } from "react-icons/gi";
const Categry = () => {
    const categries=[{
        name:"All",
        icon:<FaShoppingBag/>,

    },
{
     name:"Cafe",
        icon:< FaCoffee/>,

},
{
     name:"Home",
        icon:< FaCouch/>,
},
{
     name:"Toys",
        icon:<FaPuzzlePiece/>,
},
{
     name:"Fresh",
        icon:< FaAppleWhole />,
},{
     name:"Elextronics",
        icon:<FaLaptopCode />,
},{
     name:"Mobile",
        icon:< FaMobile />,
},{
     name:"Beauty",
        icon:<GiFingernail/>,
}]
  return (
    <div className='bg-white shadow-sm  w-ful mt-10 '>
        <div className='max-w-7xl mx-auto px-4 '>
            <div className='flex sm:justify-center overflow-x-auto '>
                {
                    categries.map((cat,index)=>(
                        <div key={index} className='flex flex-col items-center min-w-[80px] text-sm text-gray-800 hover:text-green-500 hover:cursor-pointer'>
                     < div className='text-2xl mb-1'>{cat.icon}</div>
                     <div className='text-center'>{cat.name}</div>
                        </div>

                    ))
                }

            </div>
        </div>
        
        
        
</div>
  )

}

export default Categry