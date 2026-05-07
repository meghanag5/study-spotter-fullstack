export default function SpotCard({ spot }: { spot: any }) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-bold">{spot.name}</h2>
      <p>{spot.description}</p>
    </div>
  );
}