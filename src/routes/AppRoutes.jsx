import React from "react";
import { Routes, Route } from "react-router-dom";
import Splash from "../pages/Splash";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Tickets from "../pages/Tickets";
import Bookings from "../pages/Bookings";
import { ProtectedRoute } from "./ProtectedRoute";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Splash />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={
      <ProtectedRoute><Dashboard /></ProtectedRoute>
    } />
    <Route path="/users" element={
      <ProtectedRoute requireAdmin={true}><Users /></ProtectedRoute>
    } />
    <Route path="/tickets" element={
      <ProtectedRoute><Tickets /></ProtectedRoute>
    } />
    <Route path="/bookings" element={
      <ProtectedRoute><Bookings /></ProtectedRoute>
    } />
    <Route path="*" element={<Splash />} />
  </Routes>
);

export default AppRoutes;
