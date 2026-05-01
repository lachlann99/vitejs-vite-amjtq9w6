import { useState, useEffect, useRef } from "react";

const CATEGORIES = [
  { id: "all", label: "All", icon: "✦" },
  { id: "beach", label: "Beach & Water", icon: "🌊" },
  { id: "nightlife", label: "Nightlife", icon: "🍸" },
  { id: "culture", label: "Culture & History", icon: "🏛" },
  { id: "adventure", label: "Adventure", icon: "⚡" },
  { id: "food", label: "Food & Drink", icon: "🍷" },
  { id: "stag", label: "Stag & Hen", icon: "🎉" },
  { id: "family", label: "Family", icon: "👨‍👩‍👧" },
  { id: "events", label: "Events", icon: "📅" },
];

const ACTIVITIES = [
  {
    id: 1,
    title: "Tabarca Island Boat Trip",
    category: "beach",
    location: "Santa Pola",
    price: "€15",
    rating: 4.8,
    reviews: 342,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop",
    description: "Crystal-clear waters, snorkelling, and a charming island village. The boat ride takes 25 minutes from Santa Pola harbour.",
    bookingUrl: "#",
    featured: true,
    tags: ["Half Day", "Snorkelling", "Island"],
  },
  {
    id: 2,
    title: "Guadalest Valley & Waterfalls",
    category: "adventure",
    location: "Guadalest",
    price: "€35",
    rating: 4.9,
    reviews: 218,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop",
    description: "Hike through the stunning Algar Waterfalls then explore the clifftop castle village of Guadalest. Jaw-dropping views guaranteed.",
    bookingUrl: "#",
    featured: false,
    tags: ["Full Day", "Hiking", "Waterfalls"],
  },
  {
    id: 3,
    title: "Benidorm Party Boat",
    category: "stag",
    location: "Benidorm",
    price: "€45",
    rating: 4.6,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1514649923863-ceaf75b7ec40?w=600&h=400&fit=crop",
    description: "Open bar, DJ, swimming stops, and absolute chaos. The ultimate stag or hen do kickoff on the Med.",
    bookingUrl: "#",
    featured: true,
    tags: ["3 Hours", "Open Bar", "Party"],
  },
  {
    id: 4,
    title: "Alicante Old Town Food Tour",
    category: "food",
    location: "Alicante City",
    price: "€55",
    rating: 4.9,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=600&h=400&fit=crop",
    description: "Tapas, wine, and local secrets. Visit 6 hidden gems in the Barrio with a local guide who knows every chef by name.",
    bookingUrl: "#",
    featured: false,
    tags: ["3 Hours", "Tapas", "Wine"],
  },
  {
    id: 5,
    title: "Santa Bárbara Castle at Sunset",
    category: "culture",
    location: "Alicante City",
    price: "Free",
    rating: 4.7,
    reviews: 1204,
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&h=400&fit=crop",
    description: "Towering above the city, this medieval fortress offers panoramic views of the coastline. Time it for sunset — you won't regret it.",
    bookingUrl: "#",
    featured: false,
    tags: ["2 Hours", "Free Entry", "Views"],
  },
  {
    id: 6,
    title: "Jet Ski Safari",
    category: "beach",
    location: "Benidorm",
    price: "€70",
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=600&h=400&fit=crop",
    description: "Blast along the coast on a guided jet ski tour. Visit hidden coves and get your adrenaline fix with Mediterranean views.",
    bookingUrl: "#",
    featured: false,
    tags: ["1 Hour", "Adrenaline", "Sea"],
  },
  {
    id: 7,
    title: "Paintball Battle Royale",
    category: "stag",
    location: "Jijona",
    price: "€30",
    rating: 4.4,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1565799466528-29da498bb63c?w=600&h=400&fit=crop",
    description: "500 paintballs, full gear, and a massive outdoor arena in the mountains. Perfect for stag/hen groups who want a laugh.",
    bookingUrl: "#",
    featured: false,
    tags: ["2 Hours", "Groups", "Outdoor"],
  },
  {
    id: 8,
    title: "Benidorm Nightlife Pub Crawl",
    category: "nightlife",
    location: "Benidorm",
    price: "€25",
    rating: 4.3,
    reviews: 432,
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop",
    description: "Hit 5 bars and 2 clubs with free shots at every stop. Meet other groups and make a night of it. Legendary.",
    bookingUrl: "#",
    featured: true,
    tags: ["5 Hours", "Free Shots", "Clubs"],
  },
  {
    id: 9,
    title: "Terra Mítica Theme Park",
    category: "family",
    location: "Benidorm",
    price: "€32",
    rating: 4.2,
    reviews: 876,
    image: "https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=600&h=400&fit=crop",
    description: "Rollercoasters, water rides, and live shows across 5 themed zones. A brilliant day out for families and thrill-seekers alike.",
    bookingUrl: "#",
    featured: false,
    tags: ["Full Day", "Rides", "Shows"],
  },
  {
    id: 10,
    title: "Wine Tasting in Villena",
    category: "food",
    location: "Villena",
    price: "€40",
    rating: 4.8,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&h=400&fit=crop",
    description: "Tour a family-run vineyard, taste 5 local wines, and enjoy a cheese board overlooking the vines. Intimate and unforgettable.",
    bookingUrl: "#",
    featured: false,
    tags: ["Half Day", "Wine", "Vineyard"],
  },
  {
    id: 11,
    title: "Hogueras de San Juan Festival",
    category: "events",
    location: "Alicante City",
    price: "Free",
    rating: 5.0,
    reviews: 543,
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop",
    description: "Alicante's biggest fiesta — giant sculptures, fireworks every night, bonfires on the beach. Late June. Absolute madness.",
    bookingUrl: "#",
    featured: true,
    tags: ["June 20-24", "Fireworks", "Festival"],
  },
  {
    id: 12,
    title: "Scuba Diving Experience",
    category: "adventure",
    location: "Jávea",
    price: "€60",
    rating: 4.7,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop",
    description: "No experience needed. Dive into the marine reserve with an instructor and spot octopus, grouper, and barracuda.",
    bookingUrl: "#",
    featured: false,
    tags: ["3 Hours", "Beginners", "Marine Life"],
  },
];

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const partial = rating - full;
  return (
    <span style={{ display: "inline-flex", gap: "1px", alignItems: "center" }}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          style={{
            color: i < full ? "#F59E0B" : i === full && partial > 0 ? "#F59E0B" : "#D1D5DB",
            fontSize: "12px",
            opacity: i === full && partial > 0 ? 0.5 : 1,
          }}
        >
          ★
        </span>
      ))}
    </span>
  );
};

