import React, { useState } from "react";
import { ImCross } from "react-icons/im";
import { Link, useNavigate } from "react-router-dom";
import Registor from './Registor';
import { IoEyeSharp } from "react-icons/io5";

function Login() {
  const [show, setShow] = useState(false);

  console.log(show)

  const navigate = useNavigate();
  return (
    <div className="bg-black bg-opacity-40 flex justify-center items-center fixed inset-0 z-50 ">
      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg mx-4 relative">
        <button
          onClick={() => {
            navigate("/");
          }}
          className="hover:text-red-500 absolute top-3 right-5 "
        >
          <ImCross />
        </button>
        <h2 className="text-2xl font-bold mb-4 text-green-600 text-center">
          Login to continuie{" "}
        </h2>
        <form action="">
          <label className="block text-sm text-gray-700 mb-1">Email</label>
          <input
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 mt-2 focus:ring-green-500"
            type="email"
            placeholder="email"
          />
            <label className="block text-sm text-gray-700 mb-1 mt-2">password</label>
         <div className="relative">
  <input
    className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 mt-2 focus:ring-green-500"
    type={show ? "text" : "password"}
    placeholder="Password"
  />
  <button
    className="absolute right-3 top-5 text-sm font-semibold text-green-600"
    type="button"
    onClick={() => setShow(!show)} // Correct function call
  >
    {show ? "Hide" : "Show"}
  </button>
</div>

          
          <button className="w-full text-xl text-white bg-green-500 text-center mt-5 py-2 rounded">Login</button>
        </form>
        <p className="text-center text-gray-500 mt-2 text-bold ">Dont have not account <Link to={"/register"}
        className="text-green-500 hover:underline">Register know</Link></p>
      </div>
    </div>
  );
}

export default Login;
