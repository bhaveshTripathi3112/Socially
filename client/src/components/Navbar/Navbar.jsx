import React, { useContext } from 'react'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/authContext';

function Navbar() {
    const {currentUser} = useContext(AuthContext)
  return (
    <div className="fixed top-0 left-0 w-full h-[50px] flex items-center justify-between px-5 border-b border-gray-300 bg-white z-50 shadow-md">
      
      {/* Left Section */}
      <div className="flex items-center gap-8">
        <Link to="/" className="font-bold text-xl text-blue-600">
          HelloSocial
        </Link>
        
        <HomeOutlinedIcon className="cursor-pointer"/>
        <DarkModeOutlinedIcon className="cursor-pointer"/>
        <GridViewOutlinedIcon className="cursor-pointer"/>
        
        {/* Search */}
        <div className="flex items-center gap-2 border border-gray-300 rounded-md px-2 py-1">
          <SearchOutlinedIcon className="text-gray-500"/>
          <input
            type="text"
            placeholder="search"
            className="border-none outline-none bg-transparent w-[500px] text-gray-800 
                       max-md:hidden max-lg:w-[200px]"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5 max-md:hidden">
        <PersonOutlinedIcon className="cursor-pointer"/>
        <EmailOutlinedIcon className="cursor-pointer"/>
        <NotificationsOutlinedIcon className="cursor-pointer"/>
        
        <div className="flex items-center gap-2 font-medium max-lg:hidden">
          <img
            src={currentUser.profilePic}
            alt="user"
            className="w-[30px] h-[30px] rounded-full object-cover"
          />
          <span>{currentUser.name}</span>
        </div>
      </div>
    </div>
  )
}

export default Navbar
