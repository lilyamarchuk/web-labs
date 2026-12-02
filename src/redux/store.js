import { createStore } from "redux";
import cartReducer from "./reducers";

var store = createStore(cartReducer);

export default store;

