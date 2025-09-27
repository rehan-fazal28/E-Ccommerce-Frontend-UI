import React, { useState } from "react";
import { Link } from "react-router-dom";

import { FaRegUserCircle } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
import { MdContactSupport } from "react-icons/md";
import { useSelector } from "react-redux";


export const NaveBar = () => {
  const { totalQuantity } =useSelector((state)=>state.cart)
  
  const [isopen, setopen] = useState(false);
  const toggle = () => {
    setopen(!isopen);
  };
  console.log(isopen);
  return (
    <nav class="bg-gradient-to-r from-green-200 to-white- shadow-md relative fixed">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          {/*logo */}
          <div class="">
            <img
              class="h-10 w-auto"
              src="https://media.istockphoto.com/id/898295684/vector/shopping-cart-icon-silhouette-2.jpg?s=612x612&w=0&k=20&c=lFMSnfCGyDY_75OSYECSZEII1HR3gJ7lum4br6B3VHQ="
              alt=""
            />
          </div>
          {/*search baar */}
          <div className=" flex-1 mx-4 ">
            <div className="relative">
              <input
                type="text"
                className="w-full bg-gray-100 rounded-full ps-4 pe-10 shadow-sm text-sm focus:outline-none focus:ring-2 py-1 focus:ring-green-500"
              />
               <FaSearch e className="absolute top-1 right-4 text-lg text-gray-500 "/>
            </div>
          </div>
          {/*menu icon */}
          <div class="hidden md:flex space-x-6 items-center">
            <Link class="text-gray-700 hover:text-green-600 font-semibold">
              Home
            </Link>

            <Link
              to={"/login"}
              class="text-gray-700 hover:text-green-600 font-semibold"
            >
              <FaRegUserCircle />
            </Link>
           <Link
  to={"/cart"}
  class="relative text-gray-700 hover:text-green-600 font-semibold"
>
  <FaCartShopping className="text-xl" />
  
  {/* Cart Quantity Badge */}
  {totalQuantity > 0 && (
    <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
      {totalQuantity}
    </span>
  )}
</Link>

          </div>
          {/*humbergur mobile screen mein  */}
          <div class=" md:hidden">
            <button onClick={() => toggle()}>
              {isopen ? <ImCross /> : <GiHamburgerMenu />}
            </button>
          </div>
          {/*mobile menu item  */}
          {isopen && (
            <div class="mt-1 md:hidden bg-white px-4 pt-2 pb-4 shadow-md absolute  top-16 left-0 space-y-2">
              <Link class="block text-gray-700 hover:text-green-600 font-semibold">
                home
              </Link>
              <Link class="block text-gray-700 hover:text-green-600 font-semibold">
                search
              </Link>
              <Link class="block text-gray-700 hover:text-green-600 font-semibold">
                cart
              </Link>
              <Link
                to={"/login"}
                class="block text-gray-700 hover:text-green-600 font-semibold"
              >
                user
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
export default NaveBar;
