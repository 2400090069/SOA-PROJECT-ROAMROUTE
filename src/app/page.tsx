
"use client";

import Link from "next/link";

function BrandLogo() {
  return (
    <Link href="/" className="brand" aria-label="RoamRoute home">
      <span className="brand-mark">
        <svg
          viewBox="0 0 48 48"
          width="34"
          height="34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="24"
            cy="24"
            r="12"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.5"
          />
          <path
            d="M24 7L27.5 21L41 24L27.5 27.5L24 41L20.5 27.5L7 24L20.5 21L24 7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M24 15L27 24L24 33L21 24L24 15Z"
            fill="currentColor"
          />
          <circle cx="24" cy="24" r="2" fill="currentColor" />
        </svg>
      </span>
      <span className="brand-name">
        Roam<span>Route</span>
      </span>
    </Link>
  );
}

const destinations = [
  {
    number: "01",
    name: "Kerala",
    region: "South India",
    description: "Backwaters, misty hills and slow mornings.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85",
    tag: "Nature & wellness",
  },
  {
    number: "02",
    name: "Jaipur",
    region: "Rajasthan",
    description: "Royal architecture, colourful markets and culture.",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=85",
    tag: "Culture & heritage",
  },
  {
    number: "03",
    name: "Goa",
    region: "West India",
    description: "Golden beaches, coastal roads and sunsets.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85",
    tag: "Coast & escape",
  },
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="travel-nav">
        <div className="nav-inner">
          <BrandLogo />

          
<nav className="nav-links" aria-label="Main navigation">
  <Link href="/" className="nav-link active">
    Home
  </Link>
  <Link href="/destinations" className="nav-link">
    Destinations
  </Link>
  <Link href="/trip-planner" className="nav-link">
    Trip Planner
  </Link>
  <Link href="/login" className="nav-link login-link">
    Login
  </Link>
</nav>


          <Link href="/trip-planner" className="plan-button">
            <span>Plan your trip</span>
            <span className="plan-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            TRAVEL BEYOND THE ORDINARY
          </div>

          <h1>
            Take the
            <br />
            <span>scenic route.</span>
          </h1>

          <p className="hero-description">
            Discover remarkable places, connect destinations, and create a
            journey that feels entirely your own.
          </p>

          <div className="hero-actions">
            <Link href="/destinations" className="primary-button">
              Explore destinations <span aria-hidden="true">↗</span>
            </Link>

            <Link href="/trip-planner" className="secondary-button">
              Build your journey <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-symbol" aria-hidden="true">
              ✳
            </div>
            <div>
              <strong>Your journey, thoughtfully planned.</strong>
              <span>More discovery. Less planning stress.</span>
            </div>
          </div>
        </div>

        <div className="hero-caption">
          <span className="caption-dot" />
          FIND YOUR OWN WAY
        </div>

        <div className="hero-counter">
          <span>01</span>
          <span className="counter-line" />
          <span>03</span>
        </div>
      </section>

      <section className="intro-section">
        <div className="section-heading">
          <div>
            <div className="section-eyebrow">THE WORLD IS WAITING</div>
            <h2>
              Not just places.
              <br />
              <span>Experiences.</span>
            </h2>
          </div>

          <div className="section-intro">
            Every great journey begins with a little curiosity. Explore
            distinctive destinations and bring them together into one
            unforgettable trip.
            <Link href="/destinations" className="text-link">
              Discover all destinations <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <Link
              href="/destinations"
              className="destination-card"
              key={destination.number}
            >
              <div className="destination-image-wrap">
                <img
                  src={destination.image}
                  alt={`${destination.name} travel destination`}
                  className="destination-image"
                />
                <span className="destination-number">
                  {destination.number}
                </span>
                <span className="destination-tag">{destination.tag}</span>
                <span className="destination-open" aria-hidden="true">
                  ↗
                </span>
              </div>

              <div className="destination-info">
                <div>
                  <span className="destination-region">
                    {destination.region}
                  </span>
                  <h3>{destination.name}</h3>
                </div>
                <p>{destination.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="journey-banner">
        <div className="banner-decoration" aria-hidden="true">
          ✳
        </div>
        <div className="banner-content">
          <div className="section-eyebrow">YOUR NEXT CHAPTER STARTS HERE</div>
          <h2>
            The best stories
            <br />
            <span>begin somewhere.</span>
          </h2>
          <p>
            Choose your destinations. Arrange your stops. Let the adventure
            take shape.
          </p>
          <Link href="/trip-planner" className="primary-button">
            Create your itinerary <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <BrandLogo />
            <p className="footer-description">
              Thoughtful travel planning for journeys worth remembering.
            </p>
          </div>

          <div className="footer-links">
            <span className="footer-label">EXPLORE</span>
            <Link href="/destinations">Destinations</Link>
            <Link href="/trip-planner">Trip Planner</Link>
            <Link href="/login">Sign in</Link>
          </div>

          <div className="footer-note">
            <span className="footer-label">THE ROAMROUTE PHILOSOPHY</span>
            <p>
              Take your time.
              <br />
              Find your way.
              <br />
              Make it memorable.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 RoamRoute</span>
          <span>MADE FOR THE JOURNEY</span>
        </div>
      </footer>

      <style jsx>{`
        :global(*) {
          box-sizing: border-box;
        }

        :global(html) {
          scroll-behavior: smooth;
        }

        :global(body) {
          margin: 0;
          background: #f7f6f2;
          color: #20251f;
          font-family: Arial, Helvetica, sans-serif;
        }

        :global(a) {
          color: inherit;
          text-decoration: none;
        }

        .page-shell {
          width: 100%;
          overflow: hidden;
          background: #f7f6f2;
        }

        /* Navigation */

        .travel-nav {
          position: relative;
          z-index: 10;
          width: 100%;
          background: #fbfaf7;
          border-bottom: 1px solid #e8e6df;
        }

        .nav-inner {
          width: min(1320px, calc(100% - 100px));
          min-height: 94px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 44px;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 13px;
          flex-shrink: 0;
        }

        .brand-mark {
          display: flex;
          width: 46px;
          height: 46px;
          align-items: center;
          justify-content: center;
          color: #344b3b;
          border: 1px solid #d7d9cf;
          border-radius: 50%;
          background: #f2f1e9;
        }

        .brand-name {
          color: #26362b;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 25px;
          letter-spacing: -1px;
          white-space: nowrap;
        }

        .brand-name span {
          color: #89927f;
          font-weight: 400;
        }

        .nav-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(25px, 3.2vw, 52px);
          margin-left: auto;
          margin-right: auto;
        }

        .nav-link {
          position: relative;
          padding: 12px 0;
          color: #696c63;
          font-size: 13px;
          font-weight: 500;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #283c2e;
        }

        .nav-link.active::after {
          position: absolute;
          right: 0;
          bottom: 2px;
          left: 0;
          height: 2px;
          background: #687e62;
          content: "";
        }

        .plan-button {
          min-height: 48px;
          padding: 0 18px 0 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          flex-shrink: 0;
          color: #fff;
          background: #2c4031;
          border: 1px solid #2c4031;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1px;
          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .plan-button:hover {
          background: #405a43;
          transform: translateY(-2px);
        }

        .plan-arrow {
          font-size: 17px;
        }

        /* Hero */

        .hero {
          position: relative;
          min-height: 640px;
          display: flex;
          align-items: center;
          isolation: isolate;
          color: white;
          background: #28372e;
        }

        .hero-image {
          position: absolute;
          z-index: -2;
          inset: 0;
          background-image: url("https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=90");
          background-size: cover;
          background-position: center 52%;
          transform: scale(1.01);
        }

        .hero-overlay {
          position: absolute;
          z-index: -1;
          inset: 0;
          background:
            linear-gradient(
              90deg,
              rgba(16, 27, 21, 0.83) 0%,
              rgba(16, 27, 21, 0.65) 39%,
              rgba(16, 27, 21, 0.13) 78%,
              rgba(16, 27, 21, 0.05) 100%
            ),
            linear-gradient(
              0deg,
              rgba(16, 27, 21, 0.35),
              transparent 35%
            );
        }

        .hero-content {
          width: min(1320px, calc(100% - 100px));
          margin: 0 auto;
          padding: 88px 0 105px;
        }

        .eyebrow,
        .section-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 2.6px;
        }

        .eyebrow {
          color: #e0e5d8;
        }

        .eyebrow-line {
          width: 34px;
          height: 1px;
          background: #c9d4bf;
        }

        .hero h1 {
          margin: 31px 0 22px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(58px, 7.2vw, 102px);
          font-weight: 400;
          letter-spacing: -4px;
          line-height: 0.99;
        }

        .hero h1 span,
        .section-heading h2 span,
        .banner-content h2 span {
          color: #d4d9bd;
          font-style: italic;
          font-weight: 400;
        }

        .hero-description {
          max-width: 450px;
          margin: 0;
          color: #e0e3dc;
          font-size: 15px;
          line-height: 1.9;
        }

        .hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 34px;
        }

        .primary-button {
          min-height: 52px;
          padding: 0 21px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 27px;
          color: #27382b;
          background: #f4f2e9;
          border: 1px solid #f4f2e9;
          font-size: 12px;
          font-weight: 600;
          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .primary-button:hover {
          background: white;
          transform: translateY(-2px);
        }

        .primary-button span,
        .secondary-button span {
          font-size: 17px;
        }

        .secondary-button {
          min-height: 52px;
          padding: 0 18px;
          display: inline-flex;
          align-items: center;
          gap: 24px;
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.42);
          font-size: 12px;
          transition: background 0.2s ease;
        }

        .secondary-button:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        .hero-trust {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 56px;
        }

        .trust-symbol {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          color: #e2e7d4;
          border: 1px solid rgba(255, 255, 255, 0.35);
          border-radius: 50%;
          font-size: 21px;
        }

        .hero-trust strong,
        .hero-trust span {
          display: block;
        }

        .hero-trust strong {
          font-size: 11px;
          font-weight: 600;
        }

        .hero-trust span {
          margin-top: 5px;
          color: #d1d7ce;
          font-size: 10px;
        }

        .hero-caption {
          position: absolute;
          right: 50px;
          bottom: 32px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .caption-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #d4d9bd;
        }

        .hero-counter {
          position: absolute;
          right: 50px;
          top: 50%;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #e2e6dc;
          font-size: 10px;
          transform: rotate(90deg) translateX(50%);
          transform-origin: right top;
        }

        .counter-line {
          width: 45px;
          height: 1px;
          background: rgba(255, 255, 255, 0.7);
        }

        /* Destination section */

        .intro-section {
          width: min(1320px, calc(100% - 100px));
          margin: 0 auto;
          padding: 110px 0 120px;
        }

        .section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 50px;
          margin-bottom: 47px;
        }

        .section-eyebrow {
          color: #78836e;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .section-heading h2,
        .banner-content h2 {
          margin: 21px 0 0;
          color: #27372b;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(43px, 5vw, 65px);
          font-weight: 400;
          letter-spacing: -2px;
          line-height: 1.06;
        }

        .section-heading h2 span {
          color: #7b8a71;
        }

        .section-intro {
          max-width: 390px;
          color: #73756d;
          font-size: 13px;
          line-height: 1.9;
        }

        .text-link {
          width: fit-content;
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 19px;
          padding-bottom: 7px;
          color: #314735;
          border-bottom: 1px solid #9ba590;
          font-size: 11px;
          font-weight: 600;
        }

        .destination-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }

        .destination-card {
          min-width: 0;
          display: block;
        }

        .destination-image-wrap {
          position: relative;
          height: 345px;
          overflow: hidden;
          background: #e4e5dc;
        }

        .destination-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .destination-card:hover .destination-image {
          transform: scale(1.055);
        }

        .destination-image-wrap::after {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.27),
            transparent 38%,
            transparent 60%,
            rgba(0, 0, 0, 0.28)
          );
          content: "";
          pointer-events: none;
        }

        .destination-number,
        .destination-tag,
        .destination-open {
          position: absolute;
          z-index: 1;
          color: white;
        }

        .destination-number {
          top: 19px;
          left: 20px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
        }

        .destination-tag {
          bottom: 20px;
          left: 20px;
          font-size: 9px;
          letter-spacing: 1.3px;
          text-transform: uppercase;
        }

        .destination-open {
          right: 17px;
          bottom: 16px;
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, 0.7);
          border-radius: 50%;
          font-size: 17px;
        }

        .destination-info {
          padding: 21px 0 0;
        }

        .destination-region {
          color: #818579;
          font-size: 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .destination-info h3 {
          margin: 7px 0 0;
          color: #2d3b2f;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 30px;
          font-weight: 400;
        }

        .destination-info p {
          margin: 10px 0 0;
          color: #777970;
          font-size: 12px;
          line-height: 1.7;
        }

        /* Journey banner */

        .journey-banner {
          position: relative;
          min-height: 400px;
          display: flex;
          align-items: center;
          overflow: hidden;
          color: white;
          background: #2d4032;
        }

        .banner-decoration {
          position: absolute;
          right: 10%;
          top: 50%;
          color: rgba(231, 233, 215, 0.09);
          font-size: 330px;
          line-height: 1;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .banner-content {
          position: relative;
          width: min(1320px, calc(100% - 100px));
          margin: 0 auto;
          padding: 76px 0;
        }

        .banner-content .section-eyebrow {
          color: #c2cbb8;
        }

        .banner-content h2 {
          margin-top: 22px;
          color: #fff;
        }

        .banner-content h2 span {
          color: #cbd4ba;
        }

        .banner-content p {
          max-width: 430px;
          margin: 19px 0 27px;
          color: #d4dacf;
          font-size: 13px;
          line-height: 1.8;
        }

        /* Footer */

        .site-footer {
          padding: 60px max(50px, calc((100% - 1320px) / 2)) 0;
          background: #f7f6f2;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1.5fr 0.7fr 1fr;
          gap: 60px;
          padding-bottom: 48px;
        }

        .footer-description {
          max-width: 280px;
          margin-top: 19px;
          color: #7a7c73;
          font-size: 12px;
          line-height: 1.8;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 13px;
        }

        .footer-label {
          margin-bottom: 7px;
          color: #85897c;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 1.8px;
        }

        .footer-links a {
          color: #51594e;
          font-size: 12px;
          transition: color 0.2s ease;
        }

        .footer-links a:hover {
          color: #9b7750;
        }

        .footer-note p {
          margin: 10px 0 0;
          color: #364537;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 21px;
          line-height: 1.6;
        }

        .footer-bottom {
          min-height: 58px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-top: 1px solid #e3e2da;
          color: #85877e;
          font-size: 9px;
          letter-spacing: 1.2px;
        }

        /* Tablet */

        @media (max-width: 900px) {
          .nav-inner {
            width: calc(100% - 48px);
            min-height: 82px;
            gap: 22px;
          }

          .brand {
            gap: 9px;
          }

          .brand-mark {
            width: 40px;
            height: 40px;
          }

          .brand-name {
            font-size: 22px;
          }

          .nav-links {
            gap: 20px;
          }

          .nav-link {
            font-size: 12px;
          }

          .plan-button {
            min-height: 44px;
            padding: 0 13px;
            gap: 12px;
            font-size: 11px;
          }

          .hero-content,
          .intro-section,
          .banner-content {
            width: calc(100% - 64px);
          }

          .hero {
            min-height: 600px;
          }

          .hero-caption {
            right: 32px;
          }

          .hero-counter {
            right: 30px;
          }

          .section-heading {
            gap: 30px;
          }

          .destination-grid {
            gap: 16px;
          }

          .destination-image-wrap {
            height: 280px;
          }

          .site-footer {
            padding-right: 32px;
            padding-left: 32px;
          }

          .footer-top {
            gap: 35px;
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .nav-inner {
            width: calc(100% - 36px);
            min-height: 76px;
            flex-wrap: wrap;
            gap: 0;
            padding: 12px 0;
          }

          .brand {
            gap: 8px;
          }

          .brand-mark {
            width: 36px;
            height: 36px;
          }

          .brand-mark svg {
            width: 28px;
            height: 28px;
          }

          .brand-name {
            font-size: 21px;
          }

          .plan-button {
            min-height: 39px;
            padding: 0 10px;
            gap: 8px;
            font-size: 10px;
          }

          .nav-links {
            order: 3;
            width: 100%;
            justify-content: space-between;
            gap: 10px;
            margin: 11px 0 0;
            padding-top: 8px;
            border-top: 1px solid #eceae3;
          }

          .nav-link {
            padding: 8px 0 10px;
            font-size: 11px;
          }

          .hero {
            min-height: 630px;
            align-items: center;
          }

          .hero-image {
            background-position: 58% center;
          }

          .hero-overlay {
            background: linear-gradient(
              90deg,
              rgba(16, 27, 21, 0.82),
              rgba(16, 27, 21, 0.48)
            );
          }

          .hero-content,
          .intro-section,
          .banner-content {
            width: calc(100% - 40px);
          }

          .hero-content {
            padding: 76px 0 85px;
          }

          .eyebrow {
            font-size: 8px;
            letter-spacing: 1.7px;
          }

          .hero h1 {
            margin-top: 27px;
            font-size: clamp(55px, 13vw, 76px);
            letter-spacing: -2.8px;
          }

          .hero-description {
            max-width: 350px;
            font-size: 13px;
          }

          .hero-actions {
            align-items: stretch;
            flex-direction: column;
            max-width: 270px;
            gap: 11px;
          }

          .primary-button,
          .secondary-button {
            min-height: 49px;
            justify-content: space-between;
          }

          .hero-trust {
            margin-top: 36px;
          }

          .hero-caption {
            right: 20px;
            bottom: 20px;
            font-size: 8px;
          }

          .hero-counter {
            display: none;
          }

          .intro-section {
            padding: 74px 0 80px;
          }

          .section-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 23px;
            margin-bottom: 30px;
          }

          .section-heading h2,
          .banner-content h2 {
            font-size: clamp(42px, 10vw, 55px);
            letter-spacing: -1.6px;
          }

          .section-intro {
            max-width: 100%;
            font-size: 12px;
          }

          .destination-grid {
            grid-template-columns: 1fr;
            gap: 34px;
          }

          .destination-image-wrap {
            height: 330px;
          }

          .destination-info h3 {
            font-size: 28px;
          }

          .journey-banner {
            min-height: 390px;
          }

          .banner-content {
            padding: 70px 0;
          }

          .banner-decoration {
            right: -30px;
            font-size: 220px;
          }

          .banner-content p {
            font-size: 12px;
          }

          .site-footer {
            padding: 45px 20px 0;
          }

          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 34px 24px;
            padding-bottom: 35px;
          }

          .footer-top > div:first-child {
            grid-column: 1 / -1;
          }

          .footer-note p {
            font-size: 18px;
          }

          .footer-bottom {
            min-height: 58px;
            font-size: 8px;
            letter-spacing: 0.7px;
          }
        }

        @media (max-width: 370px) {
          .brand-name {
            font-size: 18px;
          }

          .plan-button {
            padding: 0 8px;
            gap: 5px;
          }

          .nav-inner {
            width: calc(100% - 24px);
          }

          .hero-content,
          .intro-section,
          .banner-content {
            width: calc(100% - 32px);
          }

          .destination-image-wrap {
            height: 270px;
          }
        }
      `}</style>
    </main>
  );
}
