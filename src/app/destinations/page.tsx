
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Destination = {
  id: string;
  name: string;
  state: string;
  region: "North India" | "South India" | "West India";
  tagline: string;
  description: string;
  latitude: number;
  longitude: number;
  image: string;
  attractions: string[];
};

const fallbackImage =
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=80";

const destinations: Destination[] = [
  {
    id: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    region: "North India",
    tagline: "Home of the Taj Mahal",
    description: "See iconic Mughal architecture and heritage sites.",
    latitude: 27.1767,
    longitude: 78.0081,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Taj Mahal", "Agra Fort"],
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    region: "South India",
    tagline: "Gardens and modern culture",
    description: "Discover parks, museums, local food and modern city life.",
    latitude: 12.9716,
    longitude: 77.5946,
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Lalbagh", "Bengaluru Palace"],
  },
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    region: "South India",
    tagline: "Heritage, coast and culture",
    description: "Explore Marina Beach, Fort St. George and vibrant neighbourhoods.",
    latitude: 13.0827,
    longitude: 80.2707,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Marina Beach", "Fort St. George"],
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    region: "South India",
    tagline: "Architecture and celebrated cuisine",
    description: "Explore Charminar and Golconda Fort alongside bustling food streets.",
    latitude: 17.385,
    longitude: 78.4867,
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Charminar", "Golconda Fort"],
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    region: "North India",
    tagline: "The Pink City",
    description: "Forts, palaces and lively bazaars bring royal Rajasthan to life.",
    latitude: 26.9124,
    longitude: 75.7873,
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Hawa Mahal", "Amber Fort"],
  },
  {
    id: "kochi",
    name: "Kochi",
    state: "Kerala",
    region: "South India",
    tagline: "Historic harbor city",
    description: "Discover Fort Kochi, the waterfront and centuries of trading history.",
    latitude: 9.9312,
    longitude: 76.2673,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Fort Kochi", "Chinese Fishing Nets"],
  },
  {
    id: "mahabalipuram",
    name: "Mahabalipuram",
    state: "Tamil Nadu",
    region: "South India",
    tagline: "UNESCO-listed stone monuments",
    description: "Discover ancient Pallava architecture beside the Bay of Bengal.",
    latitude: 12.6269,
    longitude: 80.1927,
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbbed2e?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Shore Temple", "Pancha Rathas"],
  },
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    region: "South India",
    tagline: "Tea gardens and misty hills",
    description: "Walk amid tea plantations and enjoy scenic Western Ghats viewpoints.",
    latitude: 10.0889,
    longitude: 77.0595,
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Tea Gardens", "Eravikulam National Park"],
  },
  {
    id: "mysuru",
    name: "Mysuru",
    state: "Karnataka",
    region: "South India",
    tagline: "Royal palaces and heritage",
    description: "Explore Mysore Palace, colourful markets and nearby gardens.",
    latitude: 12.2958,
    longitude: 76.6394,
    image: "https://images.unsplash.com/photo-1600100397608-f010f6abf8b5?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Mysore Palace", "Chamundi Hills"],
  },
  {
    id: "panaji",
    name: "Panaji",
    state: "Goa",
    region: "West India",
    tagline: "Portuguese heritage by the coast",
    description: "Explore historic streets and discover Goa's beautiful coastline.",
    latitude: 15.4909,
    longitude: 73.8278,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Fontainhas", "Miramar Beach"],
  },
  {
    id: "puducherry",
    name: "Puducherry",
    state: "Puducherry",
    region: "South India",
    tagline: "French quarter and peaceful shore",
    description: "Stroll through White Town, visit the promenade and explore local heritage.",
    latitude: 11.9416,
    longitude: 79.8083,
    image: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1000&q=85",
    attractions: ["White Town", "Rock Beach"],
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    region: "North India",
    tagline: "Ancient riverfront city",
    description: "Discover historic ghats along the Ganges and vibrant cultural traditions.",
    latitude: 25.3176,
    longitude: 82.9739,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1000&q=85",
    attractions: ["Dashashwamedh Ghat", "Assi Ghat"],
  },
];

const regions = [
  "All Regions",
  "North India",
  "South India",
  "West India",
] as const;

export default function DestinationsPage() {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] =
    useState<(typeof regions)[number]>("All Regions");

  const filteredDestinations = useMemo(() => {
    const query = search.trim().toLowerCase();

    return destinations.filter((destination) => {
      const matchesRegion =
        selectedRegion === "All Regions" ||
        destination.region === selectedRegion;

      const searchableText = [
        destination.name,
        destination.state,
        destination.region,
        destination.tagline,
        destination.description,
        ...destination.attractions,
      ].join(" ").toLowerCase();

      return matchesRegion && searchableText.includes(query);
    });
  }, [search, selectedRegion]);

  return (
    <main className="destinations-page">
      <section className="discovery">
        <div className="page-kicker">
          <span />
          EXPLORE INDIA
        </div>

        <div className="heading-row">
          <div>
            <h1>
              Find your next <em>somewhere.</em>
            </h1>
            <p className="subtitle">
              Discover extraordinary places across India, one journey at a time.
            </p>
          </div>

          <div className="heading-decoration" aria-hidden="true">
            <svg viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="39" stroke="currentColor" />
              <circle cx="50" cy="50" r="26" stroke="currentColor" opacity=".5" />
              <path d="M50 5L58 42L95 50L58 58L50 95L42 58L5 50L42 42Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M50 20L58 50L50 80L42 50Z" fill="currentColor" />
            </svg>
            <span>More places.</span>
            <span>More stories.</span>
          </div>
        </div>

        <label className="search-box">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
            <path d="M16 16L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search destinations, states or experiences..."
            aria-label="Search destinations"
          />
          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </label>

        <div className="filter-row">
          <div className="region-filters" aria-label="Filter by region">
            {regions.map((region) => (
              <button
                type="button"
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`filter-chip ${selectedRegion === region ? "selected" : ""}`}
                aria-pressed={selectedRegion === region}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="result-count">
            <span />
            {filteredDestinations.length} of {destinations.length} destinations to explore
          </div>
        </div>

        {filteredDestinations.length > 0 ? (
          <div className="destination-grid">
            {filteredDestinations.map((destination, index) => (
              <article className="destination-card" key={destination.id}>
                <div className="card-image">
                  <img
                    src={destination.image}
                    alt={`${destination.name}, ${destination.state}`}
                    loading={index < 3 ? "eager" : "lazy"}
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (!image.src.includes("photo-1470770841072-f978cf4d019e")) {
                        image.src = fallbackImage;
                      }
                    }}
                  />
                  <div className="image-shade" />

                  <span className="region-badge">{destination.region}</span>
                  <span className="card-number">
                    {String(destinations.findIndex((d) => d.id === destination.id) + 1).padStart(2, "0")}
                  </span>

                  <div className="image-title">
                    <span className="image-state">{destination.state}</span>
                    <h2>{destination.name}</h2>
                  </div>
                </div>

                <div className="card-body">
                  <h3>{destination.tagline}</h3>
                  <p>{destination.description}</p>

                  <div className="attraction-list">
                    {destination.attractions.map((attraction) => (
                      <span key={attraction}>{attraction}</span>
                    ))}
                  </div>

                  <div className="card-footer">
                    <span className="coordinates">
                      {destination.latitude.toFixed(4)}, {destination.longitude.toFixed(4)}
                    </span>
                    <Link
                      href={`/trip-planner?add=${destination.id}`}
                      className="add-trip"
                      aria-label={`Add ${destination.name} to your trip`}
                    >
                      <span aria-hidden="true">+</span> Add to Trip
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">⌕</span>
            <h2>No destinations found</h2>
            <p>Try another city, attraction or region to discover your next stop.</p>
            <button
              type="button"
              className="reset-button"
              onClick={() => {
                setSearch("");
                setSelectedRegion("All Regions");
              }}
            >
              Show all destinations
            </button>
          </div>
        )}

        <div className="discovery-bottom">
          <span>YOUR NEXT ADVENTURE IS CLOSER THAN YOU THINK.</span>
          <span>ROAM FURTHER. DISCOVER MORE. ↗</span>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">
          Roam<span>Route</span>
        </Link>
        <p>Thoughtful travel planning for journeys worth remembering.</p>
        <span className="footer-copyright">© 2026 ROAMROUTE</span>
      </footer>

      <style jsx>{`
        :global(*) { box-sizing: border-box; }
        :global(body) {
          margin: 0;
          background: #f8f7f3;
          color: #23362d;
          font-family: Arial, Helvetica, sans-serif;
        }
        :global(a) { color: inherit; text-decoration: none; }
        :global(button), :global(input) { font: inherit; }

        .destinations-page {
          min-height: 100vh;
          background: radial-gradient(ellipse at 10% 15%, #f2f0e8 0, transparent 35%), #f8f7f3;
        }
        .discovery {
          width: min(1320px, calc(100% - 64px));
          margin: 0 auto;
          padding: 54px 0 48px;
        }
        .page-kicker {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #55715b;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.3px;
        }
        .page-kicker span { width: 27px; height: 1px; background: #69836a; }
        .heading-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin-top: 13px;
        }
        .heading-row h1 {
          margin: 0;
          color: #20362c;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(40px, 5vw, 64px);
          font-weight: 400;
          letter-spacing: -2.2px;
          line-height: 1.12;
        }
        .heading-row h1 em { color: #7b8c70; font-weight: 400; }
        .subtitle { margin: 14px 0 0; color: #73796f; font-size: 14px; line-height: 1.7; }
        .heading-decoration { position: relative; width: 130px; min-width: 130px; height: 100px; color: #a1ad94; opacity: .75; }
        .heading-decoration svg { position: absolute; right: 0; top: 0; width: 90px; height: 90px; }
        .heading-decoration span { position: absolute; left: 0; z-index: 1; color: #75856e; font-family: Georgia, serif; font-size: 12px; font-style: italic; }
        .heading-decoration span:first-of-type { top: 30px; }
        .heading-decoration span:last-of-type { top: 47px; }

        .search-box {
          min-height: 57px;
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 31px;
          padding: 0 18px;
          background: #fff;
          border: 1px solid #dedfd7;
          border-radius: 9px;
          box-shadow: 0 3px 12px rgba(35,54,45,.025);
        }
        .search-box:focus-within { border-color: #839782; box-shadow: 0 0 0 3px rgba(86,117,89,.09); }
        .search-box svg { width: 22px; height: 22px; flex-shrink: 0; color: #53695c; }
        .search-box input { width: 100%; min-width: 0; padding: 17px 0; color: #283d32; background: transparent; border: 0; outline: 0; font-size: 13px; }
        .search-box input::placeholder { color: #9a9e97; }
        .clear-search { width: 28px; height: 28px; flex-shrink: 0; color: #5f7062; background: #f0f2eb; border: 0; border-radius: 50%; cursor: pointer; font-size: 20px; }

        .filter-row { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin: 20px 0 24px; }
        .region-filters { display: flex; align-items: center; flex-wrap: wrap; gap: 9px; }
        .filter-chip { min-height: 38px; padding: 0 17px; color: #5f6c60; background: transparent; border: 1px solid #d8dbd1; border-radius: 30px; cursor: pointer; font-size: 11px; font-weight: 600; transition: all .2s ease; }
        .filter-chip:hover { border-color: #7c927d; color: #284b39; }
        .filter-chip.selected { color: white; background: #284b3c; border-color: #284b3c; }
        .result-count { display: flex; align-items: center; gap: 10px; flex-shrink: 0; color: #6f7c6e; font-size: 11px; }
        .result-count span { width: 26px; height: 1px; background: #9aa794; }

        .destination-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        .destination-card { min-width: 0; overflow: hidden; background: #fff; border: 1px solid #e7e6de; border-radius: 12px; box-shadow: 0 5px 17px rgba(31,51,39,.045); transition: box-shadow .25s ease, transform .25s ease; }
        .destination-card:hover { box-shadow: 0 14px 35px rgba(31,51,39,.11); transform: translateY(-4px); }
        .card-image { position: relative; height: 245px; overflow: hidden; background: #dfe5d8; isolation: isolate; }
        .card-image img { position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; transition: transform .5s ease; }
        .destination-card:hover .card-image img { transform: scale(1.06); }
        .image-shade { position: absolute; z-index: -1; inset: 0; background: linear-gradient(180deg, rgba(16,30,22,.15), transparent 32%, rgba(13,28,22,.78)); }
        .region-badge { position: absolute; top: 16px; left: 16px; max-width: calc(100% - 60px); padding: 7px 11px; overflow: hidden; color: #fff; background: rgba(43,71,53,.78); border: 1px solid rgba(255,255,255,.22); border-radius: 30px; font-size: 9px; font-weight: 700; text-overflow: ellipsis; white-space: nowrap; backdrop-filter: blur(8px); }
        .card-number { position: absolute; top: 17px; right: 17px; color: rgba(255,255,255,.9); font-family: Georgia, serif; font-size: 12px; }
        .image-title { position: absolute; right: 18px; bottom: 17px; left: 18px; color: #fff; }
        .image-state { display: block; margin-bottom: 5px; color: rgba(255,255,255,.84); font-size: 10px; letter-spacing: .4px; }
        .image-title h2 { margin: 0; overflow-wrap: anywhere; font-family: Georgia, "Times New Roman", serif; font-size: clamp(25px, 2.4vw, 32px); font-weight: 400; letter-spacing: -.6px; line-height: 1.15; }

        .card-body { padding: 18px 18px 16px; }
        .card-body h3 { margin: 0; color: #304638; font-family: Georgia, "Times New Roman", serif; font-size: 18px; font-weight: 400; line-height: 1.4; }
        .card-body > p { min-height: 39px; margin: 9px 0 14px; color: #777b72; font-size: 12px; line-height: 1.7; }
        .attraction-list { display: flex; flex-wrap: wrap; gap: 6px; padding-bottom: 16px; border-bottom: 1px solid #efeee8; }
        .attraction-list span { padding: 6px 8px; color: #687667; background: #f3f4ee; border-radius: 4px; font-size: 9px; }
        .card-footer { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding-top: 15px; }
        .coordinates { color: #96998f; font-size: 9px; letter-spacing: .1px; }
        .add-trip { min-height: 36px; display: inline-flex; align-items: center; justify-content: center; gap: 7px; padding: 0 12px; color: #2b4e3d; background: white; border: 1px solid #aebca8; border-radius: 30px; font-size: 10px; font-weight: 700; white-space: nowrap; transition: all .2s ease; }
        .add-trip > span { font-size: 16px; line-height: 1; }
        .add-trip:hover { color: white; background: #294c3b; border-color: #294c3b; }

        .empty-state { padding: 70px 20px; text-align: center; background: rgba(255,255,255,.7); border: 1px dashed #d9ddd1; border-radius: 12px; }
        .empty-icon { color: #83947b; font-family: Georgia, serif; font-size: 45px; }
        .empty-state h2 { margin: 15px 0 8px; color: #2d4435; font-family: Georgia, serif; font-size: 28px; font-weight: 400; }
        .empty-state p { color: #7b8077; font-size: 13px; line-height: 1.7; }
        .reset-button { margin-top: 13px; padding: 12px 18px; color: white; background: #284b3c; border: 0; border-radius: 25px; cursor: pointer; font-size: 12px; }

        .discovery-bottom { display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-top: 48px; padding-top: 21px; border-top: 1px solid #e3e3da; color: #879081; font-size: 9px; font-weight: 600; letter-spacing: 1.3px; }
        .site-footer { min-height: 110px; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 25px max(32px, calc((100% - 1320px) / 2)); background: white; border-top: 1px solid #e9e7df; }
        .footer-brand { color: #203a2e; font-family: Georgia, serif; font-size: 22px; font-weight: 700; letter-spacing: -1px; }
        .footer-brand span { color: #8a987d; }
        .site-footer p { color: #85887e; font-size: 11px; line-height: 1.6; }
        .footer-copyright { color: #899083; font-size: 9px; letter-spacing: 1px; white-space: nowrap; }

        @media (max-width: 1000px) {
          .destination-grid { gap: 17px; }
          .card-image { height: 220px; }
          .card-body { padding: 15px; }
          .card-footer { align-items: flex-start; flex-direction: column; }
          .add-trip { width: 100%; }
        }

        @media (max-width: 720px) {
          .discovery { width: calc(100% - 36px); padding-top: 38px; }
          .heading-row h1 { font-size: clamp(38px, 8vw, 54px); letter-spacing: -1.5px; }
          .heading-decoration { display: none; }
          .subtitle { max-width: 480px; font-size: 12px; }
          .search-box { min-height: 52px; margin-top: 24px; }
          .filter-row { align-items: flex-start; flex-direction: column; }
          .region-filters { width: 100%; gap: 7px; }
          .filter-chip { min-height: 35px; padding: 0 12px; font-size: 10px; }
          .destination-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; }
          .card-image { height: 190px; }
          .image-title { right: 12px; bottom: 13px; left: 12px; }
          .image-title h2 { font-size: 25px; }
          .region-badge { top: 11px; left: 11px; padding: 6px 8px; font-size: 8px; }
          .card-number { top: 13px; right: 11px; }
          .card-body { padding: 13px; }
          .card-body h3 { font-size: 16px; }
          .card-body > p { min-height: 58px; font-size: 11px; }
          .coordinates { line-height: 1.5; }
          .discovery-bottom { align-items: flex-start; flex-direction: column; line-height: 1.7; }
          .site-footer { align-items: flex-start; flex-direction: column; gap: 10px; padding: 25px 20px; }
          .site-footer p { margin: 0; }
        }

        @media (max-width: 430px) {
          .discovery { width: calc(100% - 28px); }
          .heading-row h1 { font-size: 38px; }
          .destination-grid { grid-template-columns: 1fr; gap: 19px; }
          .card-image { height: 240px; }
          .card-body { padding: 17px; }
          .card-body > p { min-height: auto; }
          .card-footer { align-items: center; flex-direction: row; }
          .add-trip { width: auto; }
        }

        @media (prefers-reduced-motion: reduce) {
          .destination-card, .card-image img, .add-trip { transition: none; }
        }
      `}</style>
    </main>
  );
}
