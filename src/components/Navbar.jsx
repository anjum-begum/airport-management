import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const nav = useNavigate();

  const onLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <nav className="bg-white shadow">
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="text-xl font-bold">AirportMS</Link>

        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="hidden md:inline-block">Dashboard</Link>
          <Link to="/tickets" className="hidden md:inline-block">Tickets</Link>
          <Link to="/bookings" className="hidden md:inline-block">Bookings</Link>
          {currentUser?.role === "admin" && <Link to="/users" className="hidden md:inline-block">Users</Link>}
          {currentUser ? (
            <>
              <span className="px-3 py-1 rounded bg-gray-100">{currentUser.name}</span>
              <button onClick={onLogout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 bg-blue-600 text-white rounded">Login</Link>
              <Link to="/register" className="px-3 py-1 border rounded">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
