"use client";
import Card from "../../components/Card";
import { useFavoritesContext } from "../../context/FavoritesContext";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

type Review = {
  _id: string;
  itemId: string;
  cafeName: string;
  text: string;
  rating: number;
};

type FavoriteItem = {
  _id: string;
  cafeName: string;
  address: string;
  category?: string;
};

export default function ProfilePage() {
  const { data: session } = useSession();
  const { favoritesCount, setFavoritesCount } = useFavoritesContext();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [editRating, setEditRating] = useState<number>(5);

  const groupedReviews = reviews.reduce(
  (acc: Record<string, { cafeName: string; reviews: Review[] }>, review) => {
    if (!acc[review.itemId]) {
      acc[review.itemId] = {
        cafeName: review.cafeName,
        reviews: [],
      };
    }

    acc[review.itemId].reviews.push(review);
    return acc;
  },
  {}
);

  console.log("SESSION EMAIL:", session?.user?.email);

useEffect(() => {
  const fetchData = async () => {
    if (!session?.user?.email) return;

    try {
      const reviewsRes = await fetch("/api/users/reviews");
      const reviewsData = await reviewsRes.json();
      setReviews(reviewsData);

      const favoritesRes = await fetch("/api/users/favorites");
      const favoritesData = await favoritesRes.json();
      setFavorites(favoritesData);
      setFavoritesCount(favoritesData.length);
    } catch (error) {
      console.error("Error fetching profile data:", error);
    }
  };

  fetchData();
}, [session?.user?.email]);

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
        <p className="text-xl">Please log in to view this page.</p>
      </div>
    );
  }
  const handleDeleteReview = async (itemId: string, reviewId: string) => {
  try {
    const res = await fetch(`/api/items/${itemId}/reviews/${reviewId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error("Failed to delete review");
    }

    setReviews((prev) => prev.filter((review) => review._id !== reviewId));
  } catch (error) {
    console.error("Error deleting review:", error);
  }
};

const startEditingReview = (review: Review) => {
  setEditingReviewId(review._id);
  setEditText(review.text);
  setEditRating(review.rating);
};

const handleUpdateReview = async (itemId: string, reviewId: string) => {
  try {
    const res = await fetch(`/api/items/${itemId}/reviews/${reviewId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: editText,
        rating: editRating,
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to update review");
    }

    setReviews((prev) =>
      prev.map((review) =>
        review._id === reviewId
          ? { ...review, text: editText, rating: editRating }
          : review
      )
    );


    setEditingReviewId(null);
    setEditText("");
    setEditRating(5);
  } catch (error) {
    console.error("Error updating review:", error);
  }
};

 const handleRemoveFavorite = async (itemId: string) => {
      try {
        const res = await fetch("/api/users/favorites", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ itemId }),
        });

        if (!res.ok) {
          throw new Error("Failed to remove favorite");
        }

        const updated = favorites.filter((item) => item._id !== itemId);
        setFavorites(updated);
        setFavoritesCount(updated.length);
      } catch (error) {
        console.error("Error removing favorite:", error);
      }
    };
  const getReviewsForFavorite = (itemId: string) => {
    return reviews.filter((review) => review.itemId === itemId);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-black dark:text-white p-8">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        
        <h1 className="text-4xl font-bold mb-4">
          Welcome back, {session.user?.name}!
        </h1>

        <p className="text-lg mb-6">
          This is your authenticated view. From here, you can manage your
          favorite study spots and add new ones.
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Total Favorites: {favoritesCount}
        </p>

        <Link
          href="/add-item"
          className="inline-block bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition mb-8"
        >
          Add a New Study Spot
        </Link>
        <h2 className="text-2xl font-semibold mb-4 mt-8">Your Favorites</h2>
                    {favorites.length === 0 ? (
                      <p className="text-gray-500 mb-8">You have no favorite spots yet.</p>
                    ) : (
                      <div className="space-y-4 mb-8">
                        {favorites.map((item) => {
              const itemReviews = getReviewsForFavorite(item._id);

              return (
                <Card key={item._id} className="bg-gray-100 dark:bg-gray-700">
                  <div className="flex justify-between items-start gap-4">
                    <Link href={`/items/${item._id}`} className="block flex-1">
                      <h3 className="font-bold">{item.cafeName}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {item.address}
                      </p>
                      <p className="mt-1 text-sm">{item.category || "Study Spot"}</p>
                    </Link>

                    <button
                      onClick={() => handleRemoveFavorite(item._id)}
                      className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition"
                    >
                      Remove
                    </button>
                  </div>

                  {itemReviews.length > 0 && (
                    <div className="mt-4 border-t pt-3">
                      <h4 className="font-semibold mb-2">Your Reviews</h4>

                      <div className="space-y-2">
                        {itemReviews.map((review) => (
                          <div
                            key={review._id}
                            className="bg-white dark:bg-gray-800 p-3 rounded"
                          >
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              Rating: {review.rating}/5
                            </p>
                            <p className="mt-1">{review.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
        
       <h2 className="text-2xl font-semibold mb-4">Your Reviews</h2>

        {reviews.length === 0 ? (
          <p className="text-gray-500">You haven't written any reviews yet.</p>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedReviews).map(([itemId, group]) => (
              <Card key={itemId} className="bg-gray-100 dark:bg-gray-700">
                
                {/* Cafe Name (shown ONCE now) */}
                <h3 className="font-bold text-lg">{group.cafeName}</h3>

                <div className="mt-3 space-y-4">
                  {group.reviews.map((review) => (
                    <div
                      key={review._id}
                      className="bg-white dark:bg-gray-800 p-3 rounded"
                    >
                      {editingReviewId === review._id ? (
                        <div className="space-y-3">
                          <select
                            value={editRating}
                            onChange={(e) => setEditRating(Number(e.target.value))}
                            className="w-full px-3 py-2 rounded text-black"
                          >
                            <option value={5}>5 - Excellent</option>
                            <option value={4}>4 - Good</option>
                            <option value={3}>3 - Average</option>
                            <option value={2}>2 - Below Average</option>
                            <option value={1}>1 - Poor</option>
                          </select>

                          <textarea
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="w-full px-3 py-2 rounded text-black"
                            rows={3}
                          />

                          <div className="flex gap-2">
                            <button
                              onClick={() =>
                                handleUpdateReview(review.itemId, review._id)
                              }
                              className="bg-blue-600 text-white px-4 py-2 rounded"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingReviewId(null)}
                              className="bg-gray-500 text-white px-4 py-2 rounded"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            Rating: {review.rating}/5
                          </p>

                          <p className="mt-2">{review.text}</p>

                          <div className="flex gap-2 mt-4">
                            <button
                              onClick={() => startEditingReview(review)}
                              className="bg-yellow-500 text-white px-4 py-2 rounded"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() =>
                                handleDeleteReview(review.itemId, review._id)
                              }
                              className="bg-red-600 text-white px-4 py-2 rounded"
                            >
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}