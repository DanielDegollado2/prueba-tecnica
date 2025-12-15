'use client';
import { Toast } from 'primereact/toast';
import Button from "@/components/button";
import { Card } from "@/components/card";
import CreatePost from "@/components/create";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux'
import { getPosts } from "@/services/postsService";
import { postType } from "@/types/types";
import { addPosts } from "@/redux/slices/postsSlice";

export default function Home() {
  const posts = useSelector((state : {posts : postType[]}) => state.posts)
  const [createPost, setCreatePost] = useState(false);

  const dispatch = useDispatch()

  useEffect(() => {
    async function getAllPosts(){
      try {
        const data = await getPosts();
        dispatch(addPosts(data));
        
      } catch (error) { 
        console.error("Failed to fetch posts", error);
      }
    }

    getAllPosts();
  }, [])

  function handleCreatePost(){
    setCreatePost(prev => !prev);
  }

  return (
    <div className="flex flex-col min-h-screen justify-center w-full md:w-[80%] py-4 ml-[0%] md:ml-[20%] bg-[#0D0D0D] px-5 mt-[35%] md:mt-[0%]">
      {createPost ? <CreatePost setCreatePost={setCreatePost}/> : <div onClick={handleCreatePost}><Button variant="primary">Create post</Button></div>}
      {posts.map(post => {
        return(
          <Card key={post.id} id = {post.id} body = {post.body} title = {post.title}/>
        )})}
    </div>
  );
}
