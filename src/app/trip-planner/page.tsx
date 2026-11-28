
"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Compass,
  ExternalLink,
  Leaf,
  LoaderCircle,
  MapPin,
  MapPinned,
  Plus,
  Route as RouteIcon,
  Save,
  Sparkles,
  Trash2,
  Trees,
  X,
} from "lucide-react";

import { destinations, distanceKm, findDestination } from "@/lib/destinations";

const KEY = "ps030-trip-v1";
const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080"
).replace(/\/$/, "");

type Destination = (typeof destinations)[number];

type SavedTripResponse = {
  id?: number | string;
  tripId?: number | string;
  message?: string;
  [key: string]: unknown;
};

function getAuthToken(): string {
  if (typeof window === "undefined") return "";

  return (
    localStorage.getItem("token") ||
    localStorage.getItem("jwt") ||
    localStorage.getItem("authToken") ||
    localStorage.getItem("accessToken") ||
    ""
  );
}

function redirectToLogin() {
  window.location.href = `/login?redirect=${encodeURIComponent(
    "/trip-planner"
  )}`;
}

function getDestination(id: string): Destination | undefined {
  return findDestination(id) as Destination | undefined;
}

function PlannerContent() {
  const searchParams = useSearchParams();

  const [stops, setStops] = useState<string[]>([]);
  const [initialized, setInitialized] = useState(false);
  const [title, setTitle] = useState("My South India Adventure");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedTripId, setSavedTripId] = useState<string | number | null>(null);
  const [showAllDestinations, setShowAllDestinations] = useState(false);

  const route = useMemo(
    () =>
      stops
        .map((id) => getDestination(id))
        .filter((item): item is Destination => Boolean(item)),
    [stops]
  );

  const totalDistance = useMemo(() => {
    if (route.length < 2) return 0;

    try {
      const distance = route.slice(1).reduce(
        (total, destination, index) =>
          total + Number(distanceKm(route[index], destination) || 0),
        0
      );
      return Math.round(distance);
    } catch {
      return 0;
    }
  }, [route]);

  const availableDestinations = useMemo(
    () => destinations.filter((destination) => !stops.includes(destination.id)),
    [stops]
  );

  const mapSearch = useMemo(
    () => route.map((destination) => destination.name).join(" to "),
    [route]
  );

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);

      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setStops(
            parsed
              .filter((id): id is string => typeof id === "string")
              .filter((id) => Boolean(getDestination(id)))
          );
        }
      }
    } catch {
      // Ignore an invalid local draft and let the user start a new trip.
    }

    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;

    const sample = searchParams.get("sample");
    const addId = searchParams.get("add");

    if (sample === "1") {
      const sampleRoute = [
        "chennai",
        "mahabalipuram",
        "puducherry",
        "bengaluru",
      ].filter((id) => Boolean(getDestination(id)));

      if (sampleRoute.length) {
        setStops(sampleRoute);
        setMessage("Sample route loaded. Make it your own!");
        setError("");
      }
      return;
    }

    if (addId) {
      const destination = getDestination(addId);

      if (destination) {
        setStops((current) =>
          current.includes(addId) ? current : [...current, addId]
        );
        setMessage(`${destination.name} added to your route.`);
        setError("");
      }
    }
  }, [initialized, searchParams]);

  useEffect(() => {
    if (!initialized) return;

    try {
      localStorage.setItem(KEY, JSON.stringify(stops));
    } catch {
      // The in-memory planner remains usable if browser storage is unavailable.
    }
  }, [stops, initialized]);

  const addStop = useCallback((id: string) => {
    const destination = getDestination(id);
    if (!destination) return;

    setStops((current) =>
      current.includes(id) ? current : [...current, id]
    );
    setMessage(`${destination.name} added to your route.`);
    setError("");
    setSavedTripId(null);
  }, []);

  function removeStop(id: string) {
    const destination = getDestination(id);

    setStops((current) => current.filter((stopId) => stopId !== id));
    setMessage(destination ? `${destination.name} removed.` : "");
    setError("");
    setSavedTripId(null);
  }

  function moveStop(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;

    if (nextIndex < 0 || nextIndex >= stops.length) return;

    setStops((current) => {
      const updated = [...current];
      [updated[index], updated[nextIndex]] = [
        updated[nextIndex],
        updated[index],
      ];
      return updated;
    });

    setMessage("Your route order has been updated.");
    setSavedTripId(null);
  }

  function clearRoute() {
    setStops([]);
    setMessage("Your planner is ready for a new adventure.");
    setError("");
    setSavedTripId(null);
  }

  async function saveTrip() {
    if (saving) return;

    if (route.length === 0) {
      setError("Add at least one destination before saving your trip.");
      setMessage("");
      return;
    }

    const token = getAuthToken();

    if (!token) {
      redirectToLogin();
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_BASE}/api/trips`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim() || "My Travel Adventure",
          destinationIds: route.map((destination) => destination.id),
        }),
      });

      const result = (await response.json().catch(() => ({}))) as SavedTripResponse;

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("jwt");
        localStorage.removeItem("authToken");
        localStorage.removeItem("accessToken");
        redirectToLogin();
        return;
      }

      if (!response.ok) {
        throw new Error(
          typeof result.message === "string"
            ? result.message
            : `Unable to save your trip (${response.status}). Please try again.`
        );
      }

      const tripId = result.tripId ?? result.id ?? null;
      setSavedTripId(tripId);
      setMessage(
        tripId !== null
          ? `Your trip was saved successfully! Trip ID: ${tripId}`
          : "Your trip was saved successfully!"
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while saving your trip."
      );
    } finally {
      setSaving(false);
    }
  }

  const displayedDestinations = showAllDestinations
    ? availableDestinations
    : availableDestinations.slice(0, 6);

  return (
    <main className="min-h-screen bg-[#f7f5ec] text-[#24382c]">
      {/* Scenic header */}
      <section className="relative isolate overflow-hidden bg-[#173b2b]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=85')",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102d22]/90 via-[#173b2b]/70 to-[#173b2b]/30" />

        <div className="mx-auto max-w-7xl px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-8">
          <nav className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                <Leaf size={22} />
              </span>
              <span className="text-lg font-bold tracking-tight">
                Roam Route
              </span>
            </Link>

            <Link
              href="/destinations"
              className="rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Explore places
            </Link>
          </nav>

          <div className="grid items-end gap-8 pt-14 md:grid-cols-[1fr_auto] md:pt-20">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                <Sparkles size={16} />
                YOUR PERSONAL TRAVEL PLANNER
              </div>

              <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                Your next adventure,
                <span className="block font-medium italic text-[#d7e8bb]">
                  naturally.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
                Choose the places you love, arrange your route, and bring your
                next journey to life—one stop at a time.
              </p>
            </div>

            <div className="hidden min-w-44 rounded-3xl border border-white/20 bg-white/10 p-5 text-white shadow-xl backdrop-blur-md md:block">
              <Trees size={28} className="mb-3 text-[#d7e8bb]" />
              <p className="text-3xl font-bold">{route.length}</p>
              <p className="mt-1 text-sm text-white/80">
                {route.length === 1 ? "destination selected" : "destinations selected"}
              </p>
              <div className="mt-4 h-px bg-white/20" />
              <p className="mt-3 text-sm text-white/80">
                {totalDistance > 0
                  ? `Approx. ${totalDistance} km between stops`
                  : "Your journey starts here"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        {/* Status messages */}
        {message && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-[#c8e3cc] bg-[#edf7eb] p-4 text-sm text-[#285c43]"
          >
            <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            <p className="flex-1">{message}</p>
            <button
              type="button"
              onClick={() => setMessage("")}
              aria-label="Dismiss message"
              className="rounded-lg p-1 hover:bg-[#dcefd9]"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <p className="flex-1">{error}</p>
            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="rounded-lg p-1 hover:bg-red-100"
            >
              <X size={17} />
            </button>
          </div>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Main planner */}
          <div className="min-w-0 space-y-8">
            <section className="rounded-3xl border border-[#e2e8d9] bg-[#fffef9] p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#65816b]">
                    YOUR JOURNEY
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Build your route
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[#647568]">
                    Give your trip a name, then add places in the order you want
                    to visit them.
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f0df] text-[#285c43]">
                  <RouteIcon size={24} />
                </span>
              </div>

              <label
                htmlFor="trip-title"
                className="mb-2 block text-sm font-semibold text-[#344b3b]"
              >
                Trip name
              </label>
              <input
                id="trip-title"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setSavedTripId(null);
                }}
                maxLength={120}
                placeholder="e.g. My South India Adventure"
                className="w-full rounded-xl border border-[#dce4d5] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#9aa69a] focus:border-[#548367] focus:ring-4 focus:ring-[#548367]/10"
              />

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm text-[#647568]">
                  <MapPinned size={17} className="text-[#477653]" />
                  <span>
                    {route.length} {route.length === 1 ? "stop" : "stops"} in your itinerary
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/destinations"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#d5e1d1] px-4 py-2.5 text-sm font-semibold text-[#285c43] transition hover:bg-[#f0f5eb]"
                  >
                    <Plus size={16} />
                    Add places
                  </Link>

                  <button
                    type="button"
                    onClick={clearRoute}
                    disabled={route.length === 0}
                    className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#778477] transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Trash2 size={16} />
                    Clear
                  </button>
                </div>
              </div>

              {/* Route stops */}
              <div className="mt-7">
                {route.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#cbd9c7] bg-[#f8f8f0] px-5 py-12 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f0df] text-[#477653]">
                      <Compass size={27} />
                    </span>
                    <h3 className="mt-4 text-lg font-bold">
                      Your journey starts here
                    </h3>
                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#647568]">
                      Add your first destination and start shaping your perfect
                      getaway.
                    </p>
                    <Link
                      href="/destinations"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#285c43] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1c4030]"
                    >
                      Explore destinations <ArrowRight size={16} />
                    </Link>
                  </div>
                ) : (
                  <ol className="space-y-3">
                    {route.map((destination, index) => (
                      <li
                        key={`${destination.id}-${index}`}
                        className="relative flex gap-3 rounded-2xl border border-[#e2e8d9] bg-white p-3 transition hover:border-[#b9ceb5] hover:shadow-sm sm:gap-4 sm:p-4"
                      >
                        <div className="flex w-9 shrink-0 flex-col items-center">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#285c43] text-sm font-bold text-white shadow-sm">
                            {index + 1}
                          </span>
                          {index < route.length - 1 && (
                            <span className="mt-2 min-h-7 w-px flex-1 bg-[#cbdcc5]" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1 py-1">
                          <h3 className="font-bold text-[#24382c]">
                            {destination.name}
                          </h3>
                          {"state" in destination && destination.state && (
                            <p className="mt-1 flex items-center gap-1.5 text-sm text-[#718071]">
                              <MapPin size={14} />
                              {destination.state}
                            </p>
                          )}
                          {"region" in destination && destination.region && (
                            <span className="mt-2 inline-flex rounded-full bg-[#edf3e7] px-2.5 py-1 text-xs font-medium text-[#477653]">
                              {destination.region}
                            </span>
                          )}
                        </div>

                        <div className="flex shrink-0 flex-col items-center gap-1 sm:flex-row">
                          <button
                            type="button"
                            onClick={() => moveStop(index, -1)}
                            disabled={index === 0}
                            aria-label={`Move ${destination.name} up`}
                            title="Move up"
                            className="rounded-lg p-2 text-[#617564] transition hover:bg-[#edf3e7] hover:text-[#285c43] disabled:cursor-not-allowed disabled:opacity-25"
                          >
                            <ArrowUp size={17} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveStop(index, 1)}
                            disabled={index === route.length - 1}
                            aria-label={`Move ${destination.name} down`}
                            title="Move down"
                            className="rounded-lg p-2 text-[#617564] transition hover:bg-[#edf3e7] hover:text-[#285c43] disabled:cursor-not-allowed disabled:opacity-25"
                          >
                            <ArrowDown size={17} />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeStop(destination.id)}
                            aria-label={`Remove ${destination.name}`}
                            title="Remove stop"
                            className="rounded-lg p-2 text-[#8a9588] transition hover:bg-red-50 hover:text-red-700"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              {route.length > 0 && (
                <div className="mt-6 rounded-2xl bg-[#f2f5eb] p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-white p-2 text-[#477653]">
                      <RouteIcon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#344b3b]">
                        Your route at a glance
                      </p>
                      <p className="mt-1 text-sm leading-6 text-[#647568]">
                        {route.map((destination) => destination.name).join(" → ")}
                      </p>
                      {totalDistance > 0 && (
                        <p className="mt-2 text-sm font-semibold text-[#285c43]">
                          Approximately {totalDistance} km between stops
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Add destination panel */}
            <section className="rounded-3xl border border-[#e2e8d9] bg-[#fffef9] p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#65816b]">
                    FIND YOUR NEXT STOP
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight">
                    More places to explore
                  </h2>
                  <p className="mt-2 text-sm text-[#647568]">
                    Add another destination to make the journey yours.
                  </p>
                </div>

                <Link
                  href="/destinations"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#285c43] hover:text-[#1c4030]"
                >
                  Browse all <ArrowRight size={16} />
                </Link>
              </div>

              {availableDestinations.length === 0 ? (
                <div className="mt-6 rounded-2xl bg-[#f2f5eb] p-5 text-sm text-[#647568]">
                  You've added every available destination to this route.
                </div>
              ) : (
                <>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {displayedDestinations.map((destination) => (
                      <article
                        key={destination.id}
                        className="flex flex-col rounded-2xl border border-[#e2e8d9] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#b9ceb5] hover:shadow-md"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf3e7] text-[#477653]">
                          <MapPin size={19} />
                        </div>
                        <h3 className="font-bold text-[#24382c]">
                          {destination.name}
                        </h3>
                        {"state" in destination && destination.state && (
                          <p className="mt-1 text-sm text-[#718071]">
                            {destination.state}
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={() => addStop(destination.id)}
                          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d5e1d1] px-3 py-2.5 text-sm font-semibold text-[#285c43] transition hover:border-[#285c43] hover:bg-[#edf3e7]"
                        >
                          <Plus size={16} />
                          Add to route
                        </button>
                      </article>
                    ))}
                  </div>

                  {availableDestinations.length > 6 && (
                    <button
                      type="button"
                      onClick={() => setShowAllDestinations((value) => !value)}
                      className="mt-5 w-full rounded-xl border border-[#d5e1d1] px-4 py-3 text-sm font-semibold text-[#285c43] transition hover:bg-[#edf3e7]"
                    >
                      {showAllDestinations
                        ? "Show fewer destinations"
                        : `Show all ${availableDestinations.length} destinations`}
                    </button>
                  )}
                </>
              )}
            </section>
          </div>

          {/* Trip summary and map */}
          <aside className="space-y-6 lg:sticky lg:top-6">
            <section className="overflow-hidden rounded-3xl bg-[#285c43] text-white shadow-lg">
              <div className="border-b border-white/15 p-6">
                <div className="flex items-center gap-2 text-sm font-medium text-[#d7e8bb]">
                  <Leaf size={17} />
                  YOUR TRIP SUMMARY
                </div>
                <h2 className="mt-3 text-2xl font-bold">Ready to roam?</h2>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  Save your itinerary and keep your travel plans together.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-px bg-white/15">
                <div className="bg-[#285c43] p-5">
                  <MapPinned size={20} className="text-[#d7e8bb]" />
                  <p className="mt-3 text-2xl font-bold">{route.length}</p>
                  <p className="mt-1 text-xs text-white/75">Destinations</p>
                </div>
                <div className="bg-[#285c43] p-5">
                  <RouteIcon size={20} className="text-[#d7e8bb]" />
                  <p className="mt-3 text-2xl font-bold">
                    {totalDistance > 0 ? totalDistance : "—"}
                  </p>
                  <p className="mt-1 text-xs text-white/75">
                    Approx. km between stops
                  </p>
                </div>
              </div>

              <div className="p-5">
                <button
                  type="button"
                  onClick={saveTrip}
                  disabled={saving || route.length === 0}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e0edc9] px-5 py-3.5 font-bold text-[#234735] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Saving your trip...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Trip
                    </>
                  )}
                </button>

                {savedTripId !== null && (
                  <div className="mt-4 rounded-xl border border-white/20 bg-white/10 p-3 text-sm">
                    <p className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={17} />
                      Trip saved successfully
                    </p>
                    <p className="mt-1 text-white/80">
                      Trip ID: {savedTripId}
                    </p>
                  </div>
                )}

                <p className="mt-3 text-center text-xs leading-5 text-white/65">
                  Sign in is required to save your trip to your account.
                </p>
              </div>
            </section>

            <section className="overflow-hidden rounded-3xl border border-[#e2e8d9] bg-[#fffef9] shadow-sm">
              <div className="p-5">
                <div className="flex items-center gap-2">
                  <MapPinned size={19} className="text-[#477653]" />
                  <h2 className="font-bold">Explore your route</h2>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#647568]">
                  Open your itinerary in OpenStreetMap to explore the locations.
                </p>
              </div>

              {route.length > 0 ? (
                <div className="border-t border-[#e2e8d9] p-5">
                  <div className="mb-4 space-y-3">
                    {route.map((destination, index) => (
                      <div
                        key={`${destination.id}-map-${index}`}
                        className="flex items-center gap-3"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf3e7] text-xs font-bold text-[#285c43]">
                          {index + 1}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm font-medium">
                          {destination.name}
                        </span>
                        <a
                          href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(destination.name)}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${destination.name} on OpenStreetMap`}
                          className="rounded-lg p-2 text-[#477653] hover:bg-[#edf3e7]"
                        >
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(mapSearch)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#d5e1d1] px-4 py-3 text-sm font-semibold text-[#285c43] transition hover:bg-[#edf3e7]"
                  >
                    Open route map <ExternalLink size={16} />
                  </a>
                </div>
              ) : (
                <div className="border-t border-[#e2e8d9] bg-[#f8f8f0] p-5">
                  <div className="flex items-center gap-3 text-sm text-[#718071]">
                    <Compass size={22} className="shrink-0 text-[#729273]" />
                    Your route map will be ready when you add a destination.
                  </div>
                </div>
              )}
            </section>

            <div className="rounded-2xl border border-[#dce6d4] bg-[#edf3e7] p-5">
              <div className="flex items-start gap-3">
                <Trees size={21} className="mt-0.5 shrink-0 text-[#477653]" />
                <div>
                  <p className="font-semibold text-[#344b3b]">
                    A little inspiration
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#647568]">
                    Leave room for a scenic detour, a local meal, or a quiet
                    moment along the way.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <footer className="mt-12 border-t border-[#dce4d5] py-6 text-center text-sm text-[#718071]">
          <Link href="/" className="font-semibold text-[#285c43] hover:underline">
            Roam Route
          </Link>
          <span className="mx-2">·</span>
          Thoughtfully plan your next adventure.
        </footer>
      </div>
    </main>
  );
}

export default function TripPlannerPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f7f5ec] text-[#285c43]">
          <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm">
            <LoaderCircle size={22} className="animate-spin" />
            <span className="font-medium">Preparing your journey...</span>
          </div>
        </main>
      }
    >
      <PlannerContent />
    </Suspense>
  );
}