const ActivityCard = ({ activity, index, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      onClick={() => onClick(activity)}
      style={{
        cursor: "pointer",
        borderRadius: "16px",
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.06)",
        transition: "transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s ease",
        animation: `fadeSlideUp 0.5s ${index * 0.06}s both ease-out`,
        position: "relative",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.06)";
      }}
    >
      {activity.featured && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            zIndex: 2,
            background: "linear-gradient(135deg, #F59E0B, #F97316)",
            color: "#fff",
            fontSize: "11px",
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: "20px",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            boxShadow: "0 2px 8px rgba(245,158,11,0.4)",
          }}
        >
          ★ Featured
        </div>
      )}
      <div style={{ position: "relative", overflow: "hidden", height: "200px", background: "#f0ebe3" }}>
        <img
          src={activity.image}
          alt={activity.title}
          onLoad={() => setLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.6s ease, opacity 0.4s ease",
            opacity: loaded ? 1 : 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "60px",
            background: "linear-gradient(transparent, rgba(0,0,0,0.3))",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            right: "12px",
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(8px)",
            padding: "4px 10px",
            borderRadius: "20px",
            fontSize: "14px",
            fontWeight: 700,
            color: activity.price === "Free" ? "#059669" : "#1a1a1a",
          }}
        >
          {activity.price}
        </div>
      </div>
      <div style={{ padding: "16px 18px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
          <span style={{ fontSize: "12px", color: "#E86833" }}>📍</span>
          <span
            style={{
              fontSize: "12px",
              color: "#9a8b7a",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              letterSpacing: "0.3px",
            }}
          >
            {activity.location}
          </span>
        </div>
        <h3
          style={{
            margin: "0 0 8px",
            fontSize: "17px",
            fontWeight: 700,
            color: "#1a1a1a",
            fontFamily: "'Playfair Display', serif",
            lineHeight: 1.3,
          }}
        >
          {activity.title}
        </h3>
        <p
          style={{
            margin: "0 0 12px",
            fontSize: "13.5px",
            color: "#6b6b6b",
            lineHeight: 1.55,
            fontFamily: "'DM Sans', sans-serif",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {activity.description}
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <StarRating rating={activity.rating} />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }}>{activity.rating}</span>
            <span style={{ fontSize: "12px", color: "#9a8b7a" }}>({activity.reviews})</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "6px", marginTop: "12px", flexWrap: "wrap" }}>
          {activity.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "11px",
                padding: "3px 9px",
                borderRadius: "20px",
                background: "#f5f0eb",
                color: "#7a6b5a",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Modal = ({ activity, onClose }) => {
  if (!activity) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: "20px",
          maxWidth: "560px",
          width: "100%",
          maxHeight: "90vh",
          overflow: "auto",
          animation: "scaleIn 0.3s cubic-bezier(.22,1,.36,1)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ position: "relative" }}>
          <img
            src={activity.image}
            alt={activity.title}
            style={{ width: "100%", height: "280px", objectFit: "cover", borderRadius: "20px 20px 0 0" }}
          />
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "14px",
              right: "14px",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "none",
              background: "rgba(255,255,255,0.9)",
              fontSize: "18px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            ✕
          </button>
          {activity.featured && (
            <div
              style={{
                position: "absolute",
                top: "14px",
                left: "14px",
                background: "linear-gradient(135deg, #F59E0B, #F97316)",
                color: "#fff",
                fontSize: "11px",
                fontWeight: 700,
                padding: "5px 12px",
                borderRadius: "20px",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              ★ Featured Partner
            </div>
          )}
        </div>
        <div style={{ padding: "24px 28px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
            <span style={{ fontSize: "13px" }}>📍</span>
            <span style={{ fontSize: "13px", color: "#E86833", fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>
              {activity.location}
            </span>
          </div>
          <h2
            style={{
              margin: "0 0 12px",
              fontSize: "26px",
              fontWeight: 700,
              color: "#1a1a1a",
              fontFamily: "'Playfair Display', serif",
              lineHeight: 1.2,
            }}
          >
            {activity.title}
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <StarRating rating={activity.rating} />
            <span style={{ fontSize: "14px", fontWeight: 600 }}>{activity.rating}</span>
            <span style={{ fontSize: "13px", color: "#999" }}>({activity.reviews} reviews)</span>
            <span
              style={{
                marginLeft: "auto",
                fontSize: "22px",
                fontWeight: 700,
                color: activity.price === "Free" ? "#059669" : "#E86833",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {activity.price}
              {activity.price !== "Free" && (
                <span style={{ fontSize: "13px", fontWeight: 400, color: "#999" }}> / person</span>
              )}
            </span>
          </div>
          <p
            style={{
              margin: "0 0 20px",
              fontSize: "15px",
              color: "#4a4a4a",
              lineHeight: 1.7,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {activity.description}
          </p>
          <div style={{ display: "flex", gap: "8px", marginBottom: "24px", flexWrap: "wrap" }}>
            {activity.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: "12px",
                  padding: "5px 12px",
                  borderRadius: "20px",
                  background: "#f5f0eb",
                  color: "#7a6b5a",
                  fontWeight: 500,
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={activity.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              width: "100%",
              padding: "16px",
              background: "linear-gradient(135deg, #E86833, #d4552a)",
              color: "#fff",
              border: "none",
              borderRadius: "14px",
              fontSize: "16px",
              fontWeight: 700,
              fontFamily: "'DM Sans', sans-serif",
              textAlign: "center",
              textDecoration: "none",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(232,104,51,0.35)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              boxSizing: "border-box",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(232,104,51,0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(232,104,51,0.35)";
            }}
          >
            Book Now →
          </a>
          <p
            style={{
              textAlign: "center",
              fontSize: "11px",
              color: "#bbb",
              marginTop: "10px",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            You'll be redirected to our booking partner
          </p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = ACTIVITIES.filter((a) => {
    const matchCategory = activeCategory === "all" || a.category === activeCategory;
    const matchSearch =
      searchQuery === "" ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        background: "#faf7f2",
        minHeight: "100vh",
        color: "#1a1a1a",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
        
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { height: 0; width: 0; }
      `}</style>

      {/* HERO */}
      <header
        style={{
          position: "relative",
          padding: "60px 24px 48px",
          background: "linear-gradient(160deg, #1a1a1a 0%, #2d2118 50%, #3d2c1e 100%)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.06,
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #E86833 0%, transparent 50%), radial-gradient(circle at 80% 20%, #F59E0B 0%, transparent 40%)",
          }}
        />
        <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(232,104,51,0.15)",
              border: "1px solid rgba(232,104,51,0.25)",
              borderRadius: "30px",
              padding: "6px 16px",
              marginBottom: "20px",
              animation: "fadeSlideUp 0.5s 0.1s both ease-out",
            }}
          >
            <span style={{ fontSize: "14px" }}>☀️</span>
            <span
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#E86833",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
              }}
            >
              Alicante Province
            </span>
          </div>
          <h1
            style={{
              margin: "0 0 12px",
              fontSize: "clamp(32px, 6vw, 52px)",
              fontWeight: 800,
              fontFamily: "'Playfair Display', serif",
              color: "#fff",
              lineHeight: 1.1,
              animation: "fadeSlideUp 0.5s 0.2s both ease-out",
            }}
          >
            Your unforgettable
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #E86833, #F59E0B)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Costa Blanca
            </span>{" "}
            adventure
          </h1>
          <p
            style={{
              margin: "0 0 28px",
              fontSize: "17px",
              color: "rgba(255,255,255,0.6)",
              maxWidth: "480px",
              lineHeight: 1.6,
              animation: "fadeSlideUp 0.5s 0.3s both ease-out",
            }}
          >
            Curated experiences for holidays, stag & hen dos, and everything in between. Discover, book, and make memories.
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "14px",
              padding: "4px",
              maxWidth: "460px",
              animation: "fadeSlideUp 0.5s 0.4s both ease-out",
              backdropFilter: "blur(10px)",
            }}
          >
            <span style={{ padding: "0 12px", fontSize: "18px", opacity: 0.5 }}>🔍</span>
            <input
              type="text"
              placeholder="Search activities, locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                padding: "14px 8px",
                fontSize: "15px",
                color: "#fff",
                fontFamily: "'DM Sans', sans-serif",
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "none",
                  color: "#fff",
                  padding: "8px 16px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  marginRight: "4px",
                  fontSize: "13px",
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </header>

      {/* CATEGORY FILTERS */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: scrolled ? "rgba(250,247,242,0.95)" : "rgba(250,247,242,1)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "940px",
            margin: "0 auto",
            padding: "14px 24px",
            overflowX: "auto",
            display: "flex",
            gap: "8px",
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                borderRadius: "25px",
                border: activeCategory === cat.id ? "1.5px solid #E86833" : "1.5px solid #e0dbd5",
                background: activeCategory === cat.id ? "#E86833" : "transparent",
                color: activeCategory === cat.id ? "#fff" : "#5a5a5a",
                fontSize: "13px",
                fontWeight: 600,
                fontFamily: "'DM Sans', sans-serif",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: "15px" }}>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ACTIVITY GRID */}
      <main style={{ maxWidth: "940px", margin: "0 auto", padding: "28px 24px 60px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <p style={{ margin: 0, fontSize: "14px", color: "#9a8b7a", fontWeight: 500 }}>
            {filtered.length} experience{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#9a8b7a",
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🏖</div>
            <p style={{ fontSize: "18px", fontWeight: 600, fontFamily: "'Playfair Display', serif", color: "#1a1a1a" }}>
              No experiences found
            </p>
            <p style={{ fontSize: "14px", marginTop: "8px" }}>Try a different category or search term</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "22px",
            }}
          >
            {filtered.map((activity, i) => (
              <ActivityCard key={activity.id} activity={activity} index={i} onClick={setSelectedActivity} />
            ))}
          </div>
        )}
      </main>

      {/* CTA BANNER */}
      <section
        style={{
          maxWidth: "940px",
          margin: "0 auto 60px",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #1a1a1a, #2d2118)",
            borderRadius: "20px",
            padding: "40px 36px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <h3
              style={{
                margin: "0 0 8px",
                fontSize: "22px",
                fontWeight: 700,
                color: "#fff",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Own a business in Alicante Province?
            </h3>
            <p style={{ margin: 0, fontSize: "14px", color: "rgba(255,255,255,0.6)", maxWidth: "380px", lineHeight: 1.5 }}>
              Get your activity listed and reach thousands of tourists every month. Featured spots get 3x more bookings.
            </p>
          </div>
          <button
            style={{
              padding: "14px 28px",
              background: "linear-gradient(135deg, #E86833, #F59E0B)",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 4px 15px rgba(232,104,51,0.3)",
              whiteSpace: "nowrap",
            }}
          >
            List Your Business →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#1a1a1a",
          padding: "40px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "940px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "20px",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: "#fff",
              margin: "0 0 6px",
            }}
          >
            Costa Blanca{" "}
            <span style={{ color: "#E86833" }}>Experiences</span>
          </p>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", margin: "0 0 20px" }}>
            Made with ☀️ by Hannah & Team
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "24px", flexWrap: "wrap" }}>
            {["About", "Contact", "List Your Business", "Privacy", "Terms"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  color: "rgba(255,255,255,0.5)",
                  textDecoration: "none",
                  fontSize: "13px",
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E86833")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* MODAL */}
      <Modal activity={selectedActivity} onClose={() => setSelectedActivity(null)} />
    </div>
  );
}
