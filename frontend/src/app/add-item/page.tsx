"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPage() {

  const router = useRouter();
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    cafeName: "",
    address: "",
    rating: "",
    category: "Cafe",
    review: "",
    amenities: [] as string[],
    favorite: false,
  });

  const amenitiesList = [
    "WiFi",
    "Quiet",
    "Outlets",
    "Outdoor Seating",
    "Pet Friendly",
    "Good Coffee",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox" && name === "favorite") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({
        ...formData,
        favorite: checked,
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAmenityChange = (amenity: string) => {
    if (formData.amenities.includes(amenity)) {
      setFormData({
        ...formData,
        amenities: formData.amenities.filter((item) => item !== amenity),
      });
    } else {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, amenity],
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      try {
        const res = await fetch("/api/items", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cafeName: formData.cafeName,
            address: formData.address,
            rating: Number(formData.rating), 
            category: formData.category,
            review: formData.review,
            amenities: formData.amenities,
            isFavorite: formData.favorite,
          }),
        });

        if (!res.ok) {
          const text = await res.text();
          console.log("SERVER ERROR:", text);
          throw new Error("Failed to create item");
        }

        const data = await res.json();
        console.log("Saved:", data);

        // reset form
        setFormData({
          cafeName: "",
          address: "",
          rating: "",
          category: "Cafe",
          review: "",
          amenities: [],
          favorite: false,
        });
        setSuccess(true);
      } catch (err) {
        console.error(err);
      }
    };
    return (
        <div className="min-h-screen bg-gray-50">
          <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-gray-900">
              Add New Cafe
            </h1>
            {success && (
              <div className="mb-4 p-3 bg-green-100 text-green-800 rounded-lg text-center">
                Cafe added successfully! Redirecting...
              </div>
            )}
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Cafe Name *
                </label>
                <input
                  type="text"
                  name="cafeName"
                  value={formData.cafeName}
                  onChange={handleChange}
                  placeholder="e.g., Blue Bottle Coffee"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black placeholder:text-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Address *
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="e.g., 123 Main St, San Francisco, CA"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black placeholder:text-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Your Rating *
                  </label>
                  <select 
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black placeholder:text-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                    <option value="">Select rating</option>
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Good</option>
                    <option value="3">3 - Average</option>
                    <option value="2">2 - Below Average</option>
                    <option value="1">1 - Poor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Category
                  </label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black placeholder:text-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                    <option value="Cafe">Cafe</option>
                    <option value="Coffee Shop">Coffee Shop</option>
                    <option value="Study Spot">Study Spot</option>
                    <option value="Coworking Space">Coworking Space</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Amenities
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['WiFi', 'Quiet', 'Outlets', 'Outdoor Seating', 'Pet Friendly', 'Good Coffee'].map((amenity) => (
                    <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={formData.amenities.includes(amenity)} onChange={() => handleAmenityChange(amenity)} className="w-4 h-4 text-amber-600 border-gray-300 rounded" />
                      <span className="text-sm text-gray-900">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Review / Comments
                </label>
                <textarea
                  name="review"
                  value={formData.review}
                  onChange={handleChange}
                  placeholder="Share your experience at this cafe..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black placeholder:text-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                ></textarea>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="favorite" checked={formData.favorite} onChange={handleChange} className="w-4 h-4 text-amber-600 border-gray-300 rounded" />
                  <span className="text-sm text-gray-900">Add to my favorites</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-xl hover:bg-amber-700"
                >
                  Add Cafe
                </button>
              </div>
            </form>
          </div>
        </div>
        )
      
}