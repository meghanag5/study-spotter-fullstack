"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AddItemButton() {
  const { data: session } = useSession();
  const router = useRouter();

  const handleClick = () => {
    if (!session) {
      router.push("/login");
    } else {
      router.push("/add-item");
    }
  };

  return (
    <button
      onClick={handleClick}
      className="
        bg-green-500 
        text-white 
        px-6 py-3 
        rounded-lg 
        text-lg 
        transition-all 
        duration-200 
        hover:bg-green-600 
        hover:scale-105
      "
    >
      Add Spot
    </button>
  );
}