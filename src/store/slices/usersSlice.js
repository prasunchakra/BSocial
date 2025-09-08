import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock users data
const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Software Developer passionate about creating amazing user experiences',
    location: 'San Francisco, CA',
    website: 'https://johndoe.dev',
    followers: 1250,
    following: 340,
    posts: 89,
    joinedDate: '2023-01-15',
    isVerified: true,
    isFollowing: false,
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    bio: 'UX Designer | Coffee enthusiast | Dog lover',
    location: 'New York, NY',
    website: 'https://janesmith.design',
    followers: 2100,
    following: 450,
    posts: 156,
    joinedDate: '2022-08-20',
    isVerified: false,
    isFollowing: true,
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Product Manager | Tech enthusiast | Travel blogger',
    location: 'Seattle, WA',
    website: 'https://mikejohnson.blog',
    followers: 890,
    following: 200,
    posts: 67,
    joinedDate: '2023-03-10',
    isVerified: false,
    isFollowing: false,
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Marketing Director | Content creator | Fitness enthusiast',
    location: 'Austin, TX',
    website: 'https://sarahwilson.co',
    followers: 3200,
    following: 680,
    posts: 234,
    joinedDate: '2022-05-15',
    isVerified: true,
    isFollowing: true,
  },
];

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockUsers;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const followUser = createAsyncThunk(
  'users/followUser',
  async (userId, { getState, rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const state = getState();
      const user = state.users.users.find(u => u.id === userId);
      
      if (user) {
        const updatedUser = {
          ...user,
          isFollowing: !user.isFollowing,
          followers: user.isFollowing ? user.followers - 1 : user.followers + 1,
        };
        
        return updatedUser;
      }
      
      throw new Error('User not found');
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const searchUsers = createAsyncThunk(
  'users/searchUsers',
  async (query, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const filteredUsers = mockUsers.filter(user =>
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user.bio.toLowerCase().includes(query.toLowerCase())
      );
      
      return filteredUsers;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  users: [],
  searchResults: [],
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(followUser.fulfilled, (state, action) => {
        const index = state.users.findIndex(u => u.id === action.payload.id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
        
        const searchIndex = state.searchResults.findIndex(u => u.id === action.payload.id);
        if (searchIndex !== -1) {
          state.searchResults[searchIndex] = action.payload;
        }
      })
      .addCase(searchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
        state.error = null;
      })
      .addCase(searchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearSearchResults } = usersSlice.actions;
export default usersSlice.reducer;
