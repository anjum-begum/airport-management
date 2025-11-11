import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Register() {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    setError("");
    try {
      register(form);
      nav("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>
      <form onSubmit={submit} className="space-y-3">
        <Input label="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <Input label="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <Input label="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        {error && <div className="text-red-500">{error}</div>}
        <Button type="submit">Register</Button>
      </form>
    </div>
  );
}
