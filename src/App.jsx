import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css";

import UserProvider from "./Context/UserContext";
import UserList from "./Components/UserList";
import UserForm from "./Components/UserForm";




function App() {
  return (
    <>
      <UserProvider>
      <section className="container">
        <h2 className="text-center">User Managment App</h2>
        <UserForm />
        <UserList />
      </section>
      </UserProvider>
    </>
  );
}

export default App;
