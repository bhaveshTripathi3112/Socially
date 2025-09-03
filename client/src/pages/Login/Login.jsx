import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/authContext";
import { useState } from "react";

function Login() {
  const [inputs,setInputs] = useState({
      username:"",
      password:"",
      
    })
  
    const [err , setErr] = useState(null)
    
    const navigate = useNavigate()

    const handleChange = (e) =>{
      setInputs(prev => ({...prev , [e.target.name]:e.target.value}))
    }

    const {login} = useContext(AuthContext)

    const handleLogin = async(e) =>{
      e.preventDefault();
      try {
        await login(inputs)
        navigate("/")
      } catch (error) {
        setErr(error.response.data)
      }
        
    }
  return (
    <div className="h-screen flex items-center justify-center bg-[rgb(193,190,255)]">
      <div className="w-1/2 flex bg-white rounded-lg min-h-[600px] overflow-hidden shadow-lg">
        {/* Left section */}
        <div className="flex-1 bg-[url('https://images.pexels.com/photos/3228727/pexels-photo-3228727.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center relative p-12 flex flex-col gap-8 text-white before:absolute before:inset-0 before:bg-[rgba(39,11,96,0.5)] before:z-0">
          <div className="relative z-10 flex flex-col gap-8">
            <h1 className="text-[100px] leading-[100px] font-bold">Hello World.</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet officiis ad,
              nemo id ratione asperiores culpa temporibus, ullam eveniet tempore fugit
              neque minus doloremque numquam sint quidem.
            </p>
            <span className="text-sm">Don&apos;t have an account?</span>
            <Link to="/signup">
                <button className="w-1/2 px-4 py-2 bg-white text-purple-700 font-bold rounded cursor-pointer">
                SignUp
                </button>
            </Link>
          </div>
        </div>

        {/* Right section */}
        <div className="flex-1 p-12 flex flex-col gap-12 justify-center">
          <h1 className="text-[#555] text-3xl font-semibold">Login</h1>
          <form className="flex flex-col gap-8">
            <input
              type="text"
              placeholder="username"
              className="border-b border-gray-300 py-5 px-2 outline-none"
              name="username"
              onChange={handleChange}
            />
            <input
              type="password"
              placeholder="password"
              className="border-b border-gray-300 py-5 px-2 outline-none"
              name="password"
              onChange={handleChange}
            />
            
            <button className="w-1/2 px-4 py-2 bg-[#938eef] text-white font-bold rounded cursor-pointer"
            onClick={handleLogin}
            >
            Login
            </button>
            
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
