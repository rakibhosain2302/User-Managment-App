import React, { createContext, useReducer } from "react";
import UserReducer from "./UserReducer";

export const UserContext = createContext();

const initialState = [
  { id: 1, name: "Rakib", email: "rakib@gmail.com" },
  { id: 2, name: "Rajib", email: "rajib@gmail.com" },
  { id: 3, name: "Hasan", email: "hasan@gmail.com" },
];

const UserProvider = ({ children }) => {
  const [users, dispatch] = useReducer(UserReducer, initialState);

  const addUser = (user) => {
    dispatch({ type: "ADD_USER", payload: user });
  };

  const deleteUser = (id) => {
    dispatch({ type: "DELETE_USER", payload: id });
  };

  return (
    <UserContext.Provider value={{ users, addUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
