import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ImCross } from "react-icons/im";
import { stringify } from "postcss";

function Registor() {
  const navigate = useNavigate();
  const[name,setname]=useState("");
  const[email,setemail]=useState("");
  const[password,setpassword]=useState("")
  
  function handleform(e) {
    e.preventDefault();
   const obj={ name,email ,password}
   console.log(obj)
   fetch("/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(obj)
  })
  .then((res) => res.json())
  .then((data) => console.log(data)) // log response, not obj again
  .catch((error) => console.error("Error:", error));
  }
  return (
    <div className="bg-black bg-opacity-40 flex justify-center items-center inset-0 z-50 fixed ">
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
          Create Account{" "}
        </h2>
        <form action="" onSubmit={handleform}>
          <label className="block text-sm text-gray-700 mb-1">FullName</label>
          <input
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 mt-2 focus:ring-green-500"
            type="text"
            placeholder="Rehan fazal"
            onChange={(e)=>setname(e.target.value)}
          />
          <label className="block text-sm text-gray-700 mb-1 mt-2">Email</label>
          <input
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 mt-2 focus:ring-green-500"
            type="email"
            placeholder="Email"
            onChange={(e)=>setemail(e.target.value)}
          />
          <div>
            <label htmlFor="" className="block text-sm text-gray-700 mb-1 mt-2">
              password
            </label>
            <input
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 mt-2 focus:ring-green-500"
              type="password"
              placeholder="password"
              onChange={(e)=>setpassword(e.target.value)}
            />
          </div>
          <button
            className="w-full text-xl text-white bg-green-500 text-center mt-5 py-2 rounded"
            type="submit"
          >
            Register
          </button>
        </form>
        <p className="text-center text-gray-500 mt-2 text-bold ">
          Dont have not account{" "}
          <Link to={"/login"} className="text-green-500 hover:underline">
            Login{" "}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Registor;
