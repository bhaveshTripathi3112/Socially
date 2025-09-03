import React from "react";
import FacebookTwoToneIcon from "@mui/icons-material/FacebookTwoTone";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import TwitterIcon from "@mui/icons-material/Twitter";
import PlaceIcon from "@mui/icons-material/Place";
import LanguageIcon from "@mui/icons-material/Language";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Posts from "../../components/Posts/Posts";

function Profile() {
  return (
    <div className="profile bg-gray-100">
      {/* Cover & Profile Image */}
      <div className="relative w-full h-[300px]">
        <img
          src="https://images.pexels.com/photos/13440765/pexels-photo-13440765.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="cover"
          className="w-full h-full object-cover"
        />
        <img
          src="https://images.pexels.com/photos/14028501/pexels-photo-14028501.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load"
          alt="profile"
          className="w-[200px] h-[200px] rounded-full object-cover absolute left-1/2 -translate-x-1/2 top-[200px] border-4 border-white"
        />
      </div>

      {/* Profile Info */}
      <div className="px-20 py-5 sm:px-4">
        <div className="bg-white shadow-lg rounded-2xl p-10 flex justify-between items-center mb-5 sm:flex-col sm:gap-5 sm:p-6 sm:mt-24">
          
          {/* Left Section */}
          <div className="flex gap-3 items-center">
            <a href="http://facebook.com"><FacebookTwoToneIcon fontSize="large" /></a>
            <a href="http://instagram.com"><InstagramIcon fontSize="large" /></a>
            <a href="http://twitter.com"><TwitterIcon fontSize="large" /></a>
            <a href="http://linkedin.com"><LinkedInIcon fontSize="large" /></a>
            <a href="http://pinterest.com"><PinterestIcon fontSize="large" /></a>
          </div>

          {/* Center Section */}
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-2xl font-medium">John Doe</span>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <PlaceIcon />
                <span>USA</span>
              </div>
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <LanguageIcon />
                <span>lama.dev</span>
              </div>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-md">
                Follow
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex gap-3 items-center">
            <EmailOutlinedIcon className="cursor-pointer" />
            <MoreVertIcon className="cursor-pointer" />
          </div>
        </div>

        {/* Posts */}
        <Posts />
      </div>
    </div>
  );
}

export default Profile;
