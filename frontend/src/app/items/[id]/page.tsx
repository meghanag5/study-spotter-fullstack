import { notFound } from "next/navigation";

async function getItem(id: string) {
  const res = await fetch(`http://localhost:3000/api/items/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  return res.json();
}

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ItemPage({ params }: PageProps) {
  const { id } = await params;
  const item = await getItem(id);

  if (!item) return notFound();


  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">{item.cafeName}</h1>
      <p className="mt-2">{item.address}</p>
      <div className="mt-4 flex gap-4">

      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="underline"
      >
        Open in Maps
      </a>
    </div>
      <h2 className="mt-6 text-xl font-semibold">Amenities</h2>
      <ul className="mt-2 mb-6 list-disc list-inside">
        {item.amenities?.wifi && <li>WiFi</li>}
        {item.amenities?.quiet && <li>Quiet</li>}
        {item.amenities?.outlets && <li>Outlets</li>}
        {item.amenities?.outdoorSeating && <li>Outdoor Seating</li>}
        {item.amenities?.petFriendly && <li>Pet Friendly</li>}
        {item.amenities?.goodCoffee && <li>Good Coffee</li>}
      </ul>

      <h2 className="mt-6 text-xl font-semibold">Reviews</h2>

      {item.reviews?.length > 0 ? (
        item.reviews.map((r: any) => (
          <div key={r._id} className="mt-2 border p-3 rounded">
            <p>{r.text}</p>
            <p>Rating: {r.rating}</p>
          </div>
        ))
      ) : (
        <p>No reviews yet</p>
      )}
    </div>
  );
}