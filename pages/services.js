import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Home,
  KeyRound,
  Building2,
  TrendingUp,
  ClipboardCheck,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Phone,
  MapPin,
  Star,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Home,
    title: "Buying a Property",
    short:
      "A clearer way to discover and evaluate your next home or investment.",
    description:
      "From the first search to the final decision, this experience is designed to make property buying feel simple, informed and personal.",
    features: [
      "Property search assistance",
      "Shortlisting suitable properties",
      "Viewing coordination",
      "Purchase guidance",
    ],
  },
  {
    number: "02",
    icon: KeyRound,
    title: "Selling Your Property",
    short:
      "Present your property properly and connect with serious potential buyers.",
    description:
      "A premium selling journey built around strong presentation, clear communication and a focused property marketing experience.",
    features: [
      "Property positioning",
      "Premium digital presentation",
      "Enquiry management",
      "Viewing coordination",
    ],
  },
  {
    number: "03",
    icon: Building2,
    title: "Renting & Lettings",
    short:
      "A straightforward experience for landlords, tenants and rental properties.",
    description:
      "Whether you're searching for your next home or looking for the right tenant, every step is designed around convenience.",
    features: [
      "Rental property discovery",
      "Tenant enquiries",
      "Viewing coordination",
      "Lettings support",
    ],
  },
  {
    number: "04",
    icon: ClipboardCheck,
    title: "Property Valuation",
    short:
      "Get a clearer understanding of your property's potential market value.",
    description:
      "A simple valuation journey that gives property owners a starting point for making their next decision.",
    features: [
      "Property information review",
      "Location assessment",
      "Market positioning",
      "Valuation enquiry",
    ],
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Property Investment",
    short:
      "Explore opportunities with a more structured approach to property investment.",
    description:
      "Discover properties that align with your investment objectives and compare opportunities more confidently.",
    features: [
      "Investment property discovery",
      "Location research",
      "Opportunity comparison",
      "Investment enquiries",
    ],
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Property Management",
    short:
      "A more organised approach to managing your property portfolio.",
    description:
      "Designed for owners who want a smoother experience across property communication, tenant enquiries and ongoing management.",
    features: [
      "Property coordination",
      "Tenant communication",
      "Maintenance enquiries",
      "Portfolio support",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Tell us what you need",
    text: "Share your property goals, preferred location, budget and requirements.",
  },
  {
    number: "02",
    title: "We narrow the options",
    text: "Relevant properties and opportunities are organised around your priorities.",
  },
  {
    number: "03",
    title: "Explore & compare",
    text: "Review the details, arrange viewings and make decisions with confidence.",
  },
  {
    number: "04",
    title: "Move forward",
    text: "Once you've found the right opportunity, we'll help you take the next step.",
  },
];

const faqs = [
  {
    question: "Can I enquire about a property directly?",
    answer:
      "Yes. Every property can be connected to an enquiry flow so visitors can request more information, arrange a viewing or start a WhatsApp conversation.",
  },
  {
    question: "Do you help with both buying and renting?",
    answer:
      "Yes. The service experience can support buyers, renters, landlords, sellers and property investors.",
  },
  {
    question: "Can I request a property valuation?",
    answer:
      "Yes. The valuation section is designed to collect the basic property information needed to begin an enquiry.",
  },
  {
    question: "Do you cover Mumbai and surrounding locations?",
    answer:
      "The demo is designed around Mumbai, Navi Mumbai and Thane, with the flexibility to add additional locations.",
  },
];

function FAQItem({ item, open, onClick }) {
  return (
    <div className="border-b border-slate-200">
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="text-base font-semibold text-slate-950 sm:text-lg">
          {item.question}
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 transition ${
            open ? "rotate-180" : ""
          }`}
        >
          <ChevronDown size={17} />
        </span>
      </button>

      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        className="overflow-hidden"
      >
        <p className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-slate-500 sm:text-base">
          {item.answer}
        </p>
      </motion.div>
    </div>
  );
}

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <Head>
        <title>Services | MAX Estate</title>

        <meta
          name="description"
          content="Explore the property services offered through the MAX Estate premium real estate experience."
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
                  className="text-white/60 transition hover:text-white"
                >
                  Services
                </Link>

                <Link
                  href="/about"
                  className="transition hover:text-white/60"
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
                aria-label="Open contact"
              >
                <ArrowRight size={18} />
              </Link>
            </nav>
          </div>
        </header>

        {/* =========================================================
            HERO
        ========================================================= */}

        <section className="relative overflow-hidden bg-slate-950">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2200&q=90"
              alt="Luxury modern property"
              className="h-full w-full object-cover opacity-40"
            />

            <div className="absolute inset-0 bg-slate-950/70" />

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/30" />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
          </div>

          <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-end px-5 pb-20 pt-40 lg:px-8 lg:pb-28">
            <div className="max-w-5xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-xl"
              >
                <Sparkles size={15} />

                Property services
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-[92px]"
              >
                More than a property search.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="mt-8 max-w-2xl text-base leading-8 text-white/60 sm:text-lg"
              >
                A complete property experience designed around buying,
                selling, renting, investing and managing property.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  href="/properties"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  Explore properties
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
                >
                  Speak with us
                  <MessageCircle size={17} />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =========================================================
            INTRO STRIP
        ========================================================= */}

        <section className="border-b border-slate-100 bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-3 lg:px-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white">
                <MapPin size={18} />
              </div>

              <div>
                <h3 className="font-semibold">Mumbai focused</h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Built around Mumbai, Navi Mumbai and Thane.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white">
                <Star size={18} />
              </div>

              <div>
                <h3 className="font-semibold">Premium experience</h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Every interaction is designed to feel simple and refined.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white">
                <ShieldCheck size={18} />
              </div>

              <div>
                <h3 className="font-semibold">Clear information</h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Property details are presented without unnecessary friction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SERVICES
        ========================================================= */}

        <section className="bg-slate-50 py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                What we do
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Property support for every stage.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-500 sm:text-lg">
                Whether you're searching for a home, preparing to sell or
                exploring an investment, the experience adapts to what you
                need.
              </p>
            </div>

            <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.article
                    key={service.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.05,
                    }}
                    className="group flex min-h-[420px] flex-col rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                        <Icon size={21} />
                      </div>

                      <span className="text-sm font-semibold text-slate-300">
                        {service.number}
                      </span>
                    </div>

                    <div className="mt-9">
                      <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
                        {service.title}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-slate-500">
                        {service.short}
                      </p>
                    </div>

                    <div className="mt-auto border-t border-slate-100 pt-6">
                      <div className="space-y-3">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-3 text-sm text-slate-600"
                          >
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100">
                              <Check size={12} />
                            </span>

                            {feature}
                          </div>
                        ))}
                      </div>

                      <Link
                        href="/contact"
                        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-950"
                      >
                        Learn more
                        <ArrowRight
                          size={16}
                          className="transition group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            FEATURE SECTION
        ========================================================= */}

        <section className="px-5 py-24 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="overflow-hidden rounded-[34px] bg-slate-950">
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-[460px]">
                  <img
                    src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=90"
                    alt="Premium apartment interior"
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                  <div className="absolute bottom-7 left-7 right-7 sm:bottom-9 sm:left-9">
                    <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-xl">
                      A more personal approach
                    </div>
                  </div>
                </div>

                <div className="flex items-center p-8 sm:p-12 lg:p-16">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/35">
                      Built around you
                    </p>

                    <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                      Property decisions don't need to feel complicated.
                    </h2>

                    <p className="mt-6 text-base leading-8 text-white/55">
                      The experience brings property discovery, enquiries,
                      viewings and next steps into one clear journey.
                    </p>

                    <div className="mt-9 grid gap-4 sm:grid-cols-2">
                      {[
                        "Clear communication",
                        "Curated opportunities",
                        "Simple enquiries",
                        "Mobile-first experience",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 text-sm font-medium text-white/75"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-950">
                            <Check size={13} />
                          </span>

                          {item}
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                    >
                      Start a conversation
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            PROCESS
        ========================================================= */}

        <section className="border-y border-slate-100 bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  How it works
                </p>

                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                  A simpler journey from search to decision.
                </h2>

                <p className="mt-6 max-w-md text-base leading-8 text-slate-500">
                  A structured experience keeps every stage easy to understand
                  and easy to act on.
                </p>
              </div>

              <div className="divide-y divide-slate-200">
                {process.map((item) => (
                  <div
                    key={item.number}
                    className="grid gap-5 py-7 sm:grid-cols-[80px_1fr]"
                  >
                    <div className="text-sm font-semibold text-slate-300">
                      {item.number}
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-slate-950">
                        {item.title}
                      </h3>

                      <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            VALUATION CTA
        ========================================================= */}

        <section className="bg-slate-50 px-5 py-24 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-[34px] bg-white px-7 py-14 shadow-sm ring-1 ring-slate-200 sm:px-12 lg:px-20 lg:py-20">
              <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-slate-100 blur-3xl" />

              <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Property valuation
                  </p>

                  <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                    Curious what your property could be worth?
                  </h2>

                  <p className="mt-5 text-base leading-8 text-slate-500">
                    Start with a simple property valuation enquiry and take
                    the next step with more clarity.
                  </p>
                </div>

                <Link
                  href="/valuation"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Request a valuation
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FAQ
        ========================================================= */}

        <section className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                Questions
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Frequently asked
              </h2>
            </div>

            <div>
              {faqs.map((item, index) => (
                <FAQItem
                  key={item.question}
                  item={item}
                  open={openFaq === index}
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                />
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            CONTACT CTA
        ========================================================= */}

        <section className="px-5 pb-24 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[34px] bg-slate-950 px-7 py-16 text-center sm:px-12 sm:py-20">
            <div className="mx-auto max-w-3xl">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-950">
                <MessageCircle size={20} />
              </div>

              <h2 className="mt-7 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
                Have a property goal in mind?
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/50">
                Tell us what you're looking for and start a conversation about
                your next property move.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  Make an enquiry
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Phone size={17} />
                  Call the team
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FOOTER
        ========================================================= */}

        <footer className="border-t border-slate-100 bg-white">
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
                  A premium property experience designed for buyers, sellers,
                  renters and investors.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold">Explore</h3>

                <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">
                  <Link href="/properties">Properties</Link>
                  <Link href="/services">Services</Link>
                  <Link href="/areas">Areas</Link>
                  <Link href="/about">About</Link>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold">Get in touch</h3>

                <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">
                  <Link href="/contact">Contact</Link>
                  <Link href="/valuation">Property valuation</Link>
                  <Link href="/sell">Sell your property</Link>
                  <Link href="/properties">Find a property</Link>
                </div>
              </div>
            </div>

            <div className="mt-14 flex flex-col gap-4 border-t border-slate-100 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <span>
                © 2026 MAX Estate. Sample website concept.
              </span>

              <div className="flex gap-5">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}