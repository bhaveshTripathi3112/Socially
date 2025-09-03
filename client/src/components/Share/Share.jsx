import { useContext } from "react";
import { AuthContext } from "../../contexts/authContext";
import Image from "../../assets/img.png";
import Map from "../../assets/map.png";
import Friend from "../../assets/friend.png";
import { useState } from "react";
import {useMutation,QueryClient, useQueryClient} from '@tanstack/react-query'
import { makeRequest } from "../../../axios";

const Share = () => {
  const { currentUser } = useContext(AuthContext);
  const [file,setFile] = useState(null)
  const[desc,setDesc] = useState("")

    const queryClient = useQueryClient()
    const mutation = useMutation({
    mutationFn: (newPost)=>{
        return makeRequest.post("/posts",newPost)
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries(["posts"])
    },
  })

    const handleClick = (e)=>{
        e.preventDefault()
        mutation.mutate({desc})
        setFile(null)

    }

  return (
    <div className="shadow-md rounded-2xl bg-white text-black mb-5">
      <div className="p-5">
        {/* Top Section */}
        <div className="flex items-center justify-between">
          {/* Left: profile + input */}
          <div className="flex items-center flex-[3] gap-3">
            <img
              src={currentUser.profilePic}
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
            <input
              type="text"
              placeholder={`What's on your mind ${currentUser.name}?`}
              className="border-none outline-none bg-transparent w-3/5 text-black px-2 py-4"
              onChange={e=>setDesc(e.target.value)}
            />
          </div>

          {/* Right: preview file (if added later) */}
          <div className="flex-1 flex justify-end">
            {/* Placeholder for previewed image/file */}
            <img
              src=""
              alt=""
              className="hidden w-24 h-24 object-cover rounded"
            />
          </div>
        </div>

        {/* Divider */}
        <hr className="my-5 border-t border-gray-300 dark:border-gray-700" />

        {/* Bottom Section */}
        <div className="flex items-center justify-between">
          {/* Left: options */}
          <div className="flex items-center gap-5">
            {/* Add Image */}
            <label htmlFor="file" className="flex items-center gap-2 cursor-pointer">
              <input type="file" id="file" className="hidden" onChange={e=>setFile(e.target.files[0])} />
              <img src={Image} alt="" className="h-5" />
              <span className="text-sm text-gray-500">Add Image</span>
            </label>

            {/* Add Place */}
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={Map} alt="" className="h-5" />
              <span className="text-sm text-gray-500">Add Place</span>
            </div>

            {/* Tag Friends */}
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={Friend} alt="" className="h-5" />
              <span className="text-sm text-gray-500">Tag Friends</span>
            </div>
          </div>

          {/* Right: Share Button */}
          <div>
            <button className="px-4 py-1 bg-indigo-500 text-white rounded-md hover:bg-indigo-600"
            onClick={handleClick}
            >
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Share;
