import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../Feactures/TodoSlices";
 export const store= configureStore({
    reducer:{
        todos: todoReducer,
    },
 }) 