import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  BedDouble,
  Bath,
  Square,
  ArrowRight,
  Heart,
  SlidersHorizontal,
  X,
  ChevronDown,
  Building2,
  Home,
  KeyRound,
  RotateCcw,
} from "lucide-react";

/* =========================================================
   SAMPLE MAC ESTATE PROPERTIES
========================================================= */

const properties = [
  {
    id: 1,
    title: "Contemporary 3 BHK Residence",
    location: "Kharghar, Navi Mumbai",
    area: "Kharghar",
    city: "Navi Mumbai",
    price: 18500000,
    priceLabel: "₹1.85 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 3,
    baths: 3,
    sqft: 1680,
    status: "Featured",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90",
  },
  {
    id: 2,
    title: "Premium 2 BHK City Apartment",
    location: "Vashi, Navi Mumbai",
    area: "Vashi",
    city: "Navi Mumbai",
    price: 14500000,
    priceLabel: "₹1.45 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 2,
    baths: 2,
    sqft: 1180,
    status: "New",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90",
  },
  {
    id: 3,
    title: "Elegant Family Apartment",
    location: "Nerul, Navi Mumbai",
    area: "Nerul",
    city: "Navi Mumbai",
    price: 11200000,
    priceLabel: "₹1.12 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 2,
    baths: 2,
    sqft: 1090,
    status: "Featured",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90",
  },
  {
    id: 4,
    title: "Modern 3 BHK Urban Home",
    location: "Ulwe, Navi Mumbai",
    area: "Ulwe",
    city: "Navi Mumbai",
    price: 8900000,
    priceLabel: "₹89 Lakh",
    type: "Apartment",
    listing: "Buy",
    beds: 3,
    baths: 2,
    sqft: 1420,
    status: "New",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=90",
  },
  {
    id: 5,
    title: "Luxury 4 BHK Residence",
    location: "Palm Beach Road, Navi Mumbai",
    area: "Palm Beach Road",
    city: "Navi Mumbai",
    price: 32500000,
    priceLabel: "₹3.25 Cr",
    type: "Luxury",
    listing: "Buy",
    beds: 4,
    baths: 4,
    sqft: 2850,
    status: "Premium",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
  },
  {
    id: 6,
    title: "Fully Furnished 2 BHK",
    location: "Taloja, Navi Mumbai",
    area: "Taloja",
    city: "Navi Mumbai",
    price: 28000,
    priceLabel: "₹28,000 / month",
    type: "Apartment",
    listing: "Rent",
    beds: 2,
    baths: 2,
    sqft: 1050,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90",
  },
  {
    id: 7,
    title: "Spacious 3 BHK Family Home",
    location: "Kamothe, Navi Mumbai",
    area: "Kamothe",
    city: "Navi Mumbai",
    price: 9500000,
    priceLabel: "₹95 Lakh",
    type: "Apartment",
    listing: "Buy",
    beds: 3,
    baths: 2,
    sqft: 1380,
    status: "Featured",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90",
  },
  {
    id: 8,
    title: "Modern Commercial Office",
    location: "Vashi, Navi Mumbai",
    area: "Vashi",
    city: "Navi Mumbai",
    price: 85000,
    priceLabel: "₹85,000 / month",
    type: "Commercial",
    listing: "Commercial",
    beds: 0,
    baths: 2,
    sqft: 2100,
    status: "Commercial",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=90",
  },
  {
    id: 9,
    title: "Premium 2 BHK Near Seawoods",
    location: "Seawoods, Navi Mumbai",
    area: "Seawoods",
    city: "Navi Mumbai",
    price: 16500000,
    priceLabel: "₹1.65 Cr",
    type: "Apartment",
    listing: "Buy",
    beds: 2,
    baths: 2,
    sqft: 1250,
    status: "Premium",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=90",
  },
];

/* =========================================================
   DROPDOWN
========================================================= */

function Dropdown({
  label,
  value,
  options,
  onChange,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left transition hover:border-slate-300"
      >

        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            {label}
          </div>

          <div className="mt-1 text-sm font-semibold text-slate-900">
            {value}
          </div>
        </div>

        <ChevronDown
          size={16}
          className={`text-slate-400 transition ${
            open ? "rotate-180" : ""
          }`}
        />

      </button>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
            aria-label="Close dropdown"
          />

          <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">

            {options.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm transition hover:bg-slate-50 ${
                  value === option
                    ? "bg-slate-100 font-semibold"
                    : "font-medium text-slate-600"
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
   PROPERTY CARD
========================================================= */

function PropertyCard({
  property,
  favourite,
  onFavourite,
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-50px",
      }}
      transition={{
        duration: 0.45,
      }}
      className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >

      {/* IMAGE */}

      <div className="relative h-[280px] overflow-hidden">

        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        {/* STATUS */}

        <div className="absolute left-5 top-5 flex gap-2">

          <span className="rounded-full bg-white px-4 py-2 text-[11px] font-bold text-slate-950 shadow-lg">
            {property.listing === "Buy"
              ? "FOR SALE"
              : property.listing === "Rent"
              ? "FOR RENT"
              : "COMMERCIAL"}
          </span>

          {property.status !== "Available" && (
            <span className="rounded-full bg-slate-950/85 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur">
              {property.status}
            </span>
          )}

        </div>

        {/* FAVOURITE */}

        <button
          type="button"
          onClick={() => onFavourite(property.id)}
          className={`absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-105 ${
            favourite
              ? "text-red-500"
              : "text-slate-900"
          }`}
          aria-label="Save property"
        >
          <Heart
            size={18}
            fill={
              favourite
                ? "currentColor"
                : "none"
            }
          />
        </button>

        {/* PRICE */}

        <div className="absolute bottom-5 left-5 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white">
          {property.priceLabel}
        </div>

      </div>


      {/* CONTENT */}

      <div className="p-6">

        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <MapPin size={14} />
          {property.location}
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-slate-950">
          {property.title}
        </h3>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-100 pt-5 text-sm text-slate-500">

          {property.beds > 0 && (
            <span className="flex items-center gap-2">
              <BedDouble size={16} />
              {property.beds} Beds
            </span>
          )}

          <span className="flex items-center gap-2">
            <Bath size={16} />
            {property.baths} Baths
          </span>

          <span className="flex items-center gap-2">
            <Square size={15} />
            {property.sqft.toLocaleString()} sq ft
          </span>

        </div>


        <Link
          href={`/properties/${property.id}`}
          className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-slate-950 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          View property
          <ArrowRight size={16} />
        </Link>

      </div>

    </motion.article>
  );
}


/* =========================================================
   PAGE
========================================================= */

export default function PropertiesPage() {

  const [activeTab, setActiveTab] =
    useState("Buy");

  const [search, setSearch] =
    useState("");

  const [location, setLocation] =
    useState("All locations");

  const [propertyType, setPropertyType] =
    useState("Any property");

  const [price, setPrice] =
    useState("Any price");

  const [bedrooms, setBedrooms] =
    useState("Any bedrooms");

  const [sort, setSort] =
    useState("Featured");

  const [favourites, setFavourites] =
    useState([]);

  const [mobileFilters, setMobileFilters] =
    useState(false);


  /* =========================================================
     FILTER RESET
  ========================================================= */

  const resetFilters = () => {
    setSearch("");
    setLocation("All locations");
    setPropertyType("Any property");
    setPrice("Any price");
    setBedrooms("Any bedrooms");
    setSort("Featured");
  };


  /* =========================================================
     FAVOURITES
  ========================================================= */

  const toggleFavourite = (id) => {

    setFavourites((current) =>
      current.includes(id)
        ? current.filter(
            (item) => item !== id
          )
        : [...current, id]
    );

  };


  /* =========================================================
     FILTER ENGINE
  ========================================================= */

  const filteredProperties = useMemo(() => {

    let result = properties.filter(
      (property) =>
        property.listing === activeTab
    );


    /* SEARCH */

    if (search.trim()) {

      const query =
        search.toLowerCase();

      result = result.filter(
        (property) =>
          property.title
            .toLowerCase()
            .includes(query) ||
          property.location
            .toLowerCase()
            .includes(query) ||
          property.area
            .toLowerCase()
            .includes(query) ||
          property.city
            .toLowerCase()
            .includes(query)
      );

    }


    /* LOCATION */

    if (
      location !==
      "All locations"
    ) {

      result = result.filter(
        (property) =>
          property.area === location
      );

    }


    /* TYPE */

    if (
      propertyType !==
      "Any property"
    ) {

      result = result.filter(
        (property) =>
          property.type === propertyType
      );

    }


    /* BEDROOMS */

    if (
      bedrooms !==
      "Any bedrooms"
    ) {

      if (
        bedrooms ===
        "4+ bedrooms"
      ) {

        result = result.filter(
          (property) =>
            property.beds >= 4
        );

      } else {

        const number = Number(
          bedrooms.charAt(0)
        );

        result = result.filter(
          (property) =>
            property.beds === number
        );

      }

    }


    /* PRICE */

    if (
      price !==
      "Any price"
    ) {

      if (
        activeTab === "Buy"
      ) {

        if (
          price ===
          "Under ₹1 Cr"
        ) {

          result =
            result.filter(
              (property) =>
                property.price <
                10000000
            );

        }

        if (
          price ===
          "₹1 Cr – ₹2 Cr"
        ) {

          result =
            result.filter(
              (property) =>
                property.price >=
                  10000000 &&
                property.price <=
                  20000000
            );

        }

        if (
          price ===
          "₹2 Cr+"
        ) {

          result =
            result.filter(
              (property) =>
                property.price >
                20000000
            );

        }

      }


      if (
        activeTab === "Rent"
      ) {

        if (
          price ===
          "Under ₹30k"
        ) {

          result =
            result.filter(
              (property) =>
                property.price <
                30000
            );

        }

        if (
          price ===
          "₹30k – ₹60k"
        ) {

          result =
            result.filter(
              (property) =>
                property.price >=
                  30000 &&
                property.price <=
                  60000
            );

        }

        if (
          price ===
          "₹60k+"
        ) {

          result =
            result.filter(
              (property) =>
                property.price >
                60000
            );

        }

      }

    }


    /* SORT */

    if (
      sort ===
      "Price: Low to High"
    ) {

      result.sort(
        (a, b) =>
          a.price - b.price
      );

    }

    if (
      sort ===
      "Price: High to Low"
    ) {

      result.sort(
        (a, b) =>
          b.price - a.price
      );

    }


    return result;

  }, [
    activeTab,
    search,
    location,
    propertyType,
    price,
    bedrooms,
    sort,
  ]);


  const priceOptions =
    activeTab === "Buy"
      ? [
          "Any price",
          "Under ₹1 Cr",
          "₹1 Cr – ₹2 Cr",
          "₹2 Cr+",
        ]
      : activeTab === "Rent"
      ? [
          "Any price",
          "Under ₹30k",
          "₹30k – ₹60k",
          "₹60k+",
        ]
      : [
          "Any price",
          "Under ₹50k",
          "₹50k – ₹1L",
          "₹1L+",
        ];


  return (
    <>
      <Head>

        <title>
          Properties | MAC Estate
        </title>

        <meta
          name="description"
          content="Explore residential, luxury and commercial properties across Navi Mumbai and the surrounding Mumbai region with MAC Estate."
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

      </Head>


      <main className="min-h-screen bg-white text-slate-950">


        {/* =====================================================
            NAVBAR
        ===================================================== */}

        <header className="absolute left-0 right-0 top-0 z-[100]">

          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-5 lg:px-8 lg:py-5">

            <nav className="flex items-center justify-between rounded-2xl border border-white/15 bg-slate-950/30 px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-4">

              <Link
                href="/"
                className="flex items-center gap-3"
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-slate-950">
                  M
                </div>

                <div>

                  <div className="text-sm font-bold tracking-[0.18em] text-white">
                    MAC
                  </div>

                  <div className="text-[9px] tracking-[0.28em] text-white/65">
                    ESTATE
                  </div>

                </div>

              </Link>


              <div className="hidden items-center gap-8 text-sm font-medium text-white lg:flex">

                <Link
                  href="/properties"
                  className="text-white/60"
                >
                  Properties
                </Link>

                <Link
                  href="/services"
                  className="hover:text-white/60"
                >
                  Services
                </Link>

                <Link
                  href="/about"
                  className="hover:text-white/60"
                >
                  About
                </Link>

                <Link
                  href="/contact"
                  className="hover:text-white/60"
                >
                  Contact
                </Link>

              </div>


              <Link
                href="/contact"
                className="hidden rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 lg:block"
              >
                List Your Property
              </Link>


              <Link
                href="/contact"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-950 lg:hidden"
              >
                <ArrowRight size={17} />
              </Link>

            </nav>

          </div>

        </header>


        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-slate-950">

          <div className="relative min-h-[590px]">

            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=90"
              alt="Premium property"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-slate-950/70" />

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/65 to-transparent" />


            <div className="relative mx-auto flex min-h-[590px] max-w-7xl items-end px-5 pb-32 pt-40 lg:px-8">

              <div className="max-w-4xl">

                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/75 backdrop-blur-xl">

                  <Building2 size={15} />

                  MAC Estate Properties

                </div>


                <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-[88px]">

                  Find your
                  <br />

                  <span className="text-white/45">
                    next address.
                  </span>

                </h1>


                <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">

                  Explore residential, premium and commercial property
                  opportunities across Navi Mumbai and the wider Mumbai
                  region.

                </p>

              </div>

            </div>

          </div>


          {/* ===================================================
              SEARCH BAR
          =================================================== */}

          <div className="relative z-30 mx-auto -mt-20 max-w-7xl px-4 sm:px-5 lg:px-8">

            <div className="rounded-[30px] bg-white p-3 shadow-2xl">

              {/* TABS */}

              <div className="flex gap-2 overflow-x-auto border-b border-slate-100 px-2 pb-3">

                {[
                  "Buy",
                  "Rent",
                  "Commercial",
                ].map((tab) => (

                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setPrice("Any price");
                      setPropertyType(
                        "Any property"
                      );
                    }}
                    className={`whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                      activeTab === tab
                        ? "bg-slate-950 text-white"
                        : "text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    {tab}
                  </button>

                ))}

              </div>


              {/* SEARCH GRID */}

              <div className="grid gap-2 p-2 md:grid-cols-2 lg:grid-cols-5">

                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-5 py-3">

                  <Search
                    size={18}
                    className="shrink-0 text-slate-400"
                  />

                  <div className="min-w-0 flex-1">

                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      Search
                    </div>

                    <input
                      value={search}
                      onChange={(e) =>
                        setSearch(
                          e.target.value
                        )
                      }
                      placeholder="Area, city or property"
                      className="mt-1 w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-400"
                    />

                  </div>

                </div>


                <Dropdown
                  label="Location"
                  value={location}
                  onChange={setLocation}
                  options={[
                    "All locations",
                    "Kharghar",
                    "Vashi",
                    "Nerul",
                    "Ulwe",
                    "Palm Beach Road",
                    "Taloja",
                    "Kamothe",
                    "Seawoods",
                  ]}
                />


                <Dropdown
                  label="Property Type"
                  value={propertyType}
                  onChange={setPropertyType}
                  options={[
                    "Any property",
                    "Apartment",
                    "Luxury",
                    "Commercial",
                  ]}
                />


                <Dropdown
                  label="Price"
                  value={price}
                  onChange={setPrice}
                  options={priceOptions}
                />


                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById(
                        "property-results"
                      )
                      ?.scrollIntoView({
                        behavior:
                          "smooth",
                      });
                  }}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <Search size={17} />
                  Search properties
                </button>

              </div>


              {/* EXTRA FILTERS */}

              <div className="flex flex-col gap-3 px-2 pb-2 pt-1 sm:flex-row sm:items-center sm:justify-between">

                <Dropdown
                  label="Bedrooms"
                  value={bedrooms}
                  onChange={setBedrooms}
                  options={[
                    "Any bedrooms",
                    "1 bedroom",
                    "2 bedrooms",
                    "3 bedrooms",
                    "4+ bedrooms",
                  ]}
                />


                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    onClick={() =>
                      setMobileFilters(
                        !mobileFilters
                      )
                    }
                    className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50 lg:hidden"
                  >
                    <SlidersHorizontal
                      size={16}
                    />
                    More filters
                  </button>


                  <button
                    type="button"
                    onClick={
                      resetFilters
                    }
                    className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-500 hover:text-slate-950"
                  >
                    <RotateCcw
                      size={15}
                    />
                    Reset
                  </button>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            RESULTS
        ===================================================== */}

        <section
          id="property-results"
          className="bg-slate-50 py-24"
        >

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            {/* HEADER */}

            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

              <div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Property collection
                </p>

                <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">

                  {activeTab === "Buy"
                    ? "Properties for sale"
                    : activeTab === "Rent"
                    ? "Properties to rent"
                    : "Commercial properties"}

                </h2>

                <p className="mt-3 text-sm text-slate-500">

                  Showing{" "}
                  <span className="font-semibold text-slate-900">
                    {filteredProperties.length}
                  </span>{" "}
                  matching properties

                </p>

              </div>


              <div className="flex items-center gap-2">

                <Dropdown
                  label="Sort"
                  value={sort}
                  onChange={setSort}
                  options={[
                    "Featured",
                    "Price: Low to High",
                    "Price: High to Low",
                  ]}
                />

              </div>

            </div>


            {/* RESULTS */}

            {filteredProperties.length > 0 ? (

              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

                {filteredProperties.map(
                  (property) => (

                    <PropertyCard
                      key={property.id}
                      property={property}
                      favourite={favourites.includes(
                        property.id
                      )}
                      onFavourite={
                        toggleFavourite
                      }
                    />

                  )
                )}

              </div>

            ) : (

              <div className="rounded-[30px] border border-slate-200 bg-white px-6 py-24 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">

                  <Search size={24} />

                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  No matching properties
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">

                  Try another location, price range,
                  property type or bedroom requirement.

                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-7 rounded-full bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white"
                >
                  Reset search
                </button>

              </div>

            )}

          </div>

        </section>


        {/* =====================================================
            LOCATION CTA
        ===================================================== */}

        <section className="px-5 py-24 lg:px-8">

          <div className="mx-auto max-w-7xl overflow-hidden rounded-[34px] bg-slate-950">

            <div className="grid lg:grid-cols-2">

              <div className="relative min-h-[420px]">

                <img
                  src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1500&q=90"
                  alt="Premium home interior"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />

              </div>


              <div className="flex items-center p-8 text-white sm:p-12 lg:p-16">

                <div>

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/35">
                    Need something specific?
                  </p>

                  <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                    Tell us what you're looking for.
                  </h2>

                  <p className="mt-6 text-base leading-8 text-white/50">

                    Share your preferred location, property type,
                    budget and requirements. We'll help you narrow
                    down the possibilities.

                  </p>

                  <Link
                    href="/contact"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                  >
                    Make an enquiry
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            FOOTER
        ===================================================== */}

        <footer className="border-t border-slate-100">

          <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">

            <div className="grid gap-12 md:grid-cols-4">

              <div className="md:col-span-2">

                <Link
                  href="/"
                  className="inline-block"
                >

                  <div className="text-lg font-bold tracking-[0.15em]">
                    MAC
                  </div>

                  <div className="mt-1 text-[10px] tracking-[0.3em] text-slate-400">
                    ESTATE
                  </div>

                </Link>

                <p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">

                  A modern property experience for buyers,
                  sellers, renters and investors across the
                  Mumbai region.

                </p>

              </div>


              <div>

                <h3 className="text-sm font-semibold">
                  Explore
                </h3>

                <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">

                  <Link href="/properties">
                    Properties
                  </Link>

                  <Link href="/services">
                    Services
                  </Link>

                  <Link href="/about">
                    About
                  </Link>

                  <Link href="/contact">
                    Contact
                  </Link>

                </div>

              </div>


              <div>

                <h3 className="text-sm font-semibold">
                  Property
                </h3>

                <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">

                  <Link href="/properties">
                    Buy
                  </Link>

                  <Link href="/properties">
                    Rent
                  </Link>

                  <Link href="/properties">
                    Commercial
                  </Link>

                  <Link href="/contact">
                    List your property
                  </Link>

                </div>

              </div>

            </div>


            <div className="mt-14 border-t border-slate-100 pt-7 text-xs text-slate-400">

              © 2026 MAC Estate. Sample website concept.

            </div>

          </div>

        </footer>

      </main>
    </>
  );
}