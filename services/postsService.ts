import axios from "axios";
import { API_URL } from "@/lib/config";
import { postType } from "@/types/types";

export async function getPosts(){
    try {
        const resp = await axios.get(`${API_URL}/posts`);
        return resp.data;
    } catch (error: any) {
        console.error(error.message);
        return null;
    }
}

export async function createPost(post: postType): Promise<boolean> {
  try {
    await axios.post(`${API_URL}/posts`, post);
    return true; 
  } catch (error) {
    return false; 
  }
}

export async function editPost(post:postType){
    try {
        const resp = await axios.put(`${API_URL}/posts/${post.id}`, post);
        return resp.data;
    } catch (error) {
        return null;
    }
}

export async function deletePost(postId:number){
    try {
        const resp = await axios.delete(`${API_URL}/posts/${postId}`);
        return resp.data;
    } catch (error) {
        return null;
    }
}