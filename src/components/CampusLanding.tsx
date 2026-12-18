import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  CheckCheck,
  ChevronRight,
  Code2,
  Coffee,
  GraduationCap,
  Home,
  LockKeyhole,
  Menu,
  MessageCircle,
  Package,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", id: "home" },
  { label: "Explore", id: "explore" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Features", id: "features" },
  { label: "About", id: "about" },
];
const categories = [
  {
    icon: BookOpen,
    name: "Academic Help",
    detail: "Find study partners, assignment help, and coding buddies.",
    section: "help",
    tone: "blue",
  },
  {
    icon: Trophy,
    name: "Sports & Activities",
    detail: "Find your next teammate. Get a game going.",
    section: "sports",
    tone: "teal",
  },
  {
    icon: Zap,
    name: "Quick Hustles",
    detail: "A little help with errands, deliveries, and everyday tasks.",
    section: "help",
    tone: "orange",
  },
  {
    icon: Coffee,
    name: "Social & Hangouts",
    detail: "Meet people, explore interests, and make new connections.",
    section: "hangouts",
    tone: "orange",
  },
  {
    icon: Code2,
    name: "Technical Help",
    detail: "Connect with students who can help with technical problems.",
    section: "hustles",
    tone: "blue",
  },
  {
    icon: Users,
    name: "Campus Community",
    detail: "Discover what’s happening around your college.",
    section: "events",
    tone: "teal",
  },
];
const examples = [
  {
    icon: Trophy,
    category: "Sports & Activities",
    title: "Need 3 more players for football.",
    detail: "Today · Sports Complex",
    initials: "AK",
    tone: "teal",
    action: "Find a teammate",
  },
  {
    icon: Package,
    category: "Campus Help",
    title: "Can someone collect my parcel?",
    detail: "Campus gate · Reward: ₹50",
    initials: "RS",
    tone: "orange",
    action: "Offer help",
  },
  {
    icon: BookOpen,
    category: "Academic Help",
    title: "Looking for someone to discuss a project.",
    detail: "Electrical Engineering · Study together",
    initials: "MP",
    tone: "blue",
    action: "Connect",
  },
  {
    icon: Coffee,
    category: "Hangouts & Plans",
    title: "Anyone up for coffee?",
    detail: "Campus Café · Take a little break",
    initials: "SJ",
    tone: "orange",
    action: "Join the plan",
  },
];
const steps = [
  [
    "Join your campus",
    "Sign up using your official college email and become part of your campus community.",
  ],
  [
    "Discover or post",
    "Find tasks, activities, and opportunities, or post something you need help with.",
  ],
  [
    "Make a connection",
    "Connect with another student and coordinate through private task-based chat.",
  ],
  [
    "Complete & grow",
    "Verify completion, exchange agreed rewards offline if applicable, and build your reputation.",
  ],
];

