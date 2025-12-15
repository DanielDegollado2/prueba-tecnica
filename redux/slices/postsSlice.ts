import { postType } from '@/types/types';
import { createSlice, PayloadAction  } from '@reduxjs/toolkit'

interface PostsState {
  value: postType[];
}

const initialState: postType[] = [];

export const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPosts: (_state, action: PayloadAction<postType[]>) => {
      return action.payload;
    },
  },
});

export const { addPosts } = postsSlice.actions

export default postsSlice.reducer