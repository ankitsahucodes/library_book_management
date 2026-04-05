import { applyMiddleware, createStore } from "redux";
import loggerMiddleware from "./loggerMiddleware";

import bookReducer from "./bookReducer"

export default createStore(bookReducer, applyMiddleware(loggerMiddleware))