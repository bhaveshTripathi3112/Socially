import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios"
function Signup() {
   
  const [inputs,setInputs] = useState({
    username:"",
    email:"",
    password:"",
    name:""
  })

  const [err , setErr] = useState(null)

  const handleChange = (e) =>{
    setInputs(prev => ({...prev , [e.target.name]:e.target.value}))
  }

  console.log(inputs);
  
  const handleClick = async(e)=>{
    e.preventDefault()

    try {
      await axios.post("http://localhost:8800/api/auth/register",inputs)
    } catch (error) {
      setErr(error.response.data)
    }
  }

  console.log(err);
  

  return (
    <div className="h-screen flex items-center justify-center bg-[rgb(193,190,255)]">
      <div className="w-1/2 flex flex-row-reverse bg-white rounded-lg min-h-[600px] overflow-hidden shadow-lg">
        
        {/* Left side */}
        <div className="flex-1 bg-[url('https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center relative p-12 flex flex-col gap-8 text-white before:absolute before:inset-0 before:bg-[rgba(39,11,96,0.5)] before:z-0">
          <div className="relative z-10 flex flex-col gap-8">
            <h1 className="text-[100px] leading-[100px] font-bold">Hello Social.</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet officiis ad,
              nemo id ratione asperiores culpa temporibus, ullam eveniet tempore fugit
              neque minus doloremque numquam sint quidem.
            </p>
            <span className="text-sm">Do you have an account?</span>
            <Link to="/login">
                <button className="w-1/2 px-4 py-2 bg-white text-purple-700 font-bold rounded cursor-pointer">
                Login
                </button>
            </Link>
          </div>
        </div>

        {/* Right side */}
        <div className="flex-1 p-12 flex flex-col gap-12 justify-center">
          <h1 className="text-[#555] text-3xl font-semibold">Sign Up</h1>
          <form className="flex flex-col gap-8">
            <input
              type="text"
              placeholder="username"
              className="border-b border-gray-300 py-5 px-2 outline-none"
              name="username"
              onChange={handleChange}
            />
            <input
              type="email"
              placeholder="email"
              className="border-b border-gray-300 py-5 px-2 outline-none"
              name="email"
              
              onChange={handleChange}
            />
            <input
              type="password"
              placeholder="password"
              className="border-b border-gray-300 py-5 px-2 outline-none"
              name="password"
              
              onChange={handleChange}
            />
            <input
              type="text"
              placeholder="name"
              className="border-b border-gray-300 py-5 px-2 outline-none"
              name="name"
              
              onChange={handleChange}
            />
            
            <button className="w-1/2 px-4 py-2 bg-[#938eef] text-white font-bold rounded cursor-pointer"
            onClick={handleClick}
            >
              SignUp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
