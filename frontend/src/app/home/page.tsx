"use client";
import AddItemButton from "../../components/AddItemButton";
import {useEffect, useState} from "react";
import Link from "next/link";


type Place = {
  place_id: string;
  name: string;
  formatted_address: string;
  rating?: number;
  opening_hours?: {
    open_now?: boolean;
  };
};  

type UserItem = {
  _id: string;
  cafeName: string;
  address: string;
  category?: string;
};

export default function HomePage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [userItems, setUserItems] = useState<UserItem[]>([]);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const res = await fetch("/api/google");
        const data = await res.json();
        console.log("GOOGLE DATA:", data);
        setPlaces(data.results || []);
      } catch (error) {
        console.error("Error fetching places:", error);
      }
    };
    const fetchUserItems = async () => {
      try {
        const res = await fetch("/api/items");
        const data = await res.json();
        setUserItems(data || []);
      } catch (error) {
        console.error("Error fetching user items:", error);
      }
    };
  

    fetchPlaces();
    fetchUserItems();
  }, []);
  return (
    <div className="min-h-[100vh] w-full p-6 bg-gray-50 dark:bg-gray-900 text-black dark:text-white">
    <h1 className="text-5xl font-bold mb-8 text-center">Welcome to Study Spotter</h1>
      <p className="text-lg mb-10 max-w-3xl mx-auto text-center">
        Discover the best coffee shops and study spots in your area. Rate, save, and share your favorite cafes.
      </p>

      <h2 className="text-3xl font-bold mb-6 mx-auto text-center">
        <AddItemButton />
      </h2>

      <h2 className="text-3xl font-bold mb-6">Study Spots</h2>

      {/* Grid for items */}
      {places.length === 0 ? (
        <p className="text-gray-500">Loading coffee shops...</p>
      ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {places.map((place) => (
          <Link
            key={place.place_id}
            href={`/places/${place.place_id}`}
            className="block bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform p-5"
          >
            <h3 className="text-xl font-semibold mb-2">{place.name}</h3>
            <p className="text-sm mb-2 text-gray-600 dark:text-gray-300">
              {place.formatted_address}
            </p>
            <p className="text-sm mb-1">
              Rating: {place.rating ? `${place.rating}/5` : "N/A"}
            </p>
            <p className="text-sm">
              {place.opening_hours?.open_now ? "Open now" : "Closed right now"}
            </p>
          </Link>
        ))}
      </div>
      )}
      <h2 className="text-3xl font-bold mb-6 mt-10">Community Added Spots</h2>

      {userItems.length === 0 ? (
        <p className="text-gray-500">No user-added spots yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {userItems.map((item) => (
            <Link
              key={item._id}
              href={`/items/${item._id}`}
              className="block bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform p-5"
            >
              <h3 className="text-xl font-semibold mb-2">{item.cafeName}</h3>
              <p className="text-sm mb-2 text-gray-600 dark:text-gray-300">
                {item.address}
              </p>
              <p className="text-sm">{item.category || "Study Spot"}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}