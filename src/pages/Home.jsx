// src/pages/Home.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Compass,
  PenTool,
  Rocket,
  BarChart3,
  ShoppingBag,
  Coffee,
  Laptop,
  HeartPulse,
  Building2,
  Briefcase,
  Star,
} from "lucide-react";

const slides = [
  {
    id: 1,
    image:
      "https://plus.unsplash.com/premium_photo-1726711245904-dbfb58d37634?q=80&w=1133&auto=format&fit=crop",
    tag: "CUSTOM LOGO DESIGN",
    headline: "Logos That Make Your Brand Unforgettable.",
    subtext:
      "Minimal, timeless, and custom-crafted brand marks engineered for instant recognition.",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1683721003111-070bcc053d8b?q=80&w=1400&auto=format&fit=crop",
    tag: "SOCIAL MEDIA MARKETING",
    headline: "Turn Daily Scrollers Into Loyal Customers.",
    subtext:
      "Consistent content calendars, high-retention reels, and community growth built for real sales.",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1400&q=80",
    tag: "BRAND IDENTITY SYSTEMS",
    headline: "Cohesive Visuals Across Every Touchpoint.",
    subtext:
      "From typography and color palettes to packaging and social grids, every detail works together.",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1400&q=80",
    tag: "PAID SOCIAL ADVERTISING",
    headline: "Smart Meta & TikTok Ads That Scale ROI.",
    subtext:
      "Data-backed ad funnels, split-tested creatives, and razor-sharp targeting for lower lead costs.",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1610966976042-44342b61a03f?q=80&w=1171&auto=format&fit=crop",
    tag: "REELS & SHORT-FORM VIDEO",
    headline: "Hook Viewers In The First 2 Seconds.",
    subtext:
      "Dynamic short-form video concepts and branded templates designed for viral organic reach.",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    tag: "FULL AGENCY PARTNER",
    headline: "Your Brand Identity & Growth Under One Roof.",
    subtext:
      "15 specialized logo design and social media services tailored to scale your business.",
  },
];

const processSteps = [
  {
    step: "01",
    icon: Compass,
    title: "Discovery & Brand Audit",
    text: "We study your business goals, target buyers, and competitors to uncover the exact visual and social angle that makes you stand out.",
  },
  {
    step: "02",
    icon: PenTool,
    title: "Identity & Logo Crafting",
    text: "Our designers build custom logos, typography, and color systems engineered to look sharp across packaging, websites, and mobile screens.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Social Engine Launch",
    text: "We transform your new visual identity into cohesive feeds, scroll-stopping reels, and storytelling captions built for daily engagement.",
  },
  {
    step: "04",
    icon: BarChart3,
    title: "Scale & Optimize ROI",
    text: "Through ongoing analytics, creative testing, and targeted Meta & TikTok campaigns, we turn attention into consistent leads and sales.",
  },
];

const agencyPillars = [
  "100% original creative concepts — never recycled templates",
  "One unified studio for both visual branding and social growth",
  "Clear communication, fast turnarounds, and honest reporting",
  "Designs built specifically for modern mobile-first audiences",
];

const mockupHighlights = [
  "Custom Logo Design",
  "Social Media Management",
  "Complete Brand Identity",
  "Creative Content & Reels",
  "Paid Social Advertising",
  "Audience Growth Strategy",
];

const industries = [
  {
    icon: ShoppingBag,
    title: "E-Commerce & Retail",
    desc: "Scroll-stopping product ads, unboxing packaging, and cohesive store branding built to lift online conversions.",
  },
  {
    icon: Coffee,
    title: "Restaurants & Cafes",
    desc: "Appetizing visual identities, local promo reels, and geo-targeted campaigns that drive daily walk-in traffic.",
  },
  {
    icon: Laptop,
    title: "Tech & SaaS Startups",
    desc: "Minimalist app-ready logos, pitch-deck polish, and B2B LinkedIn authority content that builds instant trust.",
  },
  {
    icon: HeartPulse,
    title: "Fitness & Wellness",
    desc: "High-energy Instagram reels, membership lead funnels, and modern brand kits for gyms, clinics, and studios.",
  },
  {
    icon: Building2,
    title: "Real Estate & Architecture",
    desc: "Luxury monograms, clean property tour covers, and high-net-worth social branding for agents and firms.",
  },
  {
    icon: Briefcase,
    title: "Local Services & Franchises",
    desc: "Multi-location brand guidelines, Canva launch templates, and local Meta lead ads that keep bookings full.",
  },
];

const oldWayPoints = [
  "Hiring separate freelancers for logos, reels, and paid ads",
  "Inconsistent colors and fonts across Instagram and print",
  "Generic cookie-cutter templates that blend into the feed",
  "Slow revisions and zero clarity on ad performance",
];

