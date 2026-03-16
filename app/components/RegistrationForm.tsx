"use client";

import { useState } from "react";

export default function RegistrationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    dietaryPreferences: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/attendees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Something went wrong.");
        return;
      }

      setMessage("🎉 Je bent ingeschreven!");
      setForm({
        name: "",
        email: "",
        company: "",
        role: "",
        dietaryPreferences: "",
      });
    } catch {
      setMessage("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-150 rounded bg-white p-8 md:p-16">
      <label htmlFor="name" className="font-semibold">Naam</label>
      <input
        required
        id="name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full border border-[#B8CCE0] p-3 rounded mt-2"
      />

      <label htmlFor="name" className="font-semibold">E-mail</label>
      <input
        required
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full border border-[#B8CCE0] p-3 rounded mt-2"
      />

      <label htmlFor="name" className="font-semibold">Bedrijf</label>
      <input
        value={form.company}
        onChange={(e) => setForm({ ...form, company: e.target.value })}
        className="w-full border border-[#B8CCE0] p-3 rounded"
      />

      <label htmlFor="name" className="font-semibold">Rol</label>
      <input
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
        className="w-full border border-[#B8CCE0] p-3 rounded mt-2"
      />

      <label htmlFor="name" className="font-semibold">Dieet voorkeuren</label>
      <input
        value={form.dietaryPreferences}
        onChange={(e) =>
          setForm({ ...form, dietaryPreferences: e.target.value })
        }
        className="w-full border border-[#B8CCE0] p-3 rounded mt-2"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-[#e56a54] text-white px-[22px] py-[15px] rounded text-xl font-semibold w-full"
      >
        {loading ? "Verzenden..." : "Schrijf je in"}
      </button>

      {message && <p className="mt-2">{message}</p>}
    </form>
  );
}