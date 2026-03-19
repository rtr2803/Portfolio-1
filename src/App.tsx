import {
  type ChangeEvent,
  type FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "./utils/cn";

/* ─── Scroll Reveal Hook ─── */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 },
    );

    const elements = document.querySelectorAll(".reveal, .reveal-scale, .reveal-deploy");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

type ServiceIconName = "cube" | "sparkles" | "code" | "brand";

type Service = {
  title: string;
  description: string;
  bullets: string[];
  icon: ServiceIconName;
  featured?: boolean;
};

type Project = {
  category: string;
  title: string;
  summary: string;
  results: string[];
  stack: string[];
  image?: string;
};

type Testimonial = {
  company: string;
  author: string;
  role: string;
  quote: string;
  shortQuote: string;
  initials: string;
  image?: string;
};

type FormState = {
  name: string;
  email: string;
  description: string;
};

type SectionId = "hero" | "about" | "services" | "work" | "testimonials" | "contact";

const navLinks: { label: string; href: string; section: SectionId }[] = [
  { label: "About", href: "#about", section: "about" },
  { label: "Services", href: "#services", section: "services" },
  { label: "Work", href: "#work", section: "work" },
  { label: "Testimonials", href: "#testimonials", section: "testimonials" },
];

const expertiseLevels = [
  { label: "UI/UX Design", value: 97 },
  { label: "3D & WebGL", value: 88 },
  { label: "Frontend Dev", value: 92 },
  { label: "Motion Design", value: 85 },
  { label: "Brand Identity", value: 90 },
] as const;

const metrics = [
  { value: "17+", label: "Projects shipped" },
  { value: "4yr", label: "Years of craft" },
  { value: "9+", label: "Happy clients" },
] as const;

const services: Service[] = [
  {
    title: "3D Web Experiences",
    description:
      "Immersive WebGL environments, Three.js scenes, and interactive 3D interfaces that make visitors stop scrolling.",
    bullets: [
      "Custom WebGL shaders",
      "3D product configurators",
      "Interactive data viz",
      "Performance optimized",
    ],
    icon: "cube",
  },
  {
    title: "Luxury UI Design",
    description:
      "High-fidelity Figma systems built for premium brands. Every interaction crafted to communicate exclusivity.",
    bullets: [
      "Design system",
      "Prototype",
      "Component library",
      "Motion specs",
    ],
    icon: "sparkles",
    featured: true,
  },
  {
    title: "Frontend Engineering",
    description:
      "React/Next.js applications with pixel-perfect implementation, 60fps animations, and production-grade code.",
    bullets: [
      "React/Next.js",
      "GSAP animations",
      "TypeScript",
      "CI/CD setup",
    ],
    icon: "code",
  },
  {
    title: "Brand Identity",
    description:
      "Visual identity systems for ambitious brands — logo, typography, color, and digital guidelines.",
    bullets: [
      "Logo design",
      "Brand guidelines",
      "Digital assets",
      "Print-ready files",
    ],
    icon: "brand",
  },
];

const projects: Project[] = [
  {
    category: "Featured Case Study / Fintech",
    title: "MMT Hedge",
    summary:
      "A sophisticated institutional-grade trading platform designed to signal authority through precise geometry and motion-led storytelling.",
    results: ["+43% Conversion", "-31% Bounce Rate", "Institutional Positioning"],
    stack: ["Strategy", "UX Design", "Frontend", "Engine"],
    image: "/images/mmt_hq.png",
  },
  {
    category: "Education",
    title: "Signature Beauty Academy",
    summary:
      "A premium editorial experience for a leading beauty institution, bridging the gap between artistic luxury and digital conversion.",
    results: ["Enhanced Prestige", "Seamless Enrollment", "Editorial Design"],
    stack: ["Branding", "Figma", "React", "Architecture"],
    image: "/images/signature_beauty_hq.png",
  },
  {
    category: "Featured Case Study / Trade",
    title: "OMP Trading Suite",
    summary:
      "Elevating institutional credibility with a comprehensive digital suite designed for fluid mobile execution and elite market authority.",
    results: ["Market Authority", "Fluid Mobile UX", "Scalable System"],
    stack: ["Strategic UX", "Editorial UI", "Engineering", "Scale"],
    image: "/images/omp_hq.png",
  },
];

