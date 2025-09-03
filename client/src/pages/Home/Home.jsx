import React from "react";
import Stories from "../../components/Stories/Stories.jsx";
import Posts from "../../components/Posts/Posts.jsx";
import Share from "../../components/Share/Share.jsx";

function Home() {
  return (
    <div className="pt-[50px]">
      <div className="bg-gray-100 w-full min-h-screen p-4 sm:p-6 md:px-20 md:py-5">
      <Stories />
      <Share/>
      <Posts />
    </div>
    </div>
  );
}

export default Home;