function JoinLink({ className, short = false }: { className?: string; short?: boolean }) {
  return (
    <Link to="/login" search={{ mode: "signup" }} className={cn("landing-button", className)}>
      {short ? "Join Campus Hustle" : "Join Campus Hustle — It’s Free"}
      <ArrowRight className="size-4 shrink-0" />
    </Link>
  );
}
function Brand() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
        <GraduationCap className="size-5" />
      </span>
      <span className="font-display text-lg font-bold tracking-tight">
        Campus<span className="text-primary"> Hustle</span>
      </span>
    </span>
  );
}
function ExampleCard({
  example,
  compact = false,
}: {
  example: (typeof examples)[number];
  compact?: boolean;
}) {
  const Icon = example.icon;
  return (
    <article className={cn("landing-example-card", compact && "landing-example-compact")}>
      <div className="flex items-center justify-between gap-2">
        <span className={cn("landing-category", `landing-tone-${example.tone}`)}>
          <Icon className="size-3.5" />
          {example.category}
        </span>
        <span className="text-[10px] text-muted-foreground">Example</span>
      </div>
      <h3 className="mt-3 text-sm font-semibold leading-relaxed">{example.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{example.detail}</p>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "grid size-7 place-items-center rounded-full text-[10px] font-bold",
              `landing-tone-${example.tone}`,
            )}
          >
            {example.initials}
          </span>
          <span className="text-[10px] text-muted-foreground">College student</span>
        </span>
        <span className="flex items-center gap-1 text-[10px] font-semibold text-primary">
          {example.action}
          <ChevronRight className="size-3" />
        </span>
      </div>
    </article>
  );
}
function ProductPreview({ hero = false }: { hero?: boolean }) {
  return (
    <div
      className={cn("landing-product", hero ? "landing-product-hero" : "landing-product-full")}
      aria-label={hero ? "Illustrative campus feed preview" : "Illustrative dashboard preview"}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <LockKeyhole className="size-3" />
          Your campus space
        </span>
        <span className="rounded-full bg-primary/10 px-2 py-1 text-[9px] font-semibold text-primary">
          Illustrative preview
        </span>
      </div>
      <div className={cn("flex", !hero && "min-h-[470px]")}>
        {!hero && (
          <aside className="hidden w-44 shrink-0 border-r border-border p-4 md:block">
            <Brand />
            <p className="mb-4 mt-8 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Your campus
            </p>
            {[
              { icon: Home, label: "Campus feed" },
              { icon: Plus, label: "Post a task" },
              { icon: MessageCircle, label: "Chats" },
              { icon: Users, label: "Profile" },
            ].map(({ icon: Icon, label }, i) => (
              <div
                key={label}
                className={cn(
                  "mb-2 flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs",
                  i === 0 ? "bg-primary/10 font-semibold text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="size-4" />
                {label}
              </div>
            ))}
            <div className="mt-12 rounded-xl bg-secondary p-3 text-xs leading-relaxed">
              <ShieldCheck className="mb-2 size-5 text-primary" />
              One campus.
              <br />A little more connected.
            </div>
          </aside>
        )}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] text-muted-foreground">ONE CAMPUS. ENDLESS CONNECTIONS.</p>
              <p className="mt-1 font-display text-lg font-bold">What’s happening on campus?</p>
            </div>
            <Bell className="size-4 shrink-0 text-muted-foreground" />
          </div>
          {!hero && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs text-muted-foreground">
              <Search className="size-3.5" />
              Search your campus
            </div>
          )}
          <div className="my-4 flex flex-wrap gap-1.5 text-[10px] font-semibold">
            <span className="rounded-full bg-primary px-3 py-1.5 text-primary-foreground">
              For you
            </span>
            {["Help & Tasks", "Sports", "Hangouts"].map((label) => (
              <span
                key={label}
                className="rounded-full bg-secondary px-3 py-1.5 text-muted-foreground"
              >
                {label}
              </span>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {examples.slice(0, hero ? 2 : 4).map((example) => (
              <ExampleCard key={example.title} example={example} compact={hero} />
            ))}
          </div>
          {!hero && (
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-secondary p-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Users className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold">Find your people</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  Study buddies. Teammates. Your next campus connection.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export function CampusLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const sections = document.querySelectorAll<HTMLElement>("[data-landing-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  return (
    <div className="campus-landing" data-testid={ready ? "landing-ready" : "landing-loading"}>
      <a className="landing-skip" href="#main-content">
        Skip to content
      </a>
      <header className="landing-header">
        <div className="landing-container flex min-h-20 items-center justify-between gap-3">
          <Link to="/welcome" aria-label="Campus Hustle welcome">
            <Brand />
          </Link>
          <nav aria-label="Landing navigation" className="hidden items-center gap-6 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className={cn(
                  "text-xs font-semibold transition-colors hover:text-primary",
                  active === item.id ? "text-primary" : "text-muted-foreground",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <ThemeToggle />
            <Link
              to="/login"
              search={{ mode: "signin" }}
              className="hidden text-sm font-semibold sm:block"
            >
              Log In
            </Link>
            <JoinLink short className="hidden !min-h-10 !px-4 !text-xs lg:inline-flex" />
            <button
              type="button"
              className="grid size-10 place-items-center rounded-lg border border-border xl:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="landing-mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="landing-mobile-menu"
            aria-label="Mobile landing navigation"
            className="landing-mobile-menu landing-container border-t border-border pb-5 xl:hidden"
          >
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={active === item.id ? "location" : undefined}
                className="block py-3 text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/login"
              search={{ mode: "signin" }}
              className="block py-3 text-sm font-semibold"
            >
              Log In
            </Link>
            <JoinLink className="w-full" />
          </nav>
        )}
      </header>
      <main id="main-content">
        <section id="home" data-landing-section className="landing-hero">
          <div className="landing-container grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:py-24">
            <div className="landing-reveal">
              <span className="landing-eyebrow">
                <span className="size-1.5 rounded-full bg-community" />
                YOUR CAMPUS, A LITTLE MORE CONNECTED
              </span>
              <h1 className="mt-7 font-display text-[clamp(3.25rem,6vw,5.4rem)] font-bold leading-[1.04] tracking-[-0.06em]">
                Your Campus.
                <br />
                Your People.
                <br />
                <span className="landing-gradient-text">Your Hustle.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Need a helping hand, a football partner, a study buddy, or someone to grab coffee
                with? Connect with verified students around you and make campus life more exciting.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:items-start">
                <JoinLink />
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold sm:justify-start"
                >
                  Explore How It Works <ArrowDown className="size-4" />
                </a>
              </div>
              <p className="mt-5 text-xs text-muted-foreground">
                Free forever. No subscriptions. No ads.
              </p>
              <div className="mt-8 flex items-center gap-2.5 border-t border-border pt-6">
                <span className="grid size-8 place-items-center rounded-full bg-community/10 text-community">
                  <ShieldCheck className="size-4" />
                </span>
                <p className="text-xs font-medium text-muted-foreground">
                  Built for students. Powered by community.
                </p>
              </div>
            </div>
            <div className="landing-hero-composition">
              <div className="landing-orbit landing-orbit-one" aria-hidden="true" />
              <div className="landing-orbit landing-orbit-two" aria-hidden="true" />
              <div className="landing-float-label">
                <Trophy className="size-4 text-community" />
                <span>Find your next teammate.</span>
                <Sparkles className="size-3 text-energy" />
              </div>
              <ProductPreview hero />
              <div className="landing-notification">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-community/10 text-community">
                  <MessageCircle className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold">A connection starts with a hello.</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Example · Chat opens after acceptance
                  </p>
                </div>
                <CheckCheck className="size-4 shrink-0 text-community" />
              </div>
            </div>
          </div>
          <div className="landing-container">
            <div className="landing-hero-strip">
              {[
                "Verified college emails",
                "Your own campus community",
                "100% free for students",
              ].map((text) => (
                <span
                  key={text}
                  className="flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground"
                >
                  <Check className="size-4 text-community" />
                  {text}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section id="explore" data-landing-section className="landing-section landing-container">
          <div className="landing-section-heading">
            <div>
              <p className="landing-kicker">A CAMPUS FULL OF POSSIBILITIES</p>
              <h2>Campus life is better together.</h2>
              <p>Whatever you need, there’s probably someone around campus who can help.</p>
            </div>
            <Link to="/" className="landing-text-link">
              Explore your campus <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ icon: Icon, name, detail, section, tone }, i) => (
              <Link key={name} to="/" hash={section} className="landing-category-card">
                <div className="flex items-center justify-between">
                  <span className={cn("landing-icon", `landing-tone-${tone}`)}>
                    <Icon className="size-6" />
                  </span>
                  <span className="font-display text-xs text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold">{name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary">
                  Find your connection <ArrowRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section id="how-it-works" data-landing-section className="landing-soft-section">
          <div className="landing-section landing-container">
            <div className="landing-centered-heading">
              <p className="landing-kicker">FROM A SMALL ASK TO A REAL CONNECTION</p>
              <h2>Getting things done is easier together.</h2>
              <p>Four simple steps. A whole campus of possibilities.</p>
            </div>
            <div className="landing-steps">
              {steps.map(([title, detail], i) => (
                <article key={title} className="relative">
                  <span className="landing-step-number">0{i + 1}</span>
                  <h3 className="mt-5 font-display text-base font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="features" data-landing-section className="landing-section landing-container">
          <div className="landing-centered-heading">
            <p className="landing-kicker">LESS SEARCHING. MORE CONNECTING.</p>
            <h2>
              Everything your campus needs.
              <br className="hidden sm:block" /> One platform.
            </h2>
            <p>
              A helping hand, a new plan, or your next teammate. It’s all closer than you think.
            </p>
          </div>
          <div className="landing-dashboard-frame">
            <ProductPreview />
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Illustrative product preview. These are example posts, not live campus activity.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Trophy, text: "Find your next football teammate." },
              { icon: BookOpen, text: "Get a fresh perspective on your assignment." },
              { icon: Coffee, text: "Turn a coffee break into a new connection." },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm font-medium">
                <Icon className="size-5 shrink-0 text-primary" />
                {text}
              </div>
            ))}
          </div>
        </section>
        <section id="about" data-landing-section className="landing-soft-section">
          <div className="landing-section landing-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="landing-section-heading !block">
              <p className="landing-kicker">SMALL MOMENTS. MEANINGFUL CONNECTIONS.</p>
              <h2>
                More than just
                <br />
                another campus app.
              </h2>
              <p>One Campus. Endless Connections.</p>
              <p className="!mt-6">
                Campus Hustle brings everyday help and shared interests into one college community.
                Ask for help today. Be someone’s helping hand tomorrow.
              </p>
              <JoinLink className="mt-7" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  icon: GraduationCap,
                  title: "One campus community",
                  text: "Connect with verified students from your own college.",
                },
                {
                  icon: Zap,
                  title: "Help goes both ways",
                  text: "Ask for help today. Help someone tomorrow.",
                },
                {
                  icon: Users,
                  title: "Find your people",
                  text: "Discover sports partners, study buddies, and social activities.",
                },
                {
                  icon: Star,
                  title: "Build your reputation",
                  text: "Complete tasks, receive ratings, and build trust within your campus.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-border bg-card p-6">
                  <Icon className="size-6 text-primary" />
                  <h3 className="mt-5 font-display text-base font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          id="trust"
          className="landing-section landing-container grid items-center gap-12 lg:grid-cols-2"
        >
          <div className="landing-trust-art" aria-hidden="true">
            <div className="landing-trust-ring">
              <div className="landing-trust-ring-inner">
                <ShieldCheck className="size-20 text-primary" />
              </div>
            </div>
            <span className="landing-trust-badge landing-trust-badge-one">
              <GraduationCap className="size-4 text-primary" />
              College email verified
            </span>
            <span className="landing-trust-badge landing-trust-badge-two">
              <LockKeyhole className="size-4 text-community" />
              Private conversations
            </span>
            <span className="landing-trust-badge landing-trust-badge-three">
              <Star className="size-4 text-energy" />
              Reputation that grows
            </span>
          </div>
          <div className="landing-section-heading !block">
            <p className="landing-kicker">BUILT WITH TRUST IN MIND</p>
            <h2>
              Your campus.
              <br />
              Your community. Your trust.
            </h2>
            <p>
              We believe campus connections should feel safe and trustworthy. Campus Hustle is
              designed around verified student communities and transparent interactions.
            </p>
            <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              {[
                "College email verification",
                "College-specific communities",
                "Task-based private messaging",
                "User reporting & moderation",
                "Ratings and reviews",
                "Completion verification",
              ].map((text) => (
                <li key={text} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-community" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="free" className="landing-container pb-20">
          <div className="landing-free-panel grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="landing-eyebrow">
                <Sparkles className="size-3.5" />
                FREE ISN’T A PLAN. IT’S THE POINT.
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Everything you need.
                <br />
                Nothing to pay.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                Campus Hustle is free for every student. No subscriptions, no premium plans, and no
                advertisements. Just a better way to experience campus life.
              </p>
            </div>
            <ul className="grid gap-4 text-sm sm:grid-cols-2">
              {[
                "Free registration",
                "All core features included",
                "Unlimited access to available campus features",
                "No premium membership",
                "No advertisements",
                "No hidden subscription fees",
              ].map((text) => (
                <li key={text} className="flex items-start gap-2.5">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-community/15 text-community">
                    <Check className="size-3.5" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="landing-container pb-20">
          <div className="landing-final-cta">
            <span className="landing-kicker !text-primary-foreground/75">
              ONE CAMPUS. ENDLESS CONNECTIONS.
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Your campus is full
              <br />
              of possibilities.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
              Meet people, find help, discover activities, and make every day on campus count.
            </p>
            <JoinLink className="mx-auto mt-8 !bg-card !text-primary" />
            <p className="mt-5 text-xs text-primary-foreground/75">
              Your next campus connection starts here.
            </p>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="landing-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link to="/welcome" aria-label="Campus Hustle welcome">
              <Brand />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">One Campus. Endless Connections.</p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
              A free community for the people who make your campus feel like home.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider">Discover</h2>
            <nav aria-label="Footer sections" className="mt-4 space-y-3">
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block text-sm text-muted-foreground hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider">Your account</h2>
            <nav aria-label="Footer account" className="mt-4 space-y-3">
              <Link
                to="/login"
                search={{ mode: "signin" }}
                className="block text-sm text-muted-foreground hover:text-primary"
              >
                Login
              </Link>
              <Link
                to="/login"
                search={{ mode: "signup" }}
                className="block text-sm text-muted-foreground hover:text-primary"
              >
                Sign Up
              </Link>
              <Link
                to="/profile"
                className="block text-sm text-muted-foreground hover:text-primary"
              >
                Profile
              </Link>
              <Link to="/" className="block text-sm text-muted-foreground hover:text-primary">
                Campus feed
              </Link>
            </nav>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider">Trust & legal</h2>
            <nav aria-label="Footer legal" className="mt-4 space-y-3">
              <Link
                to="/privacy-policy"
                className="block text-sm text-muted-foreground hover:text-primary"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-service"
                className="block text-sm text-muted-foreground hover:text-primary"
              >
                Terms of Service
              </Link>
              <Link
                to="/community-guidelines"
                className="block text-sm text-muted-foreground hover:text-primary"
              >
                Community Guidelines
              </Link>
              <Link
                to="/contact"
                className="block text-sm text-muted-foreground hover:text-primary"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
        <div className="landing-container flex flex-col justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Campus Hustle. All rights reserved.</p>
          <span className="flex items-center gap-1.5">
            <GraduationCap className="size-3.5" />
            Made for campus life.
          </span>
        </div>
      </footer>
    </div>
  );
}
