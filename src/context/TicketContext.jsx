import React, { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../utils/storage";

const TicketContext = createContext();
export const useTicket = () => useContext(TicketContext);

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState(() => load("ams_tickets", [
    // sample flight ticket
    { id: 101, flightNo: "AM101", from: "LHR", to: "DXB", time: "2025-12-01T09:30", gate: "A1", status: "On Time", price: 250, bookedBy: null },
    { id: 102, flightNo: "AM102", from: "DXB", to: "LHR", time: "2025-12-02T14:00", gate: "B3", status: "Delayed", price: 230, bookedBy: null }
  ]));

  useEffect(() => save("ams_tickets", tickets), [tickets]);

  const addTicket = (ticket) => {
    const newTicket = { id: Date.now(), ...ticket, bookedBy: null };
    setTickets(prev => [newTicket, ...prev]);
    return newTicket;
  };

  const updateTicket = (id, patch) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t));
  };

  const deleteTicket = (id) => {
    setTickets(prev => prev.filter(t => t.id !== id));
  };

  // book: link user id to ticket (bookedBy)
  const bookTicket = (ticketId, userId) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, bookedBy: userId } : t));
  };

  const unbookTicket = (ticketId) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, bookedBy: null } : t));
  };

  return (
    <TicketContext.Provider value={{
      tickets,
      addTicket,
      updateTicket,
      deleteTicket,
      bookTicket,
      unbookTicket
    }}>
      {children}
    </TicketContext.Provider>
  );
};
