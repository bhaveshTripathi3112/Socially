import React from "react";
import Post from "../Post/Post";
import { useQuery } from "@tanstack/react-query";
import { makeRequest } from "../../../axios";
function Posts() {
  
  const { isLoading, error, data } = useQuery({
    queryKey: ['posts'],
    queryFn: () => makeRequest.get("/posts").then(res =>{
      return res.data
    })

  })
  console.log(data);
  
  return (
    <div className="posts flex flex-col gap-12">
      {error
      ? "Something went wrong"
      : isLoading
      ? "Loading..."
      : data && data.map((post) => (
          <Post post={post} key={post.id} />
        ))}
    </div>
  );
}

export default Posts;
  