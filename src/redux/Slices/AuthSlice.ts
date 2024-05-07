import { createSlice } from '@reduxjs/toolkit'


const initialState = {
  logged_in: false,
  email: '',
  username: '',
  PhotoUrl: '',
}

const AuthSlice = createSlice({
  name: 'Autherisation',
  initialState,
  reducers : {
    IsLoggedin(state, action) {
      state.logged_in = action.payload;
    },
    SetEmail(state, action) {
      state.email = action.payload;
    },
    Setusername(state, action) {
      state.username = action.payload;
    },
    SetPhotoUrl(state, action) {
      state.PhotoUrl = action.payload;
    }
  }
});

export const { IsLoggedin, SetEmail, Setusername, SetPhotoUrl } = AuthSlice.actions;

export default AuthSlice.reducer;