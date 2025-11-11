import React, { useState } from "react";
import { useTicket } from "../context/TicketContext";
import Modal from "../components/Modal";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Tickets() {
  const { tickets, addTicket, updateTicket, deleteTicket } = useTicket();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ flightNo: "", from: "", to: "", time: "", gate: "", status: "On Time", price: 0 });

  const startAdd = () => {
    setEditing(null);
    setForm({ flightNo: "", from: "", to: "", time: "", gate: "", status: "On Time", price: 0 });
    setOpen(true);
  };

  const startEdit = (t) => {
    setEditing(t);
    setForm({ flightNo: t.flightNo, from: t.from, to: t.to, time: t.time, gate: t.gate, status: t.status, price: t.price });
    setOpen(true);
  };

  const submit = (e) => {
    e.preventDefault();
    if (editing) {
      updateTicket(editing.id, form);
    } else {
      addTicket(form);
    }
    setOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Tickets / Flights</h2>
        <Button onClick={startAdd}>Add Ticket</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {tickets.map(t => (
          <div key={t.id} className="bg-white p-4 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{t.flightNo} — {t.from} → {t.to}</div>
              <div className="text-sm text-gray-600">Time: {new Date(t.time).toLocaleString()} • Gate: {t.gate} • {t.status}</div>
              <div className="text-sm">Price: ${t.price} • Booked by: {t.bookedBy ? t.bookedBy : "nobody"}</div>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={() => startEdit(t)} className="px-2 py-1 border rounded">Edit</button>
              <button onClick={() => deleteTicket(t.id)} className="px-2 py-1 border rounded text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit Ticket" : "Add Ticket"}>
        <form onSubmit={submit} className="space-y-3">
          <Input label="Flight No" value={form.flightNo} onChange={e => setForm({...form, flightNo: e.target.value})} />
          <div className="grid grid-cols-2 gap-2">
            <Input label="From" value={form.from} onChange={e => setForm({...form, from: e.target.value})} />
            <Input label="To" value={form.to} onChange={e => setForm({...form, to: e.target.value})} />
          </div>
          <Input label="Time (ISO)" value={form.time} onChange={e => setForm({...form, time: e.target.value})} />
          <Input label="Gate" value={form.gate} onChange={e => setForm({...form, gate: e.target.value})} />
          <label className="block">
            Status
            <select className="w-full px-3 py-2 border rounded" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
              <option>On Time</option>
              <option>Delayed</option>
              <option>Cancelled</option>
            </select>
          </label>
          <Input label="Price" type="number" value={form.price} onChange={e => setForm({...form, price: Number(e.target.value)})} />
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <button type="button" onClick={() => setOpen(false)} className="px-3 py-1 border rounded">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
