import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  MapPin,
  ShieldCheck,
  Users,
  TrendingUp,
  Building2,
  Handshake,
  Sparkles,
  MessageCircle,
  Phone,
} from "lucide-react";

const principles = [
  {
    icon: MapPin,
    title: "Local Market Knowledge",
    text: "Understand the neighbourhood before making the property decision.",
  },
  {
    icon: ShieldCheck,
    title: "Clear & Transparent",
    text: "Property information and the next steps should always be easy to understand.",
  },
  {
    icon: Users,
    title: "Personal Guidance",
    text: "Every buyer, seller, renter and investor has different priorities.",
  },
  {
    icon: Handshake,
    title: "End-to-End Support",
    text: "From the first enquiry through the next stage of your property journey.",
  },
];

const areas = [
  "Mumbai",
  "Navi Mumbai",
  "Thane",
  "Vashi",
  "Nerul",
  "Kharghar",
  "Ulwe",
  "Taloja",
  "Kamothe",
  "Dronagiri",
];

const services = [
  {
    icon: Building2,
    title: "Residential",
    text: "Homes and apartments for buyers, renters and families.",
  },
  {
    icon: TrendingUp,
    title: "Investment",
    text: "Property opportunities selected around location and long-term goals.",
  },
  {
    icon: Handshake,
    title: "Selling",
    text: "A more structured experience for owners looking to sell.",
  },
  {
    icon: Sparkles,
    title: "Premium Properties",
    text: "A refined way to discover high-quality residential opportunities.",
  },
];

const commitments = [
  "Understand your requirements first",
  "Present relevant property opportunities",
  "Keep communication straightforward",
  "Make property information easier to compare",
  "Support you through the next step",
  "Build relationships beyond a single transaction",
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About | mac Estate</title>

        <meta
          name="description"
          content="Discover the mac Estate approach to property across Mumbai, Navi Mumbai and Thane."
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
      </Head>

      <main className="min-h-screen bg-white text-slate-950">

        {/* =========================================================
            NAVBAR
        ========================================================= */}

        <header className="absolute left-0 right-0 top-0 z-[100]">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-5 lg:px-8 lg:py-5">

            <nav className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-4">

              <Link href="/" className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-slate-950">
                  M
                </div>

                <div>
                  <div className="text-sm font-bold tracking-[0.18em] text-white">
                    MAX
                  </div>

                  <div className="text-[9px] tracking-[0.28em] text-white/70">
                    REAL ESTATE
                  </div>
                </div>

              </Link>

              <div className="hidden items-center gap-8 text-sm font-medium text-white lg:flex">

                <Link
                  href="/properties"
                  className="transition hover:text-white/60"
                >
                  Properties
                </Link>

                <Link
                  href="/services"
                  className="transition hover:text-white/60"
                >
                  Services
                </Link>

                <Link
                  href="/about"
                  className="text-white/60"
                >
                  About
                </Link>

                <Link
                  href="/contact"
                  className="transition hover:text-white/60"
                >
                  Contact
                </Link>

              </div>

              <Link
                href="/contact"
                className="hidden rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 lg:inline-flex"
              >
                Start an Enquiry
              </Link>

              <Link
                href="/contact"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-950 lg:hidden"
              >
                <ArrowRight size={18} />
              </Link>

            </nav>

          </div>
        </header>


        {/* =========================================================
            HERO
        ========================================================= */}

        <section className="relative min-h-[720px] overflow-hidden bg-slate-950">

          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90"
            alt="Luxury modern property"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-slate-950/70" />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-slate-950/20" />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30" />


          <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-end px-5 pb-20 pt-40 lg:px-8 lg:pb-28">

            <div className="max-w-5xl">

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-xl"
              >
                <Sparkles size={15} />

                About MAC Estate
              </motion.div>


              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-[92px]"
              >
                Property decisions,
                <br />
                <span className="text-white/45">
                  made clearer.
                </span>
              </motion.h1>


              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.12,
                }}
                className="mt-8 max-w-2xl text-base leading-8 text-white/60 sm:text-lg"
              >
                MAC Estate is a premium property experience built around
                local knowledge, thoughtful guidance and a simpler way to
                discover property across the Mumbai region.
              </motion.p>

            </div>

          </div>

        </section>


        {/* =========================================================
            INTRO
        ========================================================= */}

        <section className="px-5 py-24 sm:py-28 lg:px-8">

          <div className="mx-auto max-w-7xl">

            <div className="grid gap-14 lg:grid-cols-2 lg:items-end">

              <div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Our story
                </p>

                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  Real estate should feel personal.
                </h2>

              </div>


              <div>

                <p className="text-base leading-8 text-slate-500 sm:text-lg">
                  Property is rarely just about square feet and prices.
                  It is about where you want to live, what you want to
                  build and the future you are planning.
                </p>

                <p className="mt-5 text-base leading-8 text-slate-500 sm:text-lg">
                  That's why MAC Estate is designed around a simple idea:
                  make the property journey easier to understand, easier
                  to explore and easier to act on.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================================
            DARK BRAND SECTION
        ========================================================= */}

        <section className="bg-slate-950 py-24 text-white sm:py-28">

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

              <div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/35">
                  Our approach
                </p>

                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                  Local insight.
                  <br />
                  Clear guidance.
                  <br />
                  Better decisions.
                </h2>

                <p className="mt-7 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
                  The Mumbai property market is diverse. Different
                  neighbourhoods, developments and property types can
                  create very different opportunities.
                </p>

                <p className="mt-5 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
                  Our approach is to put the client's requirements first
                  and make the information needed for a property decision
                  easier to understand.
                </p>

              </div>


              <div className="grid gap-4 sm:grid-cols-2">

                {principles.map((item) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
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
                      }}
                      className="rounded-[28px] border border-white/10 bg-white/5 p-7"
                    >

                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-950">
                        <Icon size={18} />
                      </div>

                      <h3 className="mt-6 font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-white/45">
                        {item.text}
                      </p>

                    </motion.div>
                  );
                })}

              </div>

            </div>

          </div>

        </section>


        {/* =========================================================
            AREAS
        ========================================================= */}

        <section className="bg-slate-50 py-24 sm:py-28">

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

              <div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Where we focus
                </p>

                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                  Closer to the places that matter.
                </h2>

                <p className="mt-6 max-w-md text-base leading-8 text-slate-500">
                  The demo experience is built around the Mumbai
                  metropolitan region and its diverse residential and
                  investment markets.
                </p>

              </div>


              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                {areas.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.04,
                    }}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                  >

                    <MapPin
                      size={17}
                      className="text-slate-400 transition group-hover:text-slate-950"
                    />

                    <div className="mt-5 text-sm font-semibold">
                      {area}
                    </div>

                  </motion.div>
                ))}

              </div>

            </div>

          </div>

        </section>


        {/* =========================================================
            SERVICES
        ========================================================= */}

        <section className="px-5 py-24 sm:py-28 lg:px-8">

          <div className="mx-auto max-w-7xl">

            <div className="max-w-3xl">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                What we cover
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                One property experience.
                <br />
                Multiple possibilities.
              </h2>

            </div>


            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                      <Icon size={20} />
                    </div>

                    <h3 className="mt-7 text-xl font-semibold">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {service.text}
                    </p>

                    <Link
                      href="/services"
                      className="mt-7 inline-flex items-center gap-2 text-sm font-semibold"
                    >
                      Explore service
                      <ArrowRight size={15} />
                    </Link>

                  </div>
                );
              })}

            </div>

          </div>

        </section>


        {/* =========================================================
            COMMITMENT
        ========================================================= */}

        <section className="bg-slate-950 py-24 text-white sm:py-28">

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="grid gap-14 lg:grid-cols-2">

              <div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/35">
                  Our commitment
                </p>

                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                  Your priorities stay at the centre.
                </h2>

                <p className="mt-6 max-w-xl text-base leading-8 text-white/50">
                  A good property experience starts by understanding what
                  actually matters to the person making the decision.
                </p>

              </div>


              <div className="space-y-3">

                {commitments.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
                  >

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-slate-950">
                      <Check size={15} />
                    </div>

                    <span className="text-sm text-white/75">
                      {item}
                    </span>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </section>


        {/* =========================================================
            CTA
        ========================================================= */}

        <section className="px-5 py-24 lg:px-8">

          <div className="mx-auto max-w-7xl overflow-hidden rounded-[34px] bg-slate-100">

            <div className="grid lg:grid-cols-2">

              <div className="relative min-h-[420px]">

                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=90"
                  alt="Modern property"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />

              </div>


              <div className="flex items-center p-8 sm:p-12 lg:p-16">

                <div>

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Start your journey
                  </p>

                  <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                    Let's find the right direction.
                  </h2>

                  <p className="mt-5 text-base leading-8 text-slate-500">
                    Whether you're buying, selling, renting or exploring
                    an investment, start with a simple conversation.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                    <Link
                      href="/properties"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      Explore properties
                      <ArrowRight size={16} />
                    </Link>

                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                    >
                      <MessageCircle size={16} />
                      Contact us
                    </Link>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================================
            FOOTER
        ========================================================= */}

        <footer className="border-t border-slate-100">

          <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">

            <div className="grid gap-12 md:grid-cols-4">

              <div className="md:col-span-2">

                <Link href="/" className="inline-block">

                  <div className="text-lg font-bold tracking-[0.15em]">
                    MAX
                  </div>

                  <div className="mt-1 text-[10px] tracking-[0.3em] text-slate-400">
                    REAL ESTATE
                  </div>

                </Link>

                <p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">
                  A premium property experience designed around clearer
                  decisions and better property discovery.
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

                  <Link href="/areas">
                    Areas
                  </Link>

                  <Link href="/about">
                    About
                  </Link>

                </div>

              </div>


              <div>

                <h3 className="text-sm font-semibold">
                  Get in touch
                </h3>

                <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">

                  <Link href="/contact">
                    Contact
                  </Link>

                  <Link href="/valuation">
                    Property valuation
                  </Link>

                  <Link href="/sell">
                    Sell your property
                  </Link>

                  <Link href="/properties">
                    Find a property
                  </Link>

                </div>

              </div>

            </div>


            <div className="mt-14 flex flex-col gap-4 border-t border-slate-100 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">

              <span>
                © 2026 MAX Estate. Sample website concept.
              </span>

              <div className="flex gap-5">
                <Link href="/privacy">
                  Privacy
                </Link>

                <Link href="/terms">
                  Terms
                </Link>
              </div>

            </div>

          </div>

        </footer>

      </main>
    </>
  );
}