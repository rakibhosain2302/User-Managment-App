import React, { useContext } from "react";
import UserItem from "./UserItem";
import { UserContext } from "../Context/UserContext";

const UserList = () => {
  const { users } = useContext(UserContext);
  return (
    <div>
        <h3 className="text-center mt-5">User List</h3>
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserItem key={user.id} user={user}/>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
