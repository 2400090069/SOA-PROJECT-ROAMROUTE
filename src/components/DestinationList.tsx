
"use client";

import { useEffect, useState } from "react";
import { getDestinations, type Destination } from "@/lib/api";

export default function DestinationList() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDestinations()
      .then(setDestinations)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading real destinations...</p>;

  if (error) {
    return <p className="text-red-600">Error: {error}</p>;
  }

  return (
    <div>
      <h2 className="mb-4 text-xl font-bold">
        Total Destinations: {destinations.length}
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {destinations.map((destination) => (
          <div
            key={destination.id}
            className="rounded-xl border bg-white p-5 text-black shadow"
          >
            <h3 className="text-xl font-bold">
              {destination.name}
            </h3>

            <p>{destination.state}</p>
            <p className="mt-2">{destination.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
