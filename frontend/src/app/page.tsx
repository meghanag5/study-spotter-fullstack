"use client";
import Link from "next/link";

export default function SplashPage() {
  return (
    <main
      className="relative w-screen h-screen flex flex-col justify-center items-center text-white overflow-hidden"
      style={{
        backgroundImage: 'url("/coffee.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 -z-10"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 drop-shadow-lg">
          Study Spotter
        </h1>
        <p className="text-lg sm:text-xl mb-6 max-w-xl mx-auto drop-shadow-md">
          Discover the best coffee shops and study spots in your area.
        </p>
        <Link href="/home">
          <button className="bg-gray-200 text-black px-6 py-3 rounded hover:bg-gray-300 transition">
            Get Started
          </button>
        </Link>
      </div>
    </main>
  );
}