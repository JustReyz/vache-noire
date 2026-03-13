// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-900 text-zinc-100 font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 border-b border-zinc-800">
        <h1 className="text-2xl font-bold text-white">Vache Noire Services</h1>
        <div className="space-x-6">
          <Link href="#services" className="hover:text-sky-400 transition">
            Services
          </Link>
          <Link
            href="/order"
            className="bg-white text-black px-4 py-2 rounded font-semibold hover:bg-gray-200 transition"
          >
            Order Now
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-4">
        <h2 className="text-5xl font-extrabold mb-4">
          Professional Game Boosting
        </h2>
        <p className="text-zinc-400 text-xl max-w-2xl mb-8">
          Fast, Safe, and Trusted. Specializing in Honkai Star Rail, Genshin
          Impact, and Zenless Zone Zero.
        </p>
        <Link
          href="/order"
          className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition"
        >
          Get a Quote
        </Link>
      </section>

      {/* Services Grid */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-8 text-center">Our Games</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-6 hover:border-sky-500 transition duration-300">
            <div className="h-32 bg-zinc-700 rounded mb-4 flex items-center justify-center text-zinc-400">
              Game Image
            </div>
            <h4 className="text-xl font-bold mb-2">Honkai Star Rail</h4>
            <p className="text-zinc-400 text-sm mb-4">
              Traversal, MoC, PF, Farming services.
            </p>
            <Link
              href="/order?game=1"
              className="text-sky-400 font-semibold hover:underline"
            >
              Order Now &rarr;
            </Link>
          </div>
          {/* Card 2 */}
          <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-6 hover:border-sky-500 transition duration-300">
            <div className="h-32 bg-zinc-700 rounded mb-4 flex items-center justify-center text-zinc-400">
              Game Image
            </div>
            <h4 className="text-xl font-bold mb-2">Genshin Impact</h4>
            <p className="text-zinc-400 text-sm mb-4">
              Exploration, Abyss, Quest, Daily Login.
            </p>
            <Link
              href="/order?game=2"
              className="text-sky-400 font-semibold hover:underline"
            >
              Order Now &rarr;
            </Link>
          </div>
          {/* Card 3 */}
          <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-6 hover:border-sky-500 transition duration-300">
            <div className="h-32 bg-zinc-700 rounded mb-4 flex items-center justify-center text-zinc-400">
              Game Image
            </div>
            <h4 className="text-xl font-bold mb-2">Zenless Zone Zero</h4>
            <p className="text-zinc-400 text-sm mb-4">
              Shiyu Defense, Farming, Story Progression.
            </p>
            <Link
              href="/order?game=3"
              className="text-sky-400 font-semibold hover:underline"
            >
              Order Now &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-16 py-8 text-center text-zinc-500">
        <p>© 2026 Vache Noire Services. All rights reserved.</p>
        <div className="mt-4 space-x-4">
          <Link href="/terms" className="hover:text-white">
            Terms & Conditions
          </Link>
          <span>|</span>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            className="hover:text-white"
          >
            WhatsApp
          </a>
        </div>
      </footer>
    </main>
  );
}
