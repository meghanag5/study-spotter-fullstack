"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-[#8a7c72]">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="Logo"
          width={60}
          height={60}
        />
        <Link href="/" className="font-bold text-xl">
          Study Spotter
        </Link>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">

        {session ? (
          <>
            <span>
              Welcome, {session.user?.name || session.user?.email}
            </span>

            <button
              onClick={() => signOut()}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>

            {/* PROFILE BUTTON */}
            <Link
              href="/profile"
              className="bg-gray-700 text-white px-3 py-1 rounded"
            >
              Profile
            </Link>

          </>
        ) : (
          <Link
            href="/login"
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}