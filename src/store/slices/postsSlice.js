import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock posts data
const mockPosts = [
  {
    id: '1',
    userId: '1',
    user: {
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      isVerified: true,
    },
    content: 'Just shipped a new feature that I\'m really excited about! The team has been working hard on this for months. 🚀',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
    likes: 42,
    comments: 8,
    shares: 3,
    isLiked: false,
    createdAt: '2024-01-15T10:30:00Z',
    type: 'post',
  },
  {
    id: '2',
    userId: '2',
    user: {
      name: 'Jane Smith',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      isVerified: false,
    },
    content: 'Design thinking workshop was amazing! Learned so much about user-centered design. Can\'t wait to apply these principles in my next project.',
    image: null,
    likes: 28,
    comments: 12,
    shares: 5,
    isLiked: true,
    createdAt: '2024-01-15T08:15:00Z',
    type: 'post',
  },
  {
    id: '3',
    userId: '1',
    user: {
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      isVerified: true,
    },
    content: 'Looking for a senior React developer to join our team. Remote work, competitive salary, and amazing culture. DM me if interested!',
    image: null,
    likes: 15,
    comments: 25,
    shares: 8,
    isLiked: false,
    createdAt: '2024-01-14T16:45:00Z',
    type: 'job',
  },
];

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockPosts;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newPost = {
        id: Date.now().toString(),
        ...postData,
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        createdAt: new Date().toISOString(),
        type: 'post',
      };
      
      mockPosts.unshift(newPost);
      return newPost;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const likePost = createAsyncThunk(
  'posts/likePost',
  async (postId, { getState, rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 200));
      
      const state = getState();
      const post = state.posts.posts.find(p => p.id === postId);
      
      if (post) {
        const updatedPost = {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
        };
        
        // Update in mock data
        const index = mockPosts.findIndex(p => p.id === postId);
        if (index !== -1) {
          mockPosts[index] = updatedPost;
        }
        
        return updatedPost;
      }
      
      throw new Error('Post not found');
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  posts: [],
  loading: false,
  error: null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
        state.error = null;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const index = state.posts.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.posts[index] = action.payload;
        }
      });
  },
});

export const { clearError } = postsSlice.actions;
export default postsSlice.reducer;
