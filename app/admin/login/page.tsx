"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const res = await fetch("/api/admin-login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      setError("Wrong password");
    }
  }

  return (
    <main className="bg-[#F1F6FB] w-full h-full pt-30">
      <div
        className="max-w-100 mx-auto relative h-80 flex flex-col justify-center px-8
          before:content-['']
          before:absolute
          before:bg-white
          before:left-0
          before:top-0
          before:h-[135%]
          before:w-[180%]
          before:ml-[-40%]
          before:mt-[-20%]
          before:rounded-[52%_48%_32%_68%/58%_67%_33%_42%]"
      >
        <h1 className="mb-6 relative text-[#005695] text-3xl font-semibold z-1">Admin login</h1>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-1">
          <input
            type="password"
            required
            placeholder="Wachtwoord"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-3 rounded border-[#B8CCE0]"
          />

          <button className="bg-[#e56a54] text-white px-5.5 py-3.75 rounded text-lg font-semibold">
            Inloggen
          </button>

          {error && <p className="text-red-500">{error}</p>}
        </form>
      </div>
    </main>
  );
}
