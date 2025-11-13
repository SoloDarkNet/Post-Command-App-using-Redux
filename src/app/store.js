import { configureStore } from "@reduxjs/toolkit";
import postReducer from "../features/posts/postSlices";
import userReducer from "../features/Users/userSlice";

const store = configureStore({
  reducer: {
    posts: postReducer,
    users: userReducer,
  },
});
export default store;