const testimonials: Testimonial[] = [
  {
    company: "MMT Hedge",
    author: "Abdurahman Benjelloun",
    role: "CEO",
    quote:
      "Riyad didn't just build us a website — he built us a competitive advantage. Our conversion rate jumped 43% in the first month. Clients call our site before they call us.",
    shortQuote: "Riyad built us a website — and a competitive advantage.",
    initials: "MH",
    image: "/images/mmt_logo.png",
  },
  {
    company: "Signature Beauty",
    author: "Malika El Hassouni",
    role: "Founder",
    quote:
      "The website feels premium, intuitive, and unmistakably ours. Every detail communicates quality and elevates our educational standards.",
    shortQuote: "The website feels premium, intuitive, and unmistakably ours.",
    initials: "SB",
    image: "/images/signature_beauty_logo.png",
  },
  {
    company: "OMP Trade",
    author: "Tariq Al-Rashid",
    role: "Managing Director",
    quote:
      "I've worked with numerous designers over the years. Riyad is in a different league — merging business strategy with flawless technical execution.",
    shortQuote: "Business thinking and technical discipline in one package.",
    initials: "OT",
    image: "/images/omp_logo.png",
  },
];

const initialFormState: FormState = {
  name: "",
  email: "",
  description: "",
};

function seeded(index: number) {
  return Math.abs(Math.sin(index * 999.91) * 10000) % 1;
}

/* ─── Scroll-spy hook ─── */
function useActiveSection(sectionIds: SectionId[]): SectionId {
  const [active, setActive] = useState<SectionId>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as SectionId);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
}

/* ─── Icons ─── */

function LogoMark() {
  return (
    <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-violet-400/30 bg-[linear-gradient(180deg,rgba(60,33,108,0.95),rgba(19,10,33,0.92))] shadow-[0_0_28px_rgba(142,84,255,0.25)]">
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3e8ff" />
            <stop offset="45%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <path
          d="M11 10h11l6 7-5 5-7-8-5 5V10Zm26 0v11l-7 6-5-5 8-7h-8V10h12ZM11 38V26l7-6 5 5-8 7h8v6H11Zm26 0H26l-6-7 5-5 7 8 5-5v9Z"
          fill="url(#logo-gradient)"
          opacity="0.95"
        />
        <path d="M13 13 35 35" stroke="#f8f5ff" strokeWidth="2" strokeOpacity="0.32" />
      </svg>
    </div>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m13 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M10 11H6.75A2.75 2.75 0 0 1 9.5 8.25V6A5 5 0 0 0 4.5 11v7H10v-7Zm9 0h-3.25a2.75 2.75 0 0 1 2.75-2.75V6a5 5 0 0 0-5 5v7H19v-7Z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const common = "h-6 w-6 text-violet-300";

  switch (name) {
    case "cube":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M12 12 4 7.5" />
          <path d="M12 12l8-4.5" />
          <path d="M12 12v9" />
        </svg>
      );
    case "sparkles":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m12 3 1.1 3.4L16.5 7.5 13.1 8.6 12 12l-1.1-3.4L7.5 7.5l3.4-1.1L12 3Z" />
          <path d="m18 12 .7 2.3L21 15l-2.3.7L18 18l-.7-2.3L15 15l2.3-.7L18 12Z" />
          <path d="m6 13 .8 2.1L9 16l-2.2.9L6 19l-.8-2.1L3 16l2.2-.9L6 13Z" />
        </svg>
      );
    case "code":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m8 8-4 4 4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m16 8 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m14 4-4 16" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "brand":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M11 18h2" strokeLinecap="round" />
        </svg>
      );
  }
}

function SectionEyebrow({ children, centered = false }: { children: string; centered?: boolean }) {
  return (
    <div className={cn("eyebrow", centered ? "eyebrow-center" : "eyebrow-start")}>
      <span>{children}</span>
    </div>
  );
}


/* ─── Main App ─── */

