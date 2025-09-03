import React, { useState } from "react";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteOutlinedIcon from "@mui/icons-material/FavoriteOutlined";
import TextsmsOutlinedIcon from "@mui/icons-material/TextsmsOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Link } from "react-router-dom";
import Comments from "../Comments/Comments";

function Post({ post }) {
  const [commentOpen, setCommentOpen] = useState(false);
  const liked = true; // temporary

  return (
    <div className="post bg-white text-gray-900 shadow-lg rounded-2xl my-5">
      <div className="container p-5">
        {/* User Info */}
        <div className="user flex items-center justify-between">
          <div className="userInfo flex items-center gap-5">
            <img
              src={post.profilePic}
              alt={post.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="details flex flex-col">
              <Link
                to={`/profile/${post.userId}`}
                className="no-underline text-gray-900"
              >
                <span className="name font-medium">{post.name}</span>
              </Link>
              <span className="date text-xs text-gray-500">1 min ago</span>
            </div>
          </div>
          <MoreHorizIcon className="cursor-pointer" />
        </div>

        {/* Post Content */}
        <div className="content mt-5">
          <p>{post.desc}</p>
          {post.img && (
            <img
              src={post.img}
              alt="post"
              className="w-full max-h-[500px] object-cover mt-5 rounded-lg"
            />
          )}
        </div>

        {/* Post Info (Likes, Comments, Share) */}
        <div className="info flex items-center gap-5 mt-5">
          <div className="item flex items-center gap-2 cursor-pointer text-sm">
            {liked ? (
              <FavoriteOutlinedIcon className="text-red-500" />
            ) : (
              <FavoriteBorderOutlinedIcon />
            )}
            12 likes
          </div>
          <div
            className="item flex items-center gap-2 cursor-pointer text-sm"
            onClick={() => setCommentOpen(!commentOpen)}
          >
            <TextsmsOutlinedIcon />
            12 Comments
          </div>
          <div className="item flex items-center gap-2 cursor-pointer text-sm">
            <ShareOutlinedIcon />
            Share
          </div>
        </div>

        {/* Comments Section */}
        {commentOpen && <Comments />}
      </div>
    </div>
  );
}

export default Post;
