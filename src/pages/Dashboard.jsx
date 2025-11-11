import React from "react";
import { useAuth } from "../context/AuthContext";
import Card from "../components/Card";
import { useTicket } from "../context/TicketContext";
import { useUser } from "../context/UserContext";

export default function Dashboard() {
  const { currentUser } = useAuth();
  const { tickets } = useTicket();
  const { users } = useUser();

  const booked = tickets.filter(t => t.bookedBy).length;
  const upcoming = tickets.length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card title={`Welcome, ${currentUser.name}`}>
        <p>Role: {currentUser.role}</p>
      </Card>
      <Card title="Stats">
        <p>Users: {users.length}</p>
        <p>Tickets: {upcoming}</p>
        <p>Booked Tickets: {booked}</p>
      </Card>
      <Card title="Quick Actions">
        <p>Use the top navigation to access tickets, users, and bookings.</p>
      </Card>
    </div>
  );
}
