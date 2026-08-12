
import Head from "next/head";
import { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  BedDouble,
  Bath,
  Square,
  ArrowRight,
  Heart,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Phone,
  Check,
  SlidersHorizontal,
  RotateCcw,
  Building2,
  ShieldCheck,
  Sparkles,
  Clock3,
  Car,
  Maximize2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* =========================================================
   MAC ESTATE
   PREMIUM MUMBAI REAL ESTATE WEBSITE
========================================================= */

const properties = [
  {
    id: 1,
    title: "The Regent Residences",
    location: "Worli, Mumbai",
    area: "South Mumbai",
    price: 48500000,
    priceLabel: "₹4.85 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 4,
    baths: 4,
    sqft: 2450,
    status: "Premium",
    parking: 2,
    description:
      "A sophisticated four-bedroom residence in Worli designed for buyers seeking privacy, views and exceptional city living.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 2,
    title: "Sea View Private Residence",
    location: "Bandra West, Mumbai",
    area: "Western Suburbs",
    price: 32500000,
    priceLabel: "₹3.25 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 3,
    baths: 3,
    sqft: 1850,
    status: "Featured",
    parking: 2,
    description:
      "Contemporary three-bedroom residence in Bandra West with elegant interiors and a premium lifestyle address.",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 3,
    title: "Modern Andheri Residence",
    location: "Andheri West, Mumbai",
    area: "Western Suburbs",
    price: 18500000,
    priceLabel: "₹1.85 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 3,
    baths: 3,
    sqft: 1420,
    status: "New",
    parking: 1,
    description:
      "A modern family residence positioned close to premium dining, entertainment, business districts and transport links.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 4,
    title: "Bandra Luxury Sky Home",
    location: "Bandra West, Mumbai",
    area: "Western Suburbs",
    price: 210000,
    priceLabel: "₹2.10 Lakh / month",
    type: "Apartment",
    listing: "Rent",
    beds: 3,
    baths: 3,
    sqft: 1700,
    status: "Premium",
    parking: 2,
    description:
      "Fully upgraded luxury rental residence for executives and families seeking a prestigious Bandra address.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 5,
    title: "Powai Executive Residence",
    location: "Powai, Mumbai",
    area: "Central Mumbai",
    price: 115000,
    priceLabel: "₹1.15 Lakh / month",
    type: "Apartment",
    listing: "Rent",
    beds: 2,
    baths: 2,
    sqft: 1250,
    status: "Featured",
    parking: 1,
    description:
      "An elegant two-bedroom residence ideal for professionals looking for comfort, connectivity and premium amenities.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 6,
    title: "Lower Parel Business Centre",
    location: "Lower Parel, Mumbai",
    area: "South Mumbai",
    price: 650000,
    priceLabel: "₹6.50 Lakh / month",
    type: "Commercial",
    listing: "Commercial",
    beds: 0,
    baths: 4,
    sqft: 4200,
    status: "Premium",
    parking: 4,
    description:
      "Premium commercial office space suitable for established companies, financial firms and professional businesses.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 7,
    title: "Juhu Private Villa",
    location: "Juhu, Mumbai",
    area: "Western Suburbs",
    price: 92500000,
    priceLabel: "₹9.25 Cr",
    type: "Villa",
    listing: "Buy",
    beds: 5,
    baths: 5,
    sqft: 4100,
    status: "Exclusive",
    parking: 3,
    description:
      "An exclusive private villa in Juhu offering generous living spaces, privacy and a rare residential setting.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 8,
    title: "Worli Corporate Tower",
    location: "Worli, Mumbai",
    area: "South Mumbai",
    price: 1250000,
    priceLabel: "₹12.50 Lakh / month",
    type: "Commercial",
    listing: "Commercial",
    beds: 0,
    baths: 6,
    sqft: 7800,
    status: "Exclusive",
    parking: 8,
    description:
      "Large-format Grade A commercial workspace for companies seeking a prestigious Worli business address.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 9,
    title: "Malabar Hill Residence",
    location: "Malabar Hill, Mumbai",
    area: "South Mumbai",
    price: 78000000,
    priceLabel: "₹7.80 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 4,
    baths: 4,
    sqft: 3150,
    status: "Exclusive",
    parking: 3,
    description:
      "A refined four-bedroom home in one of Mumbai's most prestigious residential neighbourhoods.",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 10,
    title: "Chembur Garden Residence",
    location: "Chembur, Mumbai",
    area: "Central Mumbai",
    price: 24500000,
    priceLabel: "₹2.45 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 3,
    baths: 3,
    sqft: 1760,
    status: "New",
    parking: 2,
    description:
      "A spacious three-bedroom residence combining contemporary interiors with convenient eastern Mumbai connectivity.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 11,
    title: "BKC Executive Office",
    location: "Bandra Kurla Complex, Mumbai",
    area: "BKC",
    price: 950000,
    priceLabel: "₹9.50 Lakh / month",
    type: "Commercial",
    listing: "Commercial",
    beds: 0,
    baths: 5,
    sqft: 5100,
    status: "Premium",
    parking: 6,
    description:
      "High-quality corporate workspace in BKC for businesses looking for a globally recognised Mumbai address.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=90",
  },
  {
    id: 12,
    title: "Navi Mumbai Signature Home",
    location: "Vashi, Navi Mumbai",
    area: "Navi Mumbai",
    price: 16500000,
    priceLabel: "₹1.65 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 3,
    baths: 3,
    sqft: 1550,
    status: "Featured",
    parking: 2,
    description:
      "A premium three-bedroom home in Vashi offering excellent connectivity and modern residential infrastructure.",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1800&q=90",
  },
];

/* =========================================================
   PROPERTY TYPES
========================================================= */

const propertyTypes = [
  {
    title: "Luxury Residences",
    subtitle: "Curated homes",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90",
  },
  {
    title: "Premium Apartments",
    subtitle: "City living",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90",
  },
  {
    title: "Commercial Spaces",
    subtitle: "Business addresses",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90",
  },
];

/* =========================================================
   DROPDOWN
========================================================= */

function Dropdown({ label, value, options, onChange, compact = false }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-w-0">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={`flex w-full items-center justify-between gap-4 rounded-2xl ${
          compact ? "px-4 py-3" : "px-5 py-4"
        } text-left transition hover:bg-slate-100`}
      >
        <div className="min-w-0">
          <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            {label}
          </div>

          <div className="mt-1 truncate text-sm font-semibold text-slate-900">
            {value}
          </div>
        </div>

        <ChevronDown
          size={17}
          className={`shrink-0 text-slate-500 transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close dropdown"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
            {options.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm transition hover:bg-slate-100 ${
                  value === option
                    ? "bg-slate-100 font-semibold text-slate-950"
                    : "font-medium text-slate-700"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* =========================================================
   PROPERTY MODAL
========================================================= */

function PropertyModal({ property, onClose }) {
  if (!property) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[30px] bg-white shadow-2xl"
        >
          <div className="relative h-[280px] sm:h-[400px]">
            <img
              src={property.image}
              alt={property.title}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />

            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-950 shadow-lg"
            >
              <X size={20} />
            </button>

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="mb-2 inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                {property.status}
              </div>

              <h2 className="text-3xl font-semibold sm:text-4xl">
                {property.title}
              </h2>

              <div className="mt-2 flex items-center gap-2 text-sm text-white/75">
                <MapPin size={15} />
                {property.location}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="text-3xl font-semibold tracking-tight text-slate-950">
                  {property.priceLabel}
                </div>

                <p className="mt-5 text-base leading-7 text-slate-500">
                  {property.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[420px]">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <BedDouble size={18} className="text-slate-400" />
                  <div className="mt-3 text-lg font-semibold">
                    {property.beds || "-"}
                  </div>
                  <div className="text-xs text-slate-400">Bedrooms</div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <Bath size={18} className="text-slate-400" />
                  <div className="mt-3 text-lg font-semibold">
                    {property.baths}
                  </div>
                  <div className="text-xs text-slate-400">Bathrooms</div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <Maximize2 size={18} className="text-slate-400" />
                  <div className="mt-3 text-lg font-semibold">
                    {property.sqft.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-400">Sq ft</div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <Car size={18} className="text-slate-400" />
                  <div className="mt-3 text-lg font-semibold">
                    {property.parking}
                  </div>
                  <div className="text-xs text-slate-400">Parking</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle size={18} />
                Enquire on WhatsApp
              </a>

              <a
                href="tel:+918976054564"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                <Phone size={18} />
                Speak to an advisor
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* =========================================================
   PROPERTY CARD
========================================================= */

function PropertyCard({ property, favourite, onFavourite, onView }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
      className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="relative h-[270px] overflow-hidden sm:h-[300px]">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />

        <div className="absolute left-5 top-5 flex gap-2">
          <div className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-lg">
            {property.listing === "Buy"
              ? "For Sale"
              : property.listing === "Rent"
              ? "For Rent"
              : "Commercial"}
          </div>

          {property.status && (
            <div className="rounded-full bg-slate-950/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
              {property.status}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onFavourite(property.id)}
          className={`absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition ${
            favourite ? "text-red-500" : "text-slate-800"
          }`}
          aria-label="Favourite property"
        >
          <Heart
            size={18}
            fill={favourite ? "currentColor" : "none"}
          />
        </button>

        <div className="absolute bottom-5 left-5 rounded-full bg-slate-950/90 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur">
          {property.priceLabel}
        </div>
      </div>

      <div className="p-6">
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={15} />
          <span>{property.location}</span>
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          {property.title}
        </h3>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-100 pt-5 text-sm text-slate-500">
          {property.beds > 0 && (
            <span className="flex items-center gap-2">
              <BedDouble size={17} />
              {property.beds} Beds
            </span>
          )}

          <span className="flex items-center gap-2">
            <Bath size={17} />
            {property.baths} Baths
          </span>

          <span className="flex items-center gap-2">
            <Square size={16} />
            {property.sqft.toLocaleString()} sq ft
          </span>
        </div>

        <button
          type="button"
          onClick={() => onView(property)}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-sm font-semibold transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
        >
          View property
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.article>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const [activeTab, setActiveTab] = useState("Buy");

  const [location, setLocation] = useState("All locations");
  const [propertyType, setPropertyType] = useState("Any property");
  const [price, setPrice] = useState("Any price");
  const [bedrooms, setBedrooms] = useState("Any bedrooms");

  const [searchLocation, setSearchLocation] = useState("");
  const [sort, setSort] = useState("Featured");

  const [favourites, setFavourites] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const [searchFocused, setSearchFocused] = useState(false);

  /* =====================================================
     RESET
  ===================================================== */

  const resetFilters = () => {
    setLocation("All locations");
    setPropertyType("Any property");
    setPrice("Any price");
    setBedrooms("Any bedrooms");
    setSearchLocation("");
    setSort("Featured");
  };

  /* =====================================================
     FAVOURITES
  ===================================================== */

  const toggleFavourite = (id) => {
    setFavourites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  /* =====================================================
     SEARCH / FILTER
  ===================================================== */

  const filteredProperties = useMemo(() => {
    let result = properties.filter(
      (property) => property.listing === activeTab
    );

    /* AREA */

    if (location !== "All locations") {
      result = result.filter(
        (property) => property.area === location
      );
    }

    /* PROPERTY TYPE */

    if (propertyType !== "Any property") {
      result = result.filter(
        (property) => property.type === propertyType
      );
    }

    /* BEDROOMS */

    if (bedrooms !== "Any bedrooms") {
      if (bedrooms === "5+ bedrooms") {
        result = result.filter((property) => property.beds >= 5);
      } else {
        const number = Number(bedrooms.charAt(0));

        result = result.filter(
          (property) => property.beds === number
        );
      }
    }

    /* LOCATION SEARCH */

    if (searchLocation.trim()) {
      const search = searchLocation.trim().toLowerCase();

      result = result.filter((property) => {
        const searchableText = [
          property.title,
          property.location,
          property.area,
          property.type,
          property.description,
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(search);
      });
    }

    /* PRICE */

    if (price !== "Any price") {
      if (activeTab === "Buy") {
        if (price === "Under ₹1 Cr") {
          result = result.filter(
            (property) => property.price < 10000000
          );
        }

        if (price === "₹1 Cr – ₹3 Cr") {
          result = result.filter(
            (property) =>
              property.price >= 10000000 &&
              property.price <= 30000000
          );
        }

        if (price === "₹3 Cr – ₹5 Cr") {
          result = result.filter(
            (property) =>
              property.price > 30000000 &&
              property.price <= 50000000
          );
        }

        if (price === "₹5 Cr+") {
          result = result.filter(
            (property) => property.price > 50000000
          );
        }
      }

      if (activeTab === "Rent") {
        if (price === "Under ₹1 Lakh") {
          result = result.filter(
            (property) => property.price < 100000
          );
        }

        if (price === "₹1 Lakh – ₹2 Lakh") {
          result = result.filter(
            (property) =>
              property.price >= 100000 &&
              property.price <= 200000
          );
        }

        if (price === "₹2 Lakh+") {
          result = result.filter(
            (property) => property.price > 200000
          );
        }
      }

      if (activeTab === "Commercial") {
        if (price === "Under ₹5 Lakh") {
          result = result.filter(
            (property) => property.price < 500000
          );
        }

        if (price === "₹5 Lakh – ₹10 Lakh") {
          result = result.filter(
            (property) =>
              property.price >= 500000 &&
              property.price <= 1000000
          );
        }

        if (price === "₹10 Lakh+") {
          result = result.filter(
            (property) => property.price > 1000000
          );
        }
      }
    }

    /* SORT */

    if (sort === "Price: Low to High") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "Price: High to Low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [
    activeTab,
    location,
    propertyType,
    price,
    bedrooms,
    searchLocation,
    sort,
  ]);

  /* =====================================================
     SEARCH SUGGESTIONS
  ===================================================== */

  const searchSuggestions = useMemo(() => {
    if (!searchLocation.trim()) return [];

    const query = searchLocation.toLowerCase();

    const matches = properties.filter((property) => {
      return (
        property.title.toLowerCase().includes(query) ||
        property.location.toLowerCase().includes(query) ||
        property.area.toLowerCase().includes(query) ||
        property.type.toLowerCase().includes(query)
      );
    });

    return matches.slice(0, 5);
  }, [searchLocation]);

  /* =====================================================
     PRICE OPTIONS
  ===================================================== */

  const priceOptions =
    activeTab === "Buy"
      ? [
          "Any price",
          "Under ₹1 Cr",
          "₹1 Cr – ₹3 Cr",
          "₹3 Cr – ₹5 Cr",
          "₹5 Cr+",
        ]
      : activeTab === "Rent"
      ? [
          "Any price",
          "Under ₹1 Lakh",
          "₹1 Lakh – ₹2 Lakh",
          "₹2 Lakh+",
        ]
      : [
          "Any price",
          "Under ₹5 Lakh",
          "₹5 Lakh – ₹10 Lakh",
          "₹10 Lakh+",
        ];

  /* =====================================================
     PROPERTY TYPES BASED ON TAB
  ===================================================== */

  const availableTypes =
    activeTab === "Commercial"
      ? ["Any property", "Commercial"]
      : ["Any property", "Apartment", "Villa", "House"];

  return (
    <>
      <Head>
        <title>
          MAC Estate | Premium Real Estate in Mumbai
        </title>

        <meta
          name="description"
          content="Discover premium homes, luxury apartments, villas and commercial properties across Mumbai with MAC Estate."
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

        <meta
          name="theme-color"
          content="#020617"
        />
      </Head>

      <main className="min-h-screen bg-white text-slate-950">
        {/* =====================================================
            NAVBAR
        ====================================================== */}

        <header className="absolute left-0 right-0 top-0 z-[100]">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-5 lg:px-8 lg:py-6">
            <nav className="flex items-center justify-between rounded-2xl border border-white/15 bg-slate-950/20 px-4 py-3 backdrop-blur-xl sm:px-5">
              <a
                href="#"
                className="flex items-center gap-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-lg font-bold text-slate-950 shadow-lg">
                  M
                </div>

                <div>
                  <div className="text-sm font-bold tracking-[0.2em] text-white">
                    MAC
                  </div>

                  <div className="text-[9px] tracking-[0.28em] text-white/60">
                    ESTATE
                  </div>
                </div>
              </a>

              <div className="hidden items-center gap-8 text-sm font-medium text-white lg:flex">
                <a
                  href="#properties"
                  className="transition hover:text-white/60"
                >
                  Properties
                </a>

                <a
                  href="services"
                  className="transition hover:text-white/60"
                >
                  Services
                </a>

                <a
                  href="about"
                  className="transition hover:text-white/60"
                >
                  About
                </a>

                <a
                  href="#contact"
                  className="transition hover:text-white/60"
                >
                  Contact
                </a>
              </div>

              <div className="hidden lg:block">
                <a
                  href="contact"
                  className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  See Property
                </a>
              </div>

              <button
                type="button"
                onClick={() =>
                  setMobileMenu((current) => !current)
                }
                className="text-white lg:hidden"
                aria-label="Toggle menu"
              >
                {mobileMenu ? (
                  <X size={25} />
                ) : (
                  <Menu size={25} />
                )}
              </button>
            </nav>

            {mobileMenu && (
              <div className="mt-2 rounded-2xl bg-white p-5 shadow-2xl lg:hidden">
                <div className="flex flex-col gap-1">
                  {[
                    ["Properties", "#properties"],
                    ["Services", "#services"],
                    ["About", "#about"],
                    ["Contact", "#contact"],
                  ].map(([name, href]) => (
                    <a
                      key={name}
                      href={href}
                      onClick={() => setMobileMenu(false)}
                      className="rounded-xl px-4 py-3 text-sm font-semibold hover:bg-slate-100"
                    >
                      {name}
                    </a>
                  ))}

                  <a
                    href="#contact"
                    onClick={() => setMobileMenu(false)}
                    className="mt-2 rounded-xl bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    List Your Property
                  </a>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="relative min-h-[780px] overflow-visible">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90"
            alt="Luxury Mumbai residence"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-slate-950/60" />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

          <div className="relative mx-auto flex min-h-[780px] max-w-7xl items-center px-5 pb-44 pt-36 lg:px-8">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-xl"
              >
                <Sparkles
                  size={14}
                  className="text-white/80"
                />
                Curated property across Mumbai
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl"
              >
                Find your
                <br />
                <span className="text-white/55">
                  Mumbai address.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                }}
                className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
              >
                Discover thoughtfully selected residences,
                investment opportunities and commercial spaces
                across Mumbai's most sought-after neighbourhoods.
              </motion.p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#properties"
                  className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  Explore properties
                </a>

                <a
                  href="#contact"
                  className="rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  Speak with an advisor
                </a>
              </div>
            </div>
          </div>

          {/* =================================================
              SEARCH PANEL
          ================================================== */}

          <div className="absolute bottom-[-295px] left-1/2 z-40 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 sm:bottom-[-235px] lg:bottom-[-190px]">
            <div className="rounded-[30px] border border-white/60 bg-white p-3 shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
              {/* TABS */}

              <div className="flex gap-2 overflow-x-auto border-b border-slate-100 px-2 pb-3">
                {["Buy", "Rent", "Commercial"].map(
                  (tab) => (
                    <button
                      type="button"
                      key={tab}
                      onClick={() => {
                        setActiveTab(tab);
                        setPrice("Any price");
                        setPropertyType("Any property");
                      }}
                      className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                        activeTab === tab
                          ? "bg-slate-950 text-white"
                          : "text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>

              {/* MAIN FILTERS */}

              <div className="grid gap-2 p-2 md:grid-cols-2 lg:grid-cols-5">
                {/* SEARCH */}

                <div className="relative">
                  <div
                    className={`flex items-center gap-3 rounded-2xl bg-slate-50 px-5 py-3.5 ring-1 transition ${
                      searchFocused
                        ? "ring-slate-300"
                        : "ring-transparent"
                    }`}
                  >
                    <Search
                      size={19}
                      className="shrink-0 text-slate-400"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                        Search
                      </div>

                      <input
                        value={searchLocation}
                        onFocus={() =>
                          setSearchFocused(true)
                        }
                        onChange={(e) =>
                          setSearchLocation(
                            e.target.value
                          )
                        }
                        placeholder="Bandra, Worli, BKC..."
                        className="mt-1 w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-400"
                      />
                    </div>

                    {searchLocation && (
                      <button
                        type="button"
                        onClick={() =>
                          setSearchLocation("")
                        }
                        className="text-slate-400 hover:text-slate-900"
                        aria-label="Clear search"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>

                  {searchFocused &&
                    searchLocation &&
                    searchSuggestions.length > 0 && (
                      <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-[80] overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
                        {searchSuggestions.map(
                          (property) => (
                            <button
                              type="button"
                              key={property.id}
                              onClick={() => {
                                setSearchLocation(
                                  property.location.split(
                                    ","
                                  )[0]
                                );
                                setSearchFocused(false);
                              }}
                              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-slate-50"
                            >
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
                                <img
                                  src={property.image}
                                  alt=""
                                  className="h-full w-full object-cover"
                                />
                              </div>

                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold text-slate-900">
                                  {property.title}
                                </div>

                                <div className="mt-0.5 text-xs text-slate-400">
                                  {property.location}
                                </div>
                              </div>
                            </button>
                          )
                        )}
                      </div>
                    )}
                </div>

                {/* AREA */}

                <Dropdown
                  label="Area"
                  value={location}
                  onChange={setLocation}
                  options={[
                    "All locations",
                    "South Mumbai",
                    "Western Suburbs",
                    "Central Mumbai",
                    "BKC",
                    "Navi Mumbai",
                  ]}
                />

                {/* TYPE */}

                <Dropdown
                  label="Property type"
                  value={propertyType}
                  onChange={setPropertyType}
                  options={availableTypes}
                />

                {/* PRICE */}

                <Dropdown
                  label="Budget"
                  value={price}
                  onChange={setPrice}
                  options={priceOptions}
                />

                {/* SEARCH BUTTON */}

                <button
                  type="button"
                  onClick={() => {
                    setSearchFocused(false);

                    setTimeout(() => {
                      document
                        .getElementById("properties")
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    }, 50);
                  }}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <Search size={18} />
                  Search properties
                </button>
              </div>

              {/* SECONDARY FILTERS */}

              <div className="flex flex-col gap-3 px-2 pb-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <div className="w-full sm:max-w-[220px]">
                  <Dropdown
                    label="Bedrooms"
                    value={bedrooms}
                    onChange={setBedrooms}
                    options={[
                      "Any bedrooms",
                      "1 bedroom",
                      "2 bedrooms",
                      "3 bedrooms",
                      "4 bedrooms",
                      "5+ bedrooms",
                    ]}
                  />
                </div>

                <div className="flex items-center gap-4">
                  <div className="hidden text-xs text-slate-400 sm:block">
                    {filteredProperties.length} matching
                    properties
                  </div>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-500 transition hover:text-slate-950"
                  >
                    <RotateCcw size={15} />
                    Reset filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            INTRO
        ====================================================== */}

        <section
          id="about"
          className="mx-auto max-w-7xl px-5 pb-24 pt-[380px] sm:pt-[310px] lg:px-8 lg:pt-[250px]"
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                The MAC Estate standard
              </p>

              <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Property search,
                <br />
                elevated.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-slate-500">
                We bring together premium presentation,
                carefully selected properties and a more
                personal approach to buying, renting and
                investing in Mumbai.
              </p>

              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-slate-950"
              >
                Speak with us
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* STATS */}

          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["12+", "Curated properties"],
              ["6", "Prime locations"],
              ["24/7", "Enquiry support"],
              ["100%", "Personal approach"],
            ].map(([number, label]) => (
              <div
                key={label}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-7"
              >
                <div className="text-3xl font-semibold tracking-tight">
                  {number}
                </div>

                <div className="mt-2 text-sm text-slate-500">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================
            PROPERTY RESULTS
        ====================================================== */}

        <section
          id="properties"
          className="scroll-mt-10 bg-slate-50 py-24"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Curated collection
                </p>

                <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                  {activeTab === "Buy"
                    ? "Properties for sale"
                    : activeTab === "Rent"
                    ? "Properties to rent"
                    : "Commercial opportunities"}
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  {filteredProperties.length} properties
                  matching your criteria
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Dropdown
                  label="Sort"
                  value={sort}
                  onChange={setSort}
                  compact
                  options={[
                    "Featured",
                    "Price: Low to High",
                    "Price: High to Low",
                  ]}
                />

                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  <SlidersHorizontal size={16} />
                  Reset
                </button>
              </div>
            </div>

            {filteredProperties.length > 0 ? (
              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    favourite={favourites.includes(
                      property.id
                    )}
                    onFavourite={toggleFavourite}
                    onView={setSelectedProperty}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[30px] border border-slate-200 bg-white px-6 py-24 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                  <Search size={24} />
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  No matching properties
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                  We couldn't find a property matching those
                  filters. Try another Mumbai locality, budget
                  or property type.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-7 rounded-full bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </section>

        {/* =====================================================
            SERVICES
        ====================================================== */}

        <section
          id="services"
          className="mx-auto max-w-7xl px-5 py-24 lg:px-8"
        >
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Explore
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Spaces that match the way you want to live.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {propertyTypes.map((type) => (
              <a
                href="#properties"
                key={type.title}
                className="group relative h-[390px] overflow-hidden rounded-[30px]"
              >
                <img
                  src={type.image}
                  alt={type.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                  <p className="mb-2 text-sm text-white/55">
                    {type.subtitle}
                  </p>

                  <h3 className="text-2xl font-semibold">
                    {type.title}
                  </h3>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold">
                    Explore collection
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* =====================================================
            PREMIUM EXPERIENCE
        ====================================================== */}

        <section className="bg-slate-950 py-24 text-white">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/35">
                  Why MAC Estate
                </p>

                <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                  A more considered way to find property.
                </h2>

                <p className="mt-6 max-w-xl text-lg leading-8 text-white/50">
                  From the first search to the final conversation,
                  every part of the experience is designed to feel
                  clear, premium and effortless.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Trusted presentation",
                    text: "Clear information and premium property presentation.",
                  },
                  {
                    icon: Sparkles,
                    title: "Curated selection",
                    text: "Properties organised around meaningful locations and needs.",
                  },
                  {
                    icon: Clock3,
                    title: "Responsive service",
                    text: "Quick enquiry options whenever you are ready.",
                  },
                  {
                    icon: Building2,
                    title: "Mumbai expertise",
                    text: "Focused on the city's most important property markets.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-3xl border border-white/10 bg-white/[0.045] p-7 transition hover:bg-white/[0.08]"
                    >
                      <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-950">
                        <Icon size={18} />
                      </div>

                      <h3 className="font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-white/40">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            MUMBAI LOCATIONS
        ====================================================== */}

        <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                Mumbai
              </p>

              <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                From South Mumbai to Navi Mumbai.
              </h2>

              <p className="mt-6 text-base leading-7 text-slate-500">
                Search across established residential
                neighbourhoods, premium business districts and
                emerging Mumbai markets.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                "Worli",
                "Bandra",
                "Juhu",
                "BKC",
                "Powai",
                "Andheri",
                "Malabar Hill",
                "Lower Parel",
                "Vashi",
              ].map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => {
                    setSearchLocation(area);
                    document
                      .getElementById("properties")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      });
                  }}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-5 text-left text-sm font-semibold transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                >
                  <MapPin
                    size={15}
                    className="mb-3 text-slate-400"
                  />
                  {area}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            CONTACT
        ====================================================== */}

        <section
          id="contact"
          className="scroll-mt-10 px-5 py-24 lg:px-8"
        >
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[34px] bg-slate-900 px-7 py-16 sm:px-12 lg:px-20">
            <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-3xl">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/35">
                  Private enquiries
                </p>

                <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Have a property in mind?
                </h2>

                <p className="mt-6 text-lg leading-8 text-white/50">
                  Tell us what you're looking for and our
                  property team can help you shortlist the right
                  opportunities.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {/* CHANGE THIS NUMBER TO CLIENT'S REAL WHATSAPP */}

                  <a
                    href="https://wa.me/919999999999"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                  >
                    <MessageCircle size={18} />
                    WhatsApp us
                  </a>

                  {/* CHANGE THIS NUMBER TO CLIENT'S REAL PHONE */}

                  <a
                    href="tel:+919999999999"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <Phone size={18} />
                    Call our team
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <div className="text-sm text-white/40">
                  Looking to sell?
                </div>

                <div className="mt-2 text-xl font-semibold text-white">
                  List your property
                </div>

                <p className="mt-3 max-w-xs text-sm leading-6 text-white/40">
                  Present your property to buyers and tenants
                  searching across Mumbai.
                </p>

                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white"
                >
                  Start a conversation
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <footer className="border-t border-slate-100">
          <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
            <div className="grid gap-12 md:grid-cols-4">
              <div className="md:col-span-2">
                <div className="text-lg font-bold tracking-[0.18em]">
                  MAC
                </div>

                <div className="mt-1 text-[10px] tracking-[0.3em] text-slate-400">
                  ESTATE
                </div>

                <p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">
                  A premium property experience for buyers,
                  renters, investors and businesses across Mumbai.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold">
                  Explore
                </h3>

                <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">
                  <a href="#properties">Properties</a>
                  <a href="#services">Services</a>
                  <a href="#about">About</a>
                  <a href="#contact">Contact</a>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold">
                  Locations
                </h3>

                <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">
                  <button
                    type="button"
                    onClick={() => setSearchLocation("Bandra")}
                    className="text-left"
                  >
                    Bandra
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchLocation("Worli")}
                    className="text-left"
                  >
                    Worli
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchLocation("BKC")}
                    className="text-left"
                  >
                    BKC
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchLocation("Powai")}
                    className="text-left"
                  >
                    Powai
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-14 flex flex-col gap-3 border-t border-slate-100 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <div>
                © 2026 MAC Estate. All rights reserved.
              </div>

              <div className="flex gap-5">
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
                <a href="#">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* =====================================================
          PROPERTY DETAILS MODAL
      ====================================================== */}

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </>
  );
}