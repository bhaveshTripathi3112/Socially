import React, { useContext } from "react";
import { AuthContext } from "../../contexts/authContext";

function Stories() {
  const { currentUser } = useContext(AuthContext);

  const stories = [
    {
      id: 1,
      name: "John Doe",
      img: "https://images.pexels.com/photos/13916254/pexels-photo-13916254.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
    },
    {
      id: 2,
      name: "Jane Smith",
      img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      id: 3,
      name: "Alice Brown",
      img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      id: 4,
      name: "Bob Johnson",
      img: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
  ];

  return (
    <div className="flex gap-3 p-2 overflow-x-auto scrollbar-hide">
      {/* Current user story */}
      <div className="flex flex-col items-center flex-none w-32 sm:w-40">
        <div className="relative w-32 h-48 sm:w-40 sm:h-60 overflow-hidden rounded-lg">
          <img
            src={currentUser.profilePic}
            alt={currentUser.name}
            className="w-full h-full object-cover"
          />
          <button className="absolute bottom-2 right-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm border-2 border-white shadow">
            +
          </button>
        </div>
        <span className="text-xs sm:text-sm mt-1 text-center truncate">
          {currentUser.name}
        </span>
      </div>

      {/* Other stories */}
      {stories.map((story) => (
        <div
          key={story.id}
          className="flex flex-col items-center flex-none w-32 sm:w-40"
        >
          <div className="w-32 h-48 sm:w-40 sm:h-60 overflow-hidden rounded-lg border-2 border-pink-500">
            <img
              src={story.img}
              alt={story.name}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs sm:text-sm mt-1 text-center truncate">
            {story.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Stories;
