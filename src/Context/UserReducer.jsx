import React from "react";

const UserReducer = (state, action) => {
  switch (action.type) {
    case "ADD_USER":
      return [
        ...state,
        {
          id: state.length + 1,
          name: action.payload.name,
          email: action.payload.email,
        },
      ];
    case "DELETE_USER":
      return state.filter((user) => user.id !== action.payload);
    default:
      return state;
  }
};

export default UserReducer;
