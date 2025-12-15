import { postType } from '@/types/types';
import { createSlice, PayloadAction  } from '@reduxjs/toolkit'

interface PostsState {
  value: postType[];
}

const initialState: PostsState = {
  value: [],
};

export const postsSlice = createSlice({
  name: 'posts',
  initialState: [] as postType[],
  reducers: {
    addPosts: (state, action: PayloadAction<postType[]>) => {
      return action.payload;
    }
  },
})

// Action creators are generated for each case reducer function
export const { addPosts } = postsSlice.actions

export default postsSlice.reducer