// src/app/order/page.tsx
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react"; // 1. Import Suspense

// 2. Komponen Utama yang berisi Form (di dalam Suspense)
function OrderForm() {
  const router = useRouter();
  const searchParams = useSearchParams(); // Ini aman di dalam Suspense
  const gameId = searchParams.get("game") || "1";

  const [form, setForm] = useState({
    name: "",
    contact: "",
    game: gameId,
    service: "Quest Joki",
    target: "",
    deadline: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("Order placed successfully! Admin will contact you shortly.");
        router.push("/");
      } else {
        alert("Failed to place order.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl bg-zinc-800 p-8 rounded-lg shadow-xl border border-zinc-700">
      <h2 className="text-3xl font-bold mb-6 text-center">Place Your Order</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-zinc-300 mb-2">Your Name</label>
          <input
            type="text"
            required
            className="w-full bg-zinc-700 border border-zinc-600 rounded p-3 focus:outline-none focus:border-sky-500"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-zinc-300 mb-2">
            WhatsApp / Discord Contact
          </label>
          <input
            type="text"
            required
            placeholder="e.g., 081234567890 or discord_id"
            className="w-full bg-zinc-700 border border-zinc-600 rounded p-3 focus:outline-none focus:border-sky-500"
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-zinc-300 mb-2">Game</label>
            <select
              className="w-full bg-zinc-700 border border-zinc-600 rounded p-3 focus:outline-none"
              value={form.game}
              onChange={(e) => setForm({ ...form, game: e.target.value })}
            >
              <option value="1">Honkai Star Rail</option>
              <option value="2">Genshin Impact</option>
              <option value="3">Zenless Zone Zero</option>
            </select>
          </div>
          <div>
            <label className="block text-zinc-300 mb-2">Service Type</label>
            <select
              className="w-full bg-zinc-700 border border-zinc-600 rounded p-3 focus:outline-none"
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            >
              <option>Quest Joki</option>
              <option>Farming</option>
              <option>Exploration</option>
              <option>Endgame Content</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-zinc-300 mb-2">
            Target / Description
          </label>
          <textarea
            required
            placeholder="e.g., Clear Floor 12 Abyss, Do Daily Commission for 7 days"
            className="w-full bg-zinc-700 border border-zinc-600 rounded p-3 focus:outline-none h-24"
            onChange={(e) => setForm({ ...form, target: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-zinc-300 mb-2">Deadline</label>
          <input
            type="date"
            required
            className="w-full bg-zinc-700 border border-zinc-600 rounded p-3 focus:outline-none focus:border-sky-500"
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-zinc-600 text-white font-bold py-3 rounded transition duration-300"
        >
          {loading ? "Processing..." : "Submit Order"}
        </button>
      </form>
    </div>
  );
}

// 3. Komponen Default yang mengekspor Suspense
export default function OrderPage() {
  return (
    <main className="min-h-screen bg-zinc-900 text-white p-8 flex justify-center">
      <Suspense
        fallback={
          <div className="w-full max-w-xl bg-zinc-800 p-8 rounded-lg text-center">
            Loading Form...
          </div>
        }
      >
        <OrderForm />
      </Suspense>
    </main>
  );
}
