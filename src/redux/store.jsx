import { configureStore } from "@reduxjs/toolkit";
import appReducer from "../redux/appSlice";
import chatReducer from "../redux/chatSlice";

const store = configureStore({
  reducer: {
    app: appReducer,
    chat: chatReducer,
  },
});
export default store;
