// import { legacy_createStore as createStore } from "redux";
// import articleReducer from "./reducers/articleReducer";
 
// const store = createStore(articleReducer);
// //store : contient l'état global de ton application.

// export default store;



import { configureStore } from "@reduxjs/toolkit";
// import usersReducer from "./usersSlice";
import { logger } from "../app/loggerMiddleware";
import tacheSlice from "./tacheSlice"; 


export const store = configureStore({
  reducer: {
    tasks: tacheSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger),
});

export default store;