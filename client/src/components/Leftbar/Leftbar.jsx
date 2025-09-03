import React, { useContext } from "react";
import Friends from "../../assets/1.png";
import Groups from "../../assets/2.png";
import Market from "../../assets/3.png";
import Watch from "../../assets/4.png";
import Memories from "../../assets/5.png";
import Events from "../../assets/6.png";
import Gaming from "../../assets/7.png";
import Gallery from "../../assets/8.png";
import Videos from "../../assets/9.png";
import Messages from "../../assets/10.png";
import Tutorials from "../../assets/11.png";
import Courses from "../../assets/12.png";
import Fund from "../../assets/13.png";
import { AuthContext } from "../../contexts/authContext";

function Leftbar() {
    const {currentUser} = useContext(AuthContext)
  return (
    <div className="flex-[1] sticky top-[70px] h-[calc(100vh-70px)] overflow-y-scroll bg-white text-gray-900 max-md:hidden [&::-webkit-scrollbar]:hidden">
      <div className="p-5">
        
        {/* First Menu */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <img
              src={currentUser.profilePic}
              alt="user"
              className="w-[30px] h-[30px] rounded-full object-cover"
            />
            <span className="text-sm">{currentUser.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Friends} alt="" className="w-[30px]" />
            <span className="text-sm">Friends</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Groups} alt="" className="w-[30px]" />
            <span className="text-sm">Groups</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Market} alt="" className="w-[30px]" />
            <span className="text-sm">Marketplace</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Watch} alt="" className="w-[30px]" />
            <span className="text-sm">Watch</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Memories} alt="" className="w-[30px]" />
            <span className="text-sm">Memories</span>
          </div>
        </div>

        <hr className="my-5 border-0 h-[0.5px] bg-gray-300" />

        {/* Shortcuts */}
        <div className="flex flex-col gap-5">
          <span className="text-xs">Your shortcuts</span>

          <div className="flex items-center gap-2">
            <img src={Events} alt="" className="w-[30px]" />
            <span className="text-sm">Events</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Gaming} alt="" className="w-[30px]" />
            <span className="text-sm">Gaming</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Gallery} alt="" className="w-[30px]" />
            <span className="text-sm">Gallery</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Videos} alt="" className="w-[30px]" />
            <span className="text-sm">Videos</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Messages} alt="" className="w-[30px]" />
            <span className="text-sm">Messages</span>
          </div>
        </div>

        <hr className="my-5 border-0 h-[0.5px] bg-gray-300" />

        {/* Others */}
        <div className="flex flex-col gap-5">
          <span className="text-xs">Others</span>

          <div className="flex items-center gap-2">
            <img src={Fund} alt="" className="w-[30px]" />
            <span className="text-sm">Fundraiser</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Tutorials} alt="" className="w-[30px]" />
            <span className="text-sm">Tutorials</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={Courses} alt="" className="w-[30px]" />
            <span className="text-sm">Courses</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leftbar;
