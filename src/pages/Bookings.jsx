import React from "react";
import { useTicket } from "../context/TicketContext";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function Bookings() {
  const { tickets, bookTicket, unbookTicket } = useTicket();
  const { currentUser } = useAuth();

  const myBookings = tickets.filter(t => t.bookedBy === currentUser.id);
  const available = tickets.filter(t => !t.bookedBy);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Available Flights</h3>
        <div className="space-y-2">
          {available.length === 0 && <div>No flights available</div>}
          {available.map(t => (
            <div key={t.id} className="bg-white p-3 rounded shadow flex justify-between">
              <div>
                <div className="font-medium">{t.flightNo} — {t.from} → {t.to}</div>
                <div className="text-sm text-gray-600">{new Date(t.time).toLocaleString()} • Gate: {t.gate}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-sm">${t.price}</div>
                <Button onClick={() => bookTicket(t.id, currentUser.id)}>Book</Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">My Booked Flights</h3>
        <div className="space-y-2">
          {myBookings.length === 0 && <div>You have no bookings</div>}
          {myBookings.map(t => (
            <div key={t.id} className="bg-white p-3 rounded shadow flex justify-between">
              <div>
                <div className="font-medium">{t.flightNo} — {t.from} → {t.to}</div>
                <div className="text-sm text-gray-600">{new Date(t.time).toLocaleString()} • Gate: {t.gate}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-sm">${t.price}</div>
                <button onClick={() => unbookTicket(t.id)} className="px-3 py-1 border rounded text-red-600">Cancel</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