const studioWayPoints = [
  "One creative partner aligning your logo, identity, and social feeds",
  "Consistent brand book applied across every single post and ad",
  "100% original artwork engineered for modern mobile audiences",
  "Transparent tracking focused on real leads, reach, and ROI",
];

const testimonials = [
  {
    quote:
      "Single Source completely transformed how our brand looks online. Our new logo feels timeless, and our Instagram inquiries tripled within two months.",
    author: "Daniel Mercer",
    role: "Founder, Kova Craft Roasters",
  },
  {
    quote:
      "Having our branding and social ads handled by one team saved us hours every week. Everything finally looks cohesive and our ad costs dropped fast.",
    author: "Sarah Jenkins",
    role: "Marketing Director, Pulse Studio",
  },
  {
    quote:
      "They understood our vision immediately. No fluff, fast turnaround, and clean creative work that actually brings paying clients through the door.",
    author: "Marcus Chen",
    role: "Partner, Atelier Architecture",
  },
  {
    quote:
      "Our packaging, custom wordmark, and Instagram launch grid exceeded every expectation. Customers constantly compliment how polished our brand looks.",
    author: "Elena Rostova",
    role: "Co-Founder, Viora Beauty",
  },
  {
    quote:
      "Rebranding with Single Source gave us the confidence to pitch bigger enterprise clients. Our LinkedIn engagement and inbound leads doubled quickly.",
    author: "David Thornton",
    role: "Owner, Apex Digital Labs",
  },
  {
    quote:
      "Their short-form Reels strategy and Meta ad creatives packed our weekend bookings. Easily the smartest marketing decision we made this year.",
    author: "Priya Kapoor",
    role: "Founder, Saffron Kitchen",
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () =>
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );

  const nextSlide = () =>
    setCurrent((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-20">

      {/* ========================================= */}
      {/* 1. HERO SLIDER */}
      {/* ========================================= */}

      <div className="relative border border-gray-300 bg-black overflow-hidden rounded-xl">
        <div className="relative h-72 sm:h-96 md:h-[470px]">
          <img
            src={slides[current].image}
            alt={slides[current].headline}
            className="w-full h-full object-cover opacity-80"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 pb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-block bg-[#d91b5c] text-white text-[10px] font-bold tracking-widest px-2.5 py-1 mb-3">
                {slides[current].tag}
              </span>

              <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                {slides[current].headline}
              </h1>

              <p className="text-xs sm:text-sm text-gray-200 mt-2">
                {slides[current].subtext}
              </p>
            </div>

            <Link
              to="/contact"
              className="bg-white text-[#111111] hover:bg-[#d91b5c] hover:text-white text-xs font-bold px-6 py-3.5 rounded shrink-0 text-center transition-colors duration-300"
            >
              Get Started Today
            </Link>
          </div>
        </div>

        {/* Previous Slide */}

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-[#d91b5c] text-white p-2.5 cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next Slide */}

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-[#d91b5c] text-white p-2.5 cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>

        {/* Slider Dots */}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrent(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                current === index
                  ? "w-6 bg-[#d91b5c]"
                  : "w-2 bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ========================================= */}
      {/* 2. AGENCY INTRODUCTION */}
      {/* ========================================= */}

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        {/* Left Side */}

        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c]">
            Single Source Marketing
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] leading-tight">
            Strong Brands Don&apos;t Happen By Accident. They Are{" "}
            <span className="text-[#d91b5c]">
              Designed To Convert.
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Most businesses split their marketing across disconnected
            places—one person designs a logo, someone else posts random
            graphics, and nobody owns the bigger picture. The result is
            a forgettable brand that struggles to earn trust online.
          </p>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            We bring brand identity and social media growth together in
            one focused studio. From the first sketch of your logo to
            every daily reel, carousel, and ad campaign, your audience
            experiences one bold, unmistakable voice.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/our-story"
              className="bg-[#111111] hover:bg-[#d91b5c] text-white text-xs font-bold px-6 py-3 rounded transition-colors duration-300"
            >
              Read Our Story &gt;
            </Link>

            <Link
              to="/clients"
              className="border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-xs font-bold px-6 py-3 rounded transition-colors duration-300"
            >
              Meet Our Clients
            </Link>
          </div>
        </div>

        {/* Right Highlight Card */}

        <div className="lg:col-span-5 bg-[#111111] text-white rounded-xl p-8 space-y-5">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#d91b5c]">
            The Single Source Standard
          </span>

          <h3 className="text-xl font-bold leading-snug">
            Why Growing Businesses Choose Our Studio
          </h3>

          <ul className="space-y-3.5 pt-2">
            {agencyPillars.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-xs text-gray-300 leading-relaxed"
              >
                <span className="w-5 h-5 rounded-full bg-[#d91b5c] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={12} strokeWidth={3} />
                </span>

                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ========================================= */}
      {/* 3. AGENCY STATS */}
      {/* ========================================= */}

      <section className="bg-[#f5f5f5] border border-gray-200 rounded-xl p-8 sm:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

        <div>
          <p className="text-3xl font-bold text-[#111111]">
            2000+
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Custom Logos Designed
          </p>
        </div>

        <div>
          <p className="text-3xl font-bold text-[#d91b5c]">
            1500+
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Social Brands Managed
          </p>
        </div>

        <div>
          <p className="text-3xl font-bold text-[#111111]">
            3.5x
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Avg. Engagement Boost
          </p>
        </div>

        <div>
          <p className="text-3xl font-bold text-[#d91b5c]">
            100%
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Original Creative Work
          </p>
        </div>

      </section>

      {/* ========================================= */}
      {/* 4. BRANDING & SOCIAL MEDIA SHOWCASE */}
      {/* UPDATED LOCAL VIORA BEAUTY MOCKUP */}
      {/* ========================================= */}

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center py-4">

        {/* Left Side Content */}

        <div className="space-y-5">

          <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c]">
            Creative Design. Strategic Marketing.
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] leading-tight">
            Build a Brand That Stands Out.

            <span className="block text-[#d91b5c] mt-1">
              Grow a Presence That Converts.
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Your brand deserves more than just a beautiful logo or a
            few social media posts. It deserves a powerful visual
            identity and a strategic digital presence that connects
            with the right audience.
          </p>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            At Single Source Marketing, we combine creative logo
            design, professional branding, and results-driven social
            media marketing to help businesses build recognition,
            strengthen credibility, and achieve sustainable growth.
          </p>

          {/* Service Highlights */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 pt-3">
            {mockupHighlights.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5"
              >
                <span className="w-6 h-6 rounded-full bg-[#d91b5c]/10 text-[#d91b5c] flex items-center justify-center shrink-0">
                  <Check size={14} strokeWidth={3} />
                </span>

                <span className="text-xs sm:text-sm font-medium text-[#111111]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}

          <div className="flex flex-wrap gap-3 pt-4">
            <Link
              to="/services"
              className="bg-[#d91b5c] hover:bg-[#111111] text-white text-xs font-bold px-6 py-3.5 rounded transition-colors duration-300"
            >
              Explore Our Services &gt;
            </Link>

            <Link
              to="/work"
              className="border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-xs font-bold px-6 py-3.5 rounded transition-colors duration-300"
            >
              View Our Work
            </Link>
          </div>

        </div>

        {/* Right Side Local Mockup Image */}

        <div className="relative group w-full">

          {/* Decorative Pink Background */}

          <div className="absolute -inset-2 bg-[#d91b5c]/5 rounded-2xl" />

          {/* Image Container */}

          <div className="relative overflow-hidden rounded-xl border border-[#d91b5c]/10 bg-[#fce8ef] shadow-sm">

            <img
              src="/branding-social-media-mockup.webp"
              alt="Viora Beauty logo design, brand identity and social media marketing mockup"
              loading="lazy"
              className="w-full h-auto block object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {/* Bottom Branding Label */}

            <div className="relative bg-white p-4 sm:p-5 flex items-center gap-3 border-t border-gray-100">

              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#d91b5c] text-white flex items-center justify-center shrink-0">
                <PenTool size={19} />
              </div>

              <div>
                <h3 className="text-xs sm:text-sm font-bold text-[#111111]">
                  Branding Meets Digital Growth
                </h3>

                <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
                  Logo Design • Social Media • Creative Strategy
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ========================================= */}
      {/* 5. OUR CREATIVE PROCESS */}
      {/* ========================================= */}

      <section>
        <div className="text-center max-w-2xl mx-auto mb-12">

          <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c]">
            Our Creative Process
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-2">
            How We Take Your Brand From Idea To Authority
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            A clear, structured four-stage workflow designed to remove
            guesswork and deliver measurable momentum.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.step}
                className="border border-gray-200 rounded-xl bg-white p-6 flex flex-col justify-between shadow-sm"
              >
                <div>

                  <div className="flex items-center justify-between mb-5">

                    <div className="w-10 h-10 rounded-lg bg-[#111111] text-white flex items-center justify-center">
                      <Icon size={18} />
                    </div>

                    <span className="text-2xl font-extrabold text-gray-200">
                      {item.step}
                    </span>

                  </div>

                  <h3 className="text-base font-bold text-[#111111] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.text}
                  </p>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================= */}
      {/* 6. INDUSTRIES WE HELP GROW */}
      {/* ========================================= */}

      <section>

        <div className="text-center max-w-2xl mx-auto mb-12">

          <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c]">
            Who We Build For
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-2">
            Industries We Help Stand Out &amp; Scale
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            Every industry speaks a different visual language. We
            tailor our logo craft and social campaigns to your exact
            market.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => {
            const Icon = ind.icon;

            return (
              <div
                key={ind.title}
                className="border border-gray-200 rounded-xl bg-[#fafafa] p-6 hover:border-[#111111] transition-colors duration-300"
              >

                <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center mb-4">
                  <Icon size={18} />
                </div>

                <h3 className="text-base font-bold text-[#111111]">
                  {ind.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed mt-2">
                  {ind.desc}
                </p>

              </div>
            );
          })}
        </div>

      </section>

      {/* ========================================= */}
      {/* 7. COMPARISON SECTION */}
      {/* ========================================= */}

      <section>

        <div className="text-center max-w-2xl mx-auto mb-10">

          <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c]">
            The Difference
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-2">
            Why One Unified Studio Beats Disconnected Freelancers
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Traditional Freelancers */}

          <div className="border border-gray-200 rounded-xl bg-white p-8">

            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
              The Old Way
            </span>

            <h3 className="text-xl font-bold text-[#111111] mt-1 mb-5">
              Disconnected Freelancers
            </h3>

            <ul className="space-y-3.5">
              {oldWayPoints.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-xs sm:text-sm text-gray-600"
                >

                  <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X size={12} strokeWidth={3} />
                  </span>

                  <span>{pt}</span>

                </li>
              ))}
            </ul>

          </div>

          {/* Single Source Marketing */}

          <div className="rounded-xl bg-[#111111] text-white p-8 border-2 border-[#d91b5c]">

            <span className="text-[11px] font-bold uppercase tracking-widest text-[#d91b5c]">
              The Smart Way
            </span>

            <h3 className="text-xl font-bold text-white mt-1 mb-5">
              Single Source Marketing Studio
            </h3>

            <ul className="space-y-3.5">
              {studioWayPoints.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-xs sm:text-sm text-gray-200"
                >

                  <span className="w-5 h-5 rounded-full bg-[#d91b5c] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} strokeWidth={3} />
                  </span>

                  <span>{pt}</span>

                </li>
              ))}
            </ul>

          </div>

        </div>

      </section>

      {/* ========================================= */}
      {/* 8. CLIENT TESTIMONIALS (6 Cards) */}
      {/* ========================================= */}

      <section>

        <div className="text-center max-w-2xl mx-auto mb-10">

          <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c]">
            Client Feedback
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-2">
            Trusted By Founders &amp; Marketing Leaders
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="border border-gray-200 rounded-xl bg-white shadow-sm p-6 flex flex-col justify-between"
            >

              <div>

                <div className="flex items-center gap-1 text-[#d91b5c] mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      fill="#d91b5c"
                    />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

              </div>

              <div className="mt-6 pt-4 border-t border-gray-100">

                <p className="text-xs font-bold text-[#111111]">
                  {t.author}
                </p>

                <p className="text-[11px] text-gray-500">
                  {t.role}
                </p>

              </div>

            </div>
          ))}
        </div>

      </section>

      {/* ========================================= */}
      {/* 9. BRAND MANIFESTO */}
      {/* ========================================= */}

      <section className="border-t border-b border-gray-200 py-14 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

        <div className="md:col-span-2">

          <p className="text-xs font-bold uppercase tracking-widest text-[#d91b5c] mb-2">
            Our Creative Belief
          </p>

          <blockquote className="text-xl sm:text-2xl font-bold text-[#111111] leading-snug">
            &ldquo;Great design earns attention in one second. Smart
            social marketing turns that attention into long-term
            revenue.&rdquo;
          </blockquote>

        </div>

        <div className="bg-[#fafafa] border border-gray-200 rounded-xl p-6">

          <p className="text-xs text-gray-600 leading-relaxed">
            Whether you are launching day one or scaling an
            established brand, our team focuses on clarity, craft,
            and real business outcomes.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-4 text-xs font-bold text-[#d91b5c] hover:underline"
          >
            Schedule A Strategy Call &gt;
          </Link>

        </div>

      </section>

      {/* ========================================= */}
      {/* 10. BOTTOM CTA SECTION */}
      {/* ========================================= */}

      <section className="bg-[#111111] text-white rounded-xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">

        <div>

          <h2 className="text-2xl sm:text-3xl font-bold">
            Ready to Upgrade Your Logo &amp; Social Media?
          </h2>

          <p className="text-xs sm:text-sm text-gray-300 mt-2">
            Let&apos;s build a recognizable brand and a social
            presence that brings consistent clients.
          </p>

        </div>

        <Link
          to="/contact"
          className="bg-[#d91b5c] hover:bg-white hover:text-[#111111] text-white text-xs font-bold px-7 py-3.5 rounded shrink-0 transition-colors duration-300"
        >
          Start Your Project
        </Link>

      </section>

    </div>
  );
}