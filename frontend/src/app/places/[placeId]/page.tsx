type Review = {
    author_name: string;
    rating: number;
    text: string;
    relative_time_description: string;
};

type PlaceDetails = {
    name: string;
    formatted_address: string;
    rating?: number;
    website?: string;
    url?: string;
    formatted_phone_number?: string;
    opening_hours?: {
        open_now?: boolean;
        weekday_text?: string [];
    };
    reviews?: Review[];
};

type PageProps = {
    params: Promise<{placeId: string }>;
};

export default async function PlaceDetailsPage({ params }: PageProps) {
    const { placeId } = await params;
    const res = await fetch(`http://localhost:3000/api/google/${placeId}`, {
        cache: "no-store",
    });
    const data = await res.json();
    const place: PlaceDetails | undefined = data.result;
    if (!place) {
        return <div className="p-8">Place not found</div>
    }
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">{place.name}</h1>
            <p>{place.formatted_address}</p>
            <p>Rating: {place.rating ?? "N/A"}</p>
            <p>{place.opening_hours?.open_now ? "Open now" : "Closed"}</p>
            
            {place.website && (
                <a href={place.website} target="_blank" rel="noopener noreferrer" className="block mt-4 underline">
                    Visit Website
                </a>
            )}         
            {place.url && (
                <a href={place.url} target="_blank" rel="noopener noreferrer" className="block underline">
                    Open in Maps
                </a>
            )}
            <h2 className="mt-6 text-xl font-semibold">Reviews</h2>
            {place.reviews?.map((r, i) => (
                <div key={i} className="mt-2 border p-2">
                    <p>{r.author_name}</p>
                    <p>{r.rating}/5</p>
                    <p>{r.text}</p>
                </div>
            ))}
        </div>
    )
}