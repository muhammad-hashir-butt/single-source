// src/pages/Clients.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import PageBanner from "../components/PageBanner";

function ClientLogo({ name }) {
  switch (name) {
    case "TERIYAKI EXPERIENCE":
      return (
        <svg viewBox="0 0 220 64" className="h-14 w-auto">
          <text
            x="110"
            y="32"
            textAnchor="middle"
            fill="#d91b38"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontWeight="bold"
            fontSize="24"
          >
            TERIYAKI
          </text>
          <path
            d="M36 39 Q110 34 184 39"
            stroke="#d91b38"
            strokeWidth="2.5"
            fill="none"
          />
          <text
            x="110"
            y="53"
            textAnchor="middle"
            fill="#111111"
            fontFamily="sans-serif"
            fontWeight="700"
            fontSize="10"
            letterSpacing="4"
          >
            EXPERIENCE
          </text>
        </svg>
      );

    case "PARADISE DECKS":
      return (
        <svg viewBox="0 0 200 70" className="h-14 w-auto">
          <rect x="72" y="4" width="24" height="20" rx="2" fill="#7c6f46" />
          <line x1="76" y1="10" x2="92" y2="10" stroke="#fff" strokeWidth="1.5" />
          <line x1="76" y1="15" x2="92" y2="15" stroke="#fff" strokeWidth="1.5" />
          <line x1="76" y1="20" x2="92" y2="20" stroke="#fff" strokeWidth="1.5" />
          <rect x="102" y="4" width="24" height="20" rx="2" fill="#4d7c0f" />
          <path d="M107 20 Q114 7 122 10 Q119 19 107 20 Z" fill="#ffffff" />
          <text
            x="100"
            y="43"
            textAnchor="middle"
            fill="#222222"
            fontFamily="Georgia, serif"
            fontWeight="bold"
            fontSize="15"
            letterSpacing="1"
          >
            PARADISE
          </text>
          <text
            x="100"
            y="58"
            textAnchor="middle"
            fill="#4d7c0f"
            fontFamily="sans-serif"
            fontWeight="700"
            fontSize="11"
            letterSpacing="3"
          >
            DECKS
          </text>
        </svg>
      );

    case "MASTER MECHANIC":
      return (
        <svg viewBox="0 0 220 64" className="h-12 w-auto">
          <rect x="12" y="10" width="42" height="42" rx="6" fill="#0056a3" />
          <circle cx="33" cy="23" r="6" fill="#ffffff" />
          <path
            d="M20 44 C20 34 46 34 46 44"
            fill="#ffffff"
          />
          <path
            d="M44 17 L50 23 L46 27 L40 21 Z"
            fill="#f59e0b"
          />
          <text
            x="64"
            y="30"
            fill="#0056a3"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="16"
          >
            Master
          </text>
          <text
            x="64"
            y="48"
            fill="#111111"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="17"
            letterSpacing="0.5"
          >
            MECHANIC
          </text>
        </svg>
      );

    case "proflow":
      return (
        <svg viewBox="0 0 200 60" className="h-12 w-auto">
          <path
            d="M24 38 C16 26 24 14 38 18"
            stroke="#f59e0b"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M30 42 C24 30 34 20 46 24"
            stroke="#1e3a8a"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <text
            x="56"
            y="38"
            fill="#1e3a8a"
            fontFamily="Georgia, serif"
            fontWeight="bold"
            fontSize="26"
          >
            proflow
          </text>
        </svg>
      );

    case "nutrition house":
      return (
        <svg viewBox="0 0 220 66" className="h-14 w-auto">
          <circle cx="110" cy="18" r="10" fill="#f59e0b" />
          <path d="M84 36 L110 14 L136 36 Z" fill="#0284c7" />
          <path d="M98 36 L110 25 L122 36 Z" fill="#ffffff" />
          <text
            x="110"
            y="54"
            textAnchor="middle"
            fill="#0284c7"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="17"
          >
            nutrition house
          </text>
        </svg>
      );

    case "STRATUS":
      return (
        <svg viewBox="0 0 210 64" className="h-13 w-auto">
          <text
            x="105"
            y="34"
            textAnchor="middle"
            fill="#b45309"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="26"
            letterSpacing="3"
          >
            STRATUS
          </text>
          <line x1="32" y1="41" x2="178" y2="41" stroke="#d97706" strokeWidth="1.5" />
          <text
            x="105"
            y="54"
            textAnchor="middle"
            fill="#333333"
            fontFamily="sans-serif"
            fontWeight="700"
            fontSize="9"
            letterSpacing="3"
          >
            BUILDING SOLUTIONS
          </text>
        </svg>
      );

    case "VIN BON":
      return (
        <svg viewBox="0 0 200 64" className="h-13 w-auto">
          <rect x="34" y="12" width="132" height="40" rx="20" fill="#d6b27c" stroke="#926b36" strokeWidth="2" />
          <circle cx="52" cy="24" r="1.5" fill="#78350f" opacity="0.4" />
          <circle cx="148" cy="40" r="1.5" fill="#78350f" opacity="0.4" />
          <circle cx="140" cy="22" r="1.2" fill="#78350f" opacity="0.4" />
          <text
            x="100"
            y="38"
            textAnchor="middle"
            fill="#451a03"
            fontFamily="Georgia, serif"
            fontWeight="bold"
            fontSize="18"
            letterSpacing="2"
          >
            VIN BON
          </text>
        </svg>
      );

    case "STEEL N INK":
      return (
        <svg viewBox="0 0 120 72" className="h-14 w-auto">
          <rect x="26" y="4" width="68" height="64" fill="#111111" />
          <rect
            x="30"
            y="8"
            width="60"
            height="56"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <text
            x="60"
            y="27"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="11"
            letterSpacing="2"
          >
            STEEL
          </text>
          <text
            x="60"
            y="42"
            textAnchor="middle"
            fill="#d91b5c"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="11"
          >
            N
          </text>
          <text
            x="60"
            y="57"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="11"
            letterSpacing="2"
          >
            INK
          </text>
        </svg>
      );

    case "THE CHOPPED LEAF":
      return (
        <svg viewBox="0 0 210 64" className="h-13 w-auto">
          <text
            x="24"
            y="46"
            fill="#65a30d"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="10"
            transform="rotate(-90 24 46)"
          >
            THE
          </text>
          <text
            x="38"
            y="30"
            fill="#84cc16"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="20"
            letterSpacing="1"
          >
            CHOPPED
          </text>
          <text
            x="38"
            y="51"
            fill="#4d7c0f"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="22"
            letterSpacing="2"
          >
            LEAF
          </text>
          <path d="M168 18 Q185 10 182 28 Q166 30 168 18 Z" fill="#84cc16" />
        </svg>
      );

    case "Enersol":
      return (
        <svg viewBox="0 0 200 64" className="h-13 w-auto">
          <text
            x="100"
            y="36"
            textAnchor="middle"
            fill="#16a34a"
            fontFamily="sans-serif"
            fontStyle="italic"
            fontWeight="900"
            fontSize="26"
          >
            Enersol
          </text>
          <path
            d="M42 44 Q100 54 158 40"
            stroke="#22c55e"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <text
            x="125"
            y="56"
            textAnchor="middle"
            fill="#0284c7"
            fontFamily="sans-serif"
            fontWeight="700"
            fontSize="8"
            letterSpacing="2"
          >
            SOLAR PRODUCTS
          </text>
        </svg>
      );

    case "Deeth & Co. LLP":
      return (
        <svg viewBox="0 0 220 60" className="h-12 w-auto">
          <polygon points="16,46 32,14 48,46" fill="#0f766e" />
          <polygon points="28,46 38,24 48,46" fill="#334155" />
          <text
            x="58"
            y="36"
            fill="#1e293b"
            fontFamily="Georgia, serif"
            fontWeight="bold"
            fontSize="18"
          >
            Deeth &amp; Co.{" "}
            <tspan fontSize="12" fill="#0f766e">
              LLP
            </tspan>
          </text>
          <line x1="58" y1="43" x2="196" y2="43" stroke="#cbd5e1" strokeWidth="1.5" />
        </svg>
      );

    case "CLARKE TEAM":
    default:
      return (
        <svg viewBox="0 0 220 60" className="h-12 w-auto">
          <text
            x="110"
            y="29"
            textAnchor="middle"
            fill="#334155"
            fontFamily="Georgia, serif"
            fontWeight="bold"
            fontSize="17"
            letterSpacing="3"
          >
            CLARKE TEAM
          </text>
          <line x1="48" y1="36" x2="172" y2="36" stroke="#94a3b8" strokeWidth="1" />
          <text
            x="110"
            y="49"
            textAnchor="middle"
            fill="#64748b"
            fontFamily="sans-serif"
            fontWeight="600"
            fontSize="9"
            letterSpacing="4"
          >
            REAL ESTATE
          </text>
        </svg>
      );
  }
}

const spotlightSlides = [
  {
    id: 1,
    client: "TERIYAKI EXPERIENCE",
    industry: "Food & Franchise Brand",
    headline: "Complete Social Media Revamp & Promo Ad Creatives",
    description:
      "Teriyaki Experience wanted to attract younger diners across multiple franchise locations. We redesigned their promotional social templates, launched weekly mouth-watering Reels, and ran geo-targeted Instagram & Meta offers.",
    tasks: [
      "Social Media Content Strategy & Monthly Calendar",
      "Short-Form Food Reels & Story Templates",
      "Geo-Targeted Meta Offer Campaigns",
      "Seasonal Menu Promo Graphics",
    ],
    result: "+185% Local Social Reach in 90 Days",
  },
  {
    id: 2,
    client: "STEEL N INK",
    industry: "Tattoo, Piercing & Lifestyle Studio",
    headline: "Bold Brand Refresh & High-Engagement Instagram Grid",
    description:
      "As a multi-location lifestyle studio, Steel N Ink needed a sharp, edgy digital identity. We refined their monochrome logo lockups, organized their Instagram grid into a sleek visual portfolio, and built booking-focused social campaigns.",
    tasks: [
      "Monochrome Logo Lockups & Watermark Kit",
      "Instagram Grid Makeover & Highlight Icons",
      "Artist Spotlight Carousel Series",
      "DM & Booking Funnel Copywriting",
    ],
    result: "3.2x Increase in Studio Booking Inquiries",
  },
  {
    id: 3,
    client: "MASTER MECHANIC",
    industry: "Automotive Service Franchise",
    headline: "Modern Logo Cleanup & Local Lead Generation Ads",
    description:
      "Master Mechanic partnered with us to modernize how they appeared online. We cleaned up their vector logo suite for digital screens and launched high-converting Facebook & Instagram ad creatives targeting local car owners.",
    tasks: [
      "Vector Logo Cleanup & Brand Color Guide",
      "Local Meta Lead Generation Ad Creatives",
      "Educational Car-Care Carousel Posts",
      "Franchise Location Social Templates",
    ],
    result: "41% Lower Cost Per Service Booking",
  },
  {
    id: 4,
    client: "THE CHOPPED LEAF",
    industry: "Healthy Fast-Casual Dining",
    headline: "Vibrant Social Storytelling & New Store Launch Kits",
    description:
      "To support rapid store openings, we created plug-and-play Canva launch kits, vibrant product photography graphics, and countdown social campaigns that drove packed opening weekends.",
    tasks: [
      "New Store Launch Social Media Kits",
      "25+ Editable Branded Canva Templates",
      "Grand Opening Countdown Reels & Ads",
      "Community & Influencer Brief Templates",
    ],
    result: "100% Consistent Branding Across Openings",
  },
];

const clientsList = [
  {
    name: "TERIYAKI EXPERIENCE",
    industry: "Restaurant Franchise",
    summary:
      "Partnered on ongoing Instagram & Facebook marketing, seasonal campaign graphics, and local store promo ads to boost walk-in foot traffic.",
    tasks: [
      "Monthly Social Media Management",
      "Food Reels & Promo Carousels",
      "Targeted Meta Offer Ads",
    ],
  },
  {
    name: "PARADISE DECKS",
    industry: "Outdoor & Landscape Design",
    summary:
      "Built a refined brand identity and showcase social strategy highlighting custom backyard transformations through before-and-after carousels.",
    tasks: [
      "Custom Logo Refinement & Style Guide",
      "Before/After Project Carousels",
      "Lead-Focused Facebook Ad Creatives",
    ],
  },
  {
    name: "MASTER MECHANIC",
    industry: "Automotive Care",
    summary:
      "Modernized their digital brand kit and launched high-intent local social ad campaigns focused on seasonal maintenance bookings.",
    tasks: [
      "Vector Logo Refresh & Digital Kit",
      "Meta Lead Generation Campaigns",
      "Seasonal Promo Social Banners",
    ],
  },
  {
    name: "proflow",
    industry: "Industrial & Engineering",
    summary:
      "Delivered a clean B2B visual identity overhaul, LinkedIn company page branding, and technical service showcase graphics.",
    tasks: [
      "Minimalist Wordmark & Brand Palette",
      "LinkedIn Company Page Revamp",
      "B2B Authority Carousel Templates",
    ],
  },
  {
    name: "nutrition house",
    industry: "Health & Wellness Retail",
    summary:
      "Created energetic retail promotion campaigns, product highlight reels, and cohesive Instagram templates for supplement launches.",
    tasks: [
      "Product Launch Social Campaigns",
      "Packaging & Promo Label Layouts",
      "Instagram Story & Highlight System",
    ],
  },
  {
    name: "STRATUS",
    industry: "Commercial Solutions",
    summary:
      "Developed a corporate brand identity and executive LinkedIn branding system tailored to attract B2B commercial contracts.",
    tasks: [
      "Corporate Brand Identity Kit",
      "Executive LinkedIn Banners & Bio SEO",
      "B2B Paid Lead Ad Creatives",
    ],
  },
  {
    name: "VIN BON",
    industry: "Craft Beverage & Retail",
    summary:
      "Designed custom bottle labels, gift packaging concepts, and warm storytelling social media posts for seasonal wine releases.",
    tasks: [
      "Custom Label & Packaging Design",
      "Seasonal Social Content Calendar",
      "Holiday Gift Campaign Ads",
    ],
  },
  {
    name: "STEEL N INK",
    industry: "Lifestyle & Body Art Studio",
    summary:
      "Overhauled their dark-mode social presence with sharp monochrome logo watermarks, portfolio grids, and artist spotlight reels.",
    tasks: [
      "Monochrome Logo Lockups & Icons",
      "Instagram Feed Grid Redesign",
      "Short-Form Studio Reels & Copywriting",
    ],
  },
  {
    name: "THE CHOPPED LEAF",
    industry: "Healthy Dining Brand",
    summary:
      "Built reusable Canva brand templates and vibrant social launch kits to keep every new store announcement consistent and engaging.",
    tasks: [
      "25 Custom Canva Brand Templates",
      "Grand Opening Social Media Kits",
      "Influencer Collaboration Briefs",
    ],
  },
  {
    name: "Enersol",
    industry: "Clean Solar Energy",
    summary:
      "Simplified technical solar benefits into clean infographic carousels, trustworthy branding assets, and homeowner lead ads.",
    tasks: [
      "Infographic Carousel Design",
      "Brand Typography & Color Direction",
      "Homeowner Lead Generation Ads",
    ],
  },
  {
    name: "Deeth & Co. LLP",
    industry: "Chartered Accountants",
    summary:
      "Crafted a refined professional identity, business stationery suite, and trustworthy LinkedIn content for tax and advisory clients.",
    tasks: [
      "Professional Wordmark & Stationery Kit",
      "LinkedIn B2B Content Strategy",
      "Tax Season Social Ad Graphics",
    ],
  },
  {
    name: "CLARKE TEAM",
    industry: "Real Estate Group",
    summary:
      "Designed a luxury monogram logo, property tour reel covers, and high-converting local social listing templates.",
    tasks: [
      "Luxury Monogram & Personal Branding",
      "Property Reel Covers & Listing Templates",
      "Local Buyer/Seller Meta Ad Funnels",
    ],
  },
];

function ClientCard({ client }) {
  return (
    <div className="w-[310px] sm:w-[350px] shrink-0 border border-gray-200 rounded-xl bg-white shadow-sm p-6 flex flex-col justify-between">
      <div>
        <div className="h-24 bg-[#fafafa] border border-gray-100 rounded-lg flex items-center justify-center px-4 mb-5">
          <ClientLogo name={client.name} />
        </div>

        <span className="text-[10px] font-bold uppercase tracking-widest text-[#d91b5c]">
          {client.industry}
        </span>
        <p className="text-xs text-gray-600 leading-relaxed mt-2 mb-5">
          {client.summary}
        </p>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-2.5">
          Tasks Delivered
        </h3>
        <ul className="space-y-1.5">
          {client.tasks.map((task, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-xs text-gray-700"
            >
              <Check size={13} className="text-[#d91b5c] shrink-0 mt-0.5" />
              <span>{task}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Clients() {
  const [slideIndex, setSlideIndex] = useState(0);

  // Auto-move Spotlight Slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) =>
        prev === spotlightSlides.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setSlideIndex((prev) =>
      prev === 0 ? spotlightSlides.length - 1 : prev - 1
    );
  const nextSlide = () =>
    setSlideIndex((prev) =>
      prev === spotlightSlides.length - 1 ? 0 : prev + 1
    );

  const activeSlide = spotlightSlides[slideIndex];

  return (
    <div>
      {/* Smooth Continuous Moving Slider Keyframes */}
      <style>{`
        @keyframes clientMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .client-marquee-track {
          animation: clientMarquee 45s linear infinite;
        }
        .client-marquee-wrapper:hover .client-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* Clean Header */}
      <PageBanner>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#111111]">
          Our <span className="text-[#d91b5c]">Clients</span> &amp; Case Work
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-2xl">
          Discover the brands we partner with, the exact logo and social media
          tasks we delivered, and how we help businesses grow online.
        </p>
      </PageBanner>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Section 1: What Our Company Does For Clients */}
        <section className="bg-[#111111] text-white rounded-xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#d91b5c]">
              Who We Are &amp; How We Partner
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2">
              Your Dedicated Logo Design &amp; Social Media Growth Partner
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mt-3">
              Single Source Marketing works with startups, franchises, local
              service businesses, and growing retail brands. Whether a client
              hires us to build a custom logo from scratch, refresh an outdated
              brand identity, or take over daily Instagram, TikTok, and Meta Ad
              campaigns—we handle every creative task under one roof so your
              brand looks sharp and drives measurable leads.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-white/5 border border-gray-800 rounded-lg p-4">
              <p className="text-2xl font-bold text-[#d91b5c]">120+</p>
              <p className="text-[11px] text-gray-300 mt-1">Brands Served</p>
            </div>
            <div className="bg-white/5 border border-gray-800 rounded-lg p-4">
              <p className="text-2xl font-bold text-white">94%</p>
              <p className="text-[11px] text-gray-300 mt-1">Client Retention</p>
            </div>
            <div className="bg-white/5 border border-gray-800 rounded-lg p-4">
              <p className="text-2xl font-bold text-white">250+</p>
              <p className="text-[11px] text-gray-300 mt-1">Logos Crafted</p>
            </div>
            <div className="bg-white/5 border border-gray-800 rounded-lg p-4">
              <p className="text-2xl font-bold text-[#d91b5c]">3.5x</p>
              <p className="text-[11px] text-gray-300 mt-1">Avg. Ad ROAS</p>
            </div>
          </div>
        </section>

        {/* Section 2: Auto-Moving Client Spotlight Slider */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c]">
                Client Spotlight
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-1">
                Featured Client Partnerships
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous client"
                className="bg-[#111111] hover:bg-[#d91b5c] text-white p-2 rounded cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next client"
                className="bg-[#111111] hover:bg-[#d91b5c] text-white p-2 rounded cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="bg-[#fafafa] border border-gray-200 rounded-lg px-3 py-1.5">
                    <ClientLogo name={activeSlide.client} />
                  </div>
                  <span className="text-xs font-semibold text-[#d91b5c]">
                    {activeSlide.industry}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#111111]">
                  {activeSlide.headline}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {activeSlide.description}
                </p>

                <div className="inline-block bg-[#fafafa] border border-gray-200 px-4 py-2 rounded">
                  <span className="text-xs font-bold text-[#111111]">
                    Outcome:{" "}
                  </span>
                  <span className="text-xs font-bold text-[#d91b5c]">
                    {activeSlide.result}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#fafafa] border border-gray-200 rounded-lg p-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-4">
                  Tasks Completed For {activeSlide.client}
                </h4>
                <ul className="space-y-3">
                  {activeSlide.tasks.map((task, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-gray-700"
                    >
                      <Check
                        size={15}
                        className="text-[#d91b5c] shrink-0 mt-0.5"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 mt-8 pt-4 border-t border-gray-100">
              {spotlightSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View client ${idx + 1}`}
                  className={`h-2 rounded-full cursor-pointer ${
                    slideIndex === idx ? "w-6 bg-[#d91b5c]" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Section 3: Full-Width Continuous Moving Client Cards Slider */}
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c]">
            Client Roster &amp; Deliverables
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-1">
            Brands We&apos;ve Worked With &amp; Tasks Performed
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Hover over any card to pause and read details.
          </p>
        </div>

        <div className="client-marquee-wrapper w-full overflow-hidden py-2">
          <div className="client-marquee-track flex w-max">
            {/* First Copy */}
            <div className="flex gap-7 pr-7 shrink-0">
              {clientsList.map((client) => (
                <ClientCard key={`a-${client.name}`} client={client} />
              ))}
            </div>
            {/* Duplicate Copy for Seamless Infinite Loop */}
            <div className="flex gap-7 pr-7 shrink-0" aria-hidden="true">
              {clientsList.map((client) => (
                <ClientCard key={`b-${client.name}`} client={client} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <section className="bg-[#111111] text-white rounded-xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">
              Ready To Be Our Next Success Story?
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 mt-1.5">
              Let&apos;s discuss your logo design, rebranding, or monthly social
              media growth plan.
            </p>
          </div>
          <Link
            to="/contact"
            className="bg-[#d91b5c] hover:bg-white hover:text-[#111111] text-white text-xs font-bold px-6 py-3.5 rounded shrink-0"
          >
            Become A Client &gt;
          </Link>
        </section>
      </div>
    </div>
  );
}