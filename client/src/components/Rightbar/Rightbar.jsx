import React from "react";

function RightBar() {
  return (
    <div className="flex-[3] sticky top-[70px] h-[calc(100vh-70px)] overflow-y-scroll bg-gray-50 hidden md:block [&::-webkit-scrollbar]:hidden">
      <div className="p-5">
        
        {/* Suggestions */}
        <div className="shadow-md p-5 mb-5 bg-white rounded-lg">
          <span className="text-gray-500 font-medium">Suggestions For You</span>

          <div className="flex items-center justify-between my-5">
            <div className="flex items-center gap-5 relative">
              <img
                src="https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="font-medium text-gray-900">Jane Doe</span>
            </div>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Follow</button>
              <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">Dismiss</button>
            </div>
          </div>

          <div className="flex items-center justify-between my-5">
            <div className="flex items-center gap-5 relative">
              <img
                src="https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="font-medium text-gray-900">Jane Doe</span>
            </div>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Follow</button>
              <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">Dismiss</button>
            </div>
          </div>
        </div>

        {/* Latest Activities */}
        <div className="shadow-md p-5 mb-5 bg-white rounded-lg">
          <span className="text-gray-500 font-medium">Latest Activities</span>

          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center justify-between my-5">
              <div className="flex items-center gap-5 relative">
                <img
                  src="https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="profile"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <p className="text-gray-500 text-sm">
                  <span className="font-medium text-gray-900">Jane Doe</span> changed their cover picture
                </p>
              </div>
              <span className="text-xs text-gray-400">1 min ago</span>
            </div>
          ))}
        </div>

        {/* Online Friends */}
        <div className="shadow-md p-5 mb-5 bg-white rounded-lg">
          <span className="text-gray-500 font-medium">Online Friends</span>

          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-5 relative my-5">
              <img
                src="https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="absolute top-0 left-7 w-3 h-3 bg-green-500 rounded-full border border-white" />
              <span className="font-medium text-gray-900">Jane Doe</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RightBar;