export default function App() {
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const sectionIdsRef = useRef<SectionId[]>(["hero", "about", "services", "work", "testimonials", "contact"]);

  useReveal();
  const activeSection = useActiveSection(sectionIdsRef.current);
  const activeTestimonial = testimonials[activeTestimonialIndex];

  const stars = useMemo(
    () =>
      Array.from({ length: 80 }, (_, index) => ({
        id: index,
        top: seeded(index + 1) * 100,
        left: seeded(index + 11) * 100,
        size: seeded(index + 21) * 2.3 + 0.7,
        opacity: seeded(index + 31) * 0.75 + 0.2,
        duration: `${seeded(index + 41) * 8 + 5}s`,
        delay: `${-seeded(index + 51) * 10}s`,
      })),
    [],
  );

  const isNavActive = useCallback(
    (section: SectionId) => {
      return activeSection === section;
    },
    [activeSection],
  );

  const handleFieldChange =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setFormState((current) => ({
        ...current,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // NOTE: For Vercel deployment, we recommend using a service like Formspree (https://formspree.io/)
    // Replace 'YOUR_FORM_ID' with your actual Formspree ID to receive email notifications.
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/xdawyqdy";
    
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          _subject: `New Project Inquiry from ${formState.name}`,
          _to: "koncept.morocco@gmail.com"
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormState(initialFormState);
      } else {
        // Fallback to mailto if service is not setup
        window.location.href = `mailto:koncept.morocco@gmail.com?subject=New Project Inquiry&body=${encodeURIComponent(formState.description)}`;
        setSubmitted(true);
      }
    } catch (err) {
      // Fallback to mailto on network error
      window.location.href = `mailto:koncept.morocco@gmail.com?subject=New Project Inquiry&body=${encodeURIComponent(formState.description)}`;
      setSubmitted(true);
    }
  };

  return (
    <div id="top" className="relative isolate overflow-x-hidden bg-[#05050a] text-white">
      {/* ─── Background layers ─── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div className="bg-noise absolute inset-0 opacity-40" />
        {/* Autonomous glow orbs */}
        <div className="hero-glow absolute left-[-8rem] top-[15rem] h-[26rem] w-[26rem] rounded-full glow-drift-1" />
        <div className="hero-glow absolute right-[-6rem] top-[58rem] h-[24rem] w-[24rem] rounded-full opacity-70 glow-drift-2" />
        <div className="hero-glow absolute bottom-[-8rem] left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full opacity-75 glow-drift-3" />

        {stars.map((star) => (
          <span
            key={star.id}
            className="star"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* ─── Back-to-top ─── */}
      <a
        href="#top"
        className="fixed bottom-4 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/55 text-violet-100 shadow-[0_16px_36px_rgba(0,0,0,0.35)] backdrop-blur md:bottom-6 md:left-6"
        aria-label="Back to top"
      >
        <BoltIcon className="h-4 w-4" />
      </a>

      {/* ─── Scroll indicator ─── */}
      <div className="fixed right-3 top-1/3 z-40 hidden h-56 w-[3px] overflow-hidden rounded-full bg-white/8 md:block">
        <div className="h-24 w-full rounded-full bg-gradient-to-b from-violet-300 via-violet-500 to-violet-700 shadow-[0_0_28px_rgba(168,85,247,0.55)]" />
      </div>

      {/* ─── Header / Nav with active tabs ─── */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto max-w-[1500px] px-4 pt-4 md:px-8 md:pt-6">
          <nav className="mx-auto flex w-full max-w-[980px] items-center justify-between gap-6 rounded-full panel nav-glass px-4 py-3 md:px-6">
            <a href="#top" className="flex items-center gap-3 text-sm font-semibold tracking-tight text-white">
              <LogoMark />
              <span className="text-base md:text-xl">Riyad Tahar Rih</span>
            </a>

            <div className="hidden items-center gap-1 text-sm font-medium lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "nav-tab relative rounded-full px-4 py-2 transition-all duration-300",
                    isNavActive(link.section)
                      ? "text-white bg-violet-500/15 shadow-[inset_0_0_12px_rgba(168,85,247,0.15)]"
                      : "text-zinc-400 hover:text-white hover:bg-white/5",
                  )}
                >
                  {isNavActive(link.section) && (
                    <span className="absolute bottom-0 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(168,85,247,0.7)]" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>

            <a href="#contact" className="button-primary px-5 py-3 text-sm md:px-7 md:text-base">
              Hire Me
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        {/* ─── Hero ─── */}
        <section id="hero" className="relative pt-24 reveal overflow-hidden">
          <div className="mx-auto max-w-[1500px] px-6 pb-18 pt-10 md:px-10 md:pt-14 lg:pb-28">
            <div className="relative overflow-hidden rounded-[2.25rem] px-2 pt-10 md:px-4 lg:px-8">
              {/* 3D elements */}
              <div className="pointer-events-none absolute inset-0 hidden md:block opacity-40">
                {/* ... existing 3D elements ... */}
                <div className="absolute left-[28%] top-[8%]">
                  <div className="wireframe auto-float-1 pulse-glow h-[180px] w-[180px] text-violet-400/90">
                    <svg viewBox="0 0 200 200" className="h-full w-full">
                      <defs>
                        <linearGradient id="wireframe-gradient" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#d8b4fe" />
                          <stop offset="100%" stopColor="#7c3aed" />
                        </linearGradient>
                      </defs>
                      <g fill="none" stroke="url(#wireframe-gradient)" strokeWidth="2">
                        <path d="M96 16 154 53l23 70-50 50-74 11-34-54 28-76 49-38Z" />
                        <path d="M96 16 72 79m24-63 49 37m-98 1 25 25m73-26-1 55m33 15-53-14m-72 75 20-55m54 44-2-65m-51-29 53 16m-78 39 76-10m-19 64-55-54m128-5-76 10m0 0-55-54m53-16 77 26" />
                      </g>
                    </svg>
                  </div>
                </div>
                <div className="absolute left-[42%] top-[24%]"><div className="orb auto-float-2" /></div>
                <div className="absolute right-[18%] top-[28%]"><div className="ring-shape auto-float-3" /></div>
                <div className="absolute left-[36%] top-[56%]"><div className="ring-shape auto-float-4 w-[180px] opacity-70" /></div>
                <div className="absolute bottom-[7%] left-[48%]"><div className="depth-cube auto-float-5 opacity-70" /></div>
              </div>

              <div className="grid items-end gap-14 xl:grid-cols-[1.08fr_0.92fr] xl:gap-10">
                <div className="relative pt-12 md:pt-20 xl:pt-28 reveal delay-100">
                  <SectionEyebrow>Strategic Designer & Creative Technologist</SectionEyebrow>

                  <div className="mt-8 max-w-[880px]">
                    <h1 className="font-serif text-[clamp(4.35rem,11.5vw,10.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.05em] text-white">
                      RIYAD
                      <br />
                      <span className="text-accent-gradient">TAHAR</span>
                      <br />
                      <span className="text-accent-gradient italic">RIH</span>
                    </h1>
                  </div>

                  <p className="mt-8 max-w-[640px] text-balance text-lg leading-relaxed text-zinc-400 md:text-xl reveal delay-200 font-light">
                    Designing the future of digital prestige. I partner with ambitious brand-builders to craft high-conviction products through immersive 3D, technical precision, and elite aesthetics.
                  </p>

                  <div className="mt-10 flex flex-wrap items-center gap-4 reveal delay-300">
                    <a href="#work" className="button-primary">
                      View Selected Work
                      <ArrowRightIcon className="h-4 w-4" />
                    </a>
                    <a href="#about" className="button-secondary">
                      About the Craft
                    </a>
                  </div>
                </div>

                <div className="relative flex min-h-[640px] items-end justify-end pb-6 xl:min-h-[720px] reveal-scale delay-400">
                  <div className="absolute right-0 top-6 hidden md:flex">
                    <div className="badge-pill">
                      <span className="dot-live" />
                      Ready for next challenge
                    </div>
                  </div>

                  <div className="panel panel-glow card-hover relative w-full max-w-[620px] rounded-[2rem] p-8 md:p-10">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.38em] text-violet-300">Core Philosophy</p>
                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">Digital excellence through motion and depth.</h2>
                      </div>
                    </div>

                    <p className="mt-6 max-w-[32rem] text-base leading-8 text-zinc-400 md:text-lg">
                      Every interaction is an opportunity to build trust. I translate complex brand ambitions into immersive, high-performance interfaces.
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      {[
                        "Bespoke Product Design",
                        "High-Performance Frontend",
                        "Motion & Interaction",
                        "Strategic Brand Narrative",
                      ].map((item) => (
                        <div key={item} className="rounded-2xl border border-white/6 bg-white/[0.02] px-4 py-4 text-sm font-medium text-zinc-300">
                          {item}
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 section-divider" />

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                      {metrics.map((metric) => (
                        <div key={metric.label} className="rounded-[1.4rem] border border-violet-400/14 bg-black/20 px-5 py-5">
                          <p className="text-4xl font-bold tracking-tight text-white">{metric.value}</p>
                          <p className="mt-2 text-xs uppercase tracking-[0.28em] text-zinc-500">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── About ─── */}
        <section id="about" className="relative py-20 md:py-28 reveal">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10">
            <SectionEyebrow>The Architect</SectionEyebrow>

            <div className="mt-8 max-w-[900px] reveal-scale">
              <h2 className="font-serif text-[clamp(3.8rem,9vw,6.8rem)] font-bold tracking-tight text-white leading-tight">
                Engineering
                <br />
                <span className="text-accent-gradient italic">Premium Excellence.</span>
              </h2>
            </div>

            <div className="mt-14 grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-8 reveal delay-100">
                <div className="panel card-hover rounded-[2rem] p-8 md:p-10">
                  <p className="max-w-[36rem] text-lg leading-[1.8] text-zinc-300 md:text-xl md:leading-[1.65]">
                    I'm Riyad Tahar Rih — specializing in high-end digital environments that bridge the gap between imagination and technical reality. My work lives
                    at the intersection of <span className="text-violet-300">immersive 3D</span>, <span className="text-violet-300">precision engineering</span>, and
                    <span className="text-violet-300"> strategic brand systems</span>.
                  </p>
                  <p className="mt-8 max-w-[34rem] text-base leading-8 text-zinc-500">
                    Partnering with ambitious founders and global brands to build digital legacies that stand the test of time.
                  </p>
                </div>
              </div>

              <div className="space-y-8 reveal delay-200">
                <div className="panel card-hover rounded-[2rem] p-8 md:p-10">
                  <p className="text-xs uppercase tracking-[0.4em] text-violet-300">Precision Metrics</p>
                  <div className="mt-10 space-y-7">
                    {expertiseLevels.map((item) => (
                      <div key={item.label}>
                        <div className="mb-3 flex items-center justify-between gap-4 text-base text-zinc-300">
                          <span>{item.label}</span>
                          <span className="text-sm font-medium tracking-wide text-violet-300">{item.value}%</span>
                        </div>
                        <div className="skill-track" style={{ ["--skill" as string]: `${item.value}%` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Services ─── */}
        <section id="services" className="relative py-20 md:py-28 reveal">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10">
            <SectionEyebrow centered>Bespoke Offerings</SectionEyebrow>

            <div className="mx-auto mt-8 max-w-[1100px] text-center reveal-scale">
              <h2 className="font-serif text-[clamp(3.4rem,8vw,6.4rem)] font-bold tracking-tight text-white leading-tight">
                Services designed for
                <br />
                <span className="text-accent-gradient italic">exceptional outcomes.</span>
              </h2>
              <p className="mx-auto mt-7 max-w-[760px] text-balance text-lg leading-8 text-zinc-400 md:text-xl">
                I don't deliver templates. I build bespoke digital systems that serve as a foundation for your brand's growth and authority.
              </p>
            </div>

            <div className="mt-16 grid gap-6 xl:grid-cols-2">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={cn(
                    "panel card-hover relative rounded-[2.5rem] p-8 md:p-12 reveal-scale transition-all duration-500",
                    service.featured ? "panel-glow ring-1 ring-violet-500/20" : "border-white/5",
                    index === 0 ? "delay-100" : index === 1 ? "delay-200" : index === 2 ? "delay-300" : "delay-400"
                  )}
                >
                  {service.featured ? (
                    <div className="absolute right-5 top-5 rounded-full bg-violet-600 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-white">
                      Featured
                    </div>
                  ) : null}

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10">
                    <ServiceIcon name={service.icon} />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white">{service.title}</h3>
                  <p className="mt-4 max-w-[34rem] text-base leading-7 text-zinc-400">{service.description}</p>

                  <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(168,85,247,0.85)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 section-divider" />

                  <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-base font-medium text-zinc-400 transition hover:text-white">
                    Start a project
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>

            <div className="panel card-hover mt-10 flex flex-col items-start justify-between gap-6 rounded-[2rem] p-8 md:flex-row md:items-center md:p-10">
              <div>
                <p className="text-xs uppercase tracking-[0.36em] text-violet-300">Custom project</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">Something unique in mind?</h3>
                <p className="mt-2 text-base text-zinc-400">Let's talk scope, timeline, and budget — no commitment required.</p>
              </div>
              <a href="#contact" className="button-primary min-w-[260px] justify-center text-lg">
                Start a Conversation
                <ArrowRightIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>

        {/* ─── Work / Projects ─── */}
        <section id="work" className="relative py-20 md:py-28 reveal">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10">
            <SectionEyebrow>Selected Work</SectionEyebrow>

            <div className="mt-8 max-w-[980px] reveal-scale">
              <h2 className="font-serif text-[clamp(3.5rem,8vw,6.7rem)] font-bold tracking-tight text-white leading-[1.1]">
                High-Conviction
                <br />
                <span className="text-accent-gradientitalic">Digital Craft.</span>
              </h2>
              <p className="mt-6 max-w-[760px] text-balance text-lg leading-8 text-zinc-400 md:text-xl">
                I build digital products that combine brand storytelling with technical performance. Explore these selected highlights.
              </p>
            </div>

            <div className="mt-16 space-y-12">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className={cn(
                    "panel card-hover grid gap-8 overflow-hidden rounded-[2.5rem] p-8 md:p-12 xl:grid-cols-[0.85fr_1.15fr] xl:items-center reveal-deploy",
                    index === 0 ? "panel-glow" : "",
                    `delay-${(index + 1) * 100}`
                  )}
                >
                  <div className="flex flex-col h-full justify-center">
                    <p className="text-xs uppercase tracking-[0.4em] text-violet-400/80 font-medium">{project.category}</p>
                    <h3 className="font-serif mt-6 text-3xl font-bold tracking-tight text-white md:text-5xl leading-tight">{project.title}</h3>
                    <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-zinc-400 font-light">{project.summary}</p>

                    <div className="mt-8 grid gap-3 sm:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
                      {project.results.map((result) => (
                        <div key={result} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-medium text-zinc-200 backdrop-blur-sm">
                          {result}
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      {project.stack.map((item) => (
                        <span key={item} className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-violet-300">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project preview */}
                  <div className="relative group aspect-[16/10] overflow-hidden rounded-[2.2rem] border border-white/10 bg-[#08080f] shadow-2xl">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {project.image ? (
                      <div className="h-full w-full">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                        />
                      </div>
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-violet-500/5">
                        <LogoMark />
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Testimonials ─── */}
        <section id="testimonials" className="relative py-20 md:py-28 reveal">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10">
            <SectionEyebrow centered>Global Recognition</SectionEyebrow>

            <div className="mx-auto mt-8 max-w-[1100px] text-center reveal-scale">
              <h2 className="font-serif text-[clamp(3rem,7.5vw,5.5rem)] font-bold tracking-tight text-white leading-tight">
                Results that define
                <br />
                <span className="text-accent-gradient italic">the industry standard.</span>
              </h2>
            </div>

            <div className="panel panel-glow mt-14 rounded-[2rem] p-6 md:p-10 reveal-scale delay-100">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-violet-300">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index} className="text-sm">★</span>
                  ))}
                  <span className="ml-2 text-[10px] uppercase tracking-[0.3em] text-violet-300">{activeTestimonial.company}</span>
                </div>
                <QuoteIcon className="h-8 w-8 text-violet-500/20" />
              </div>

              <p className="mt-6 max-w-[48rem] text-lg leading-[1.7] text-zinc-200 md:text-xl">
                "{activeTestimonial.quote}"
              </p>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-violet-400/20 bg-black/40 p-2 shadow-[0_0_24px_rgba(168,85,247,0.15)] overflow-hidden">
                  <img src={activeTestimonial.image} alt={activeTestimonial.company} className="max-w-full h-auto" />
                </div>
                <div>
                  <p className="text-base font-semibold text-white">{activeTestimonial.author}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.25em] text-zinc-500">
                    {activeTestimonial.role} · {activeTestimonial.company}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-3 reveal-scale delay-200">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.company}
                  type="button"
                  onClick={() => setActiveTestimonialIndex(index)}
                  className={cn(
                    "testimonial-thumb panel-soft text-left rounded-[1.5rem] p-4",
                    activeTestimonialIndex === index ? "panel-glow border border-violet-400/30" : "border border-violet-400/12",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/20 bg-black/40 p-1.5 overflow-hidden">
                      <img src={testimonial.image} alt={testimonial.company} className="max-w-full h-auto" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{testimonial.author}</p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.25em] text-zinc-500">{testimonial.company}</p>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs leading-6 text-zinc-400">{testimonial.shortQuote}</p>
                  {activeTestimonialIndex === index && (
                    <div className="mt-3 h-[2px] w-full rounded-full bg-gradient-to-r from-violet-500 to-violet-400 shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Contact ─── */}
        <section id="contact" className="relative py-20 md:py-28 reveal">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10">
            <SectionEyebrow centered>Direct Access</SectionEyebrow>

            <div className="relative mx-auto mt-8 max-w-[1180px] text-center reveal-scale">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/10" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/8" />
              <h2 className="font-serif text-[clamp(3.6rem,9.5vw,7.8rem)] font-bold tracking-tight text-white leading-tight">
                Ready to build
                <br />
                <span className="text-accent-gradient italic">something iconic?</span>
              </h2>
              <p className="mx-auto mt-6 max-w-[720px] text-balance text-lg leading-8 text-zinc-400 md:text-xl">
                I'm currently accepting new projects. Let's discuss how we can elevate your digital presence.
              </p>
            </div>

            <div className="panel panel-glow relative mx-auto mt-16 max-w-[980px] rounded-[2.2rem] p-8 md:p-12 reveal-scale delay-100">
              <div className="section-divider" />
              <p className="mt-6 text-center text-xs uppercase tracking-[0.42em] text-violet-300">Project inquiry</p>

              <form onSubmit={handleSubmit} className="mt-10 space-y-7">
                <div className="grid gap-6 md:grid-cols-2">
                  <label className="space-y-3">
                    <span className="block text-xs uppercase tracking-[0.28em] text-zinc-500">Full name *</span>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleFieldChange("name")}
                      className="field"
                      placeholder="Your name"
                    />
                  </label>

                  <label className="space-y-3">
                    <span className="block text-xs uppercase tracking-[0.28em] text-zinc-500">Email *</span>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleFieldChange("email")}
                      className="field"
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label className="space-y-3">
                  <span className="block text-xs uppercase tracking-[0.28em] text-zinc-500">Project Description *</span>
                  <textarea
                    required
                    value={formState.description}
                    onChange={handleFieldChange("description")}
                    className="field min-h-[160px] resize-none py-4"
                    placeholder="Tell me about your vision, goals, and any specific requirements..."
                  />
                </label>

                <div className="section-divider" />

                <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Response within 24h · no commitment required</p>
                    {submitted ? (
                      <p className="mt-3 text-sm text-violet-300">Thank you! Your inquiry has been sent. I will get back to you shortly.</p>
                    ) : null}
                  </div>

                  <button type="submit" className="button-primary min-w-[210px] justify-center text-lg">
                    Send Inquiry
                    <ArrowRightIcon className="h-5 w-5" />
                  </button>
                </div>
              </form>
            </div>

            <footer className="mt-12 flex flex-col items-center justify-center gap-4 pb-8 text-sm uppercase tracking-[0.22em] text-zinc-500 md:flex-row">
              <a href="mailto:koncept.morocco@gmail.com" className="inline-flex items-center gap-2 transition hover:text-white">
                <MailIcon className="h-4 w-4" />
                koncept.morocco@gmail.com
              </a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
