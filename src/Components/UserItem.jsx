import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";

const UserItem = ({ user }) => {
  const { deleteUser } = useContext(UserContext);

  return (
    <>
      <tr>
        <td>{user.id}</td>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>
            <button className="btn btn-danger btn-sm" onClick={() => deleteUser(user.id)}>Delete</button>
        </td>
      </tr>
    </>
  );
};

export default UserItem;
