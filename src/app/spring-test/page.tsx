
import { getDestinations } from "@/lib/api";

export default async function SpringTestPage() {
  try {
    const destinations = await getDestinations();

    return (
      <main className="min-h-screen bg-gray-50 p-8 text-black">
        <h1 className="mb-4 text-3xl font-bold">
          Spring Boot + React Connected
        </h1>

        <p className="mb-6 text-green-700">
          Successfully loaded {destinations.length} destinations
          from Spring Boot.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          {destinations.map((place) => (
            <div key={place.id} className="rounded-lg border bg-white p-5">
              <h2 className="text-xl font-semibold">{place.name}</h2>
              <p>{place.state}</p>
              <p className="mt-2">{place.description}</p>
            </div>
          ))}
        </div>
      </main>
    );
  } catch (error) {
    return (
      <main className="p-8 text-red-700">
        <h1 className="text-2xl font-bold">Connection failed</h1>
        <p className="mt-3">
          Could not load destinations from Spring Boot on port 8080.
        </p>
        <pre className="mt-4 whitespace-pre-wrap">
          {error instanceof Error ? error.message : "Unknown error"}
        </pre>
      </main>
    );
  }
}
