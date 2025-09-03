import React, { useContext } from 'react';
import { AuthContext } from '../../contexts/authContext';

function Comments() {
  const { currentUser } = useContext(AuthContext);

  const comments = [
    {
      id: 1,
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem nequeaspernatur ullam aperiam. Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem nequeaspernatur ullam aperiam",
      name: "John Doe",
      userId: 1,
      profilePicture:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    },
    {
      id: 2,
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem nequeaspernatur ullam aperiam",
      name: "Jane Doe",
      userId: 2,
      profilePicture:
        "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
  ];

  return (
    <div className="comments p-2">
      {/* Write Comment Section */}
      <div className="write flex items-center justify-between gap-5 my-5">
        <img
          src={currentUser.profilePic}
          alt={currentUser.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <input
          type="text"
          placeholder="Write a comment"
          className="flex-1 px-3 py-2 border border-gray-300 bg-transparent text-gray-900 rounded"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">
          Send
        </button>
      </div>

      {/* Comments List */}
      {comments.map((comment) => (
        <div key={comment.id} className="comment flex justify-between gap-5 my-7">
          <img
            src={comment.profilePicture}
            alt={comment.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="info flex-1 flex flex-col gap-1">
            <span className="font-medium">{comment.name}</span>
            <p className="text-gray-500">{comment.desc}</p>
          </div>
          <span className="date text-gray-400 text-xs self-center">
            1 hr ago
          </span>
        </div>
      ))}
    </div>
  );
}

export default Comments;
