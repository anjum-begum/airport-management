import React, { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../utils/storage";

const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => load("ams_users", [])); // share same key as auth to keep consistency

  useEffect(() => save("ams_users", users), [users]);

  const addUser = (user) => {
    const exists = users.some(u => u.email === user.email);
    if (exists) throw new Error("Email exists");
    const newUser = { id: Date.now(), ...user };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  const editUser = (id, patch) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...patch } : u));
  };

  const removeUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  return (
    <UserContext.Provider value={{ users, addUser, editUser, removeUser }}>
      {children}
    </UserContext.Provider>
  );
};
