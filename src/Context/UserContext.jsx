import React, { createContext, useState} from 'react'

export const UserContext = createContext();

const UserProvider = ({children}) => {

    const [users, setUsers] = useState([
        {id:1, name: "Rakib", email: "rakib@gmail.com" },
        {id:2, name: "Rajib", email: "rajib@gmail.com" },
        {id:3, name: "Hasan", email: "hasan@gmail.com" },
    ]);

    const addUser = (user) => {
        user.id = users.length + 1;
        setUsers([...users, user])
    }


    const deleteUser = (id) => {
        setUsers(users.filter(user => user.id !== id))
    }


  return (
    <UserContext.Provider value={{users, addUser, deleteUser}}>
      {children}
    </UserContext.Provider>
  )
}

export default UserProvider
