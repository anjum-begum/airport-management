import React, { useState } from "react";
import { useUser } from "../context/UserContext";
import { useAuth } from "../context/AuthContext";
import Modal from "../components/Modal";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Users() {
  const { users, addUser, editUser, removeUser } = useUser();
  const { currentUser } = useAuth();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });
  const [error, setError] = useState("");

  const startAdd = () => {
    setForm({ name: "", email: "", password: "", role: "user" });
    setEditing(null);
    setOpen(true);
  };

  const startEdit = (u) => {
    setForm({ name: u.name, email: u.email, password: u.password || "", role: u.role });
    setEditing(u);
    setOpen(true);
  };

  const submit = (e) => {
    e.preventDefault();
    try {
      if (editing) {
        editUser(editing.id, { name: form.name, email: form.email, password: form.password, role: form.role });
      } else {
        addUser({ name: form.name, email: form.email, password: form.password, role: form.role });
      }
      setOpen(false);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Users</h2>
        <Button onClick={startAdd}>Add User</Button>
      </div>

      <div className="space-y-2">
        {users.length === 0 && <div>No users</div>}
        {users.map(u => (
          <div key={u.id} className="flex items-center justify-between bg-white p-3 rounded shadow">
            <div>
              <div className="font-medium">{u.name} {u.id === currentUser.id && <span className="text-sm text-blue-600">(You)</span>}</div>
              <div className="text-sm text-gray-600">{u.email} • {u.role}</div>
            </div>
            <div className="space-x-2">
              <button onClick={() => startEdit(u)} className="px-2 py-1 border rounded">Edit</button>
              <button onClick={() => removeUser(u.id)} className="px-2 py-1 border rounded text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit User" : "Add User"}>
        <form onSubmit={submit} className="space-y-3">
          <Input label="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <Input label="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <Input label="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          <label className="block">
            Role
            <select className="w-full px-3 py-2 border rounded" value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          {error && <div className="text-red-500">{error}</div>}
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <button type="button" onClick={() => setOpen(false)} className="px-3 py-1 border rounded">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
