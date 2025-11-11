import React, { createContext, useContext, useEffect, useState } from "react";
import { load, save, removeKey } from "../utils/storage";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

/**
 * Data model:
 * users: [{ id, name, email, password, role }]
 * currentUser: { id, name, email, role }
 */

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => load("ams_users", [
    // sample admin
    { id: 1, name: "Admin", email: "admin@ams.com", password: "admin123", role: "admin" },
  ]));
  const [currentUser, setCurrentUser] = useState(() => load("ams_currentUser", null));
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => save("ams_users", users), [users]);
  useEffect(() => save("ams_currentUser", currentUser), [currentUser]);

  const register = ({ name, email, password, role = "user" }) => {
    const exists = users.some(u => u.email === email);
    if (exists) throw new Error("Email already registered");
    const newUser = { id: Date.now(), name, email, password, role };
    setUsers(prev => [ ...prev, newUser ]);
    setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role });
    return newUser;
  };

  const login = ({ email, password }) => {
    setIsLoading(true);
    const user = users.find(u => u.email === email && u.password === password);
    setIsLoading(false);
    if (!user) throw new Error("Invalid credentials");
    const slim = { id: user.id, name: user.name, email: user.email, role: user.role };
    setCurrentUser(slim);
    return slim;
  };

  const logout = () => {
    setCurrentUser(null);
    removeKey("ams_currentUser");
  };

  const updateUser = (id, patch) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...patch } : u));
    if (currentUser?.id === id) {
      setCurrentUser(prev => prev ? { ...prev, ...patch } : prev);
    }
  };

  const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    if (currentUser?.id === id) logout();
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        isLoading,
        register,
        login,
        logout,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
