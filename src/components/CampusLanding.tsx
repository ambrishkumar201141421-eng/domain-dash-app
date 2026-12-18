import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  CheckCheck,
  ChevronRight,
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
  Trophy,
  Users,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", id: "home" },
  { label: "Explore", id: "explore" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Community", id: "community" },
  { label: "About", id: "about" },
];
const categories = [
  {
    icon: BookOpen,
    name: "Academic Help",
    detail: "Find study partners, assignment support and coding buddies.",
    section: "help",
  },
  {
    icon: Trophy,
    name: "Sports & Activities",
    detail: "Discover teammates, organize games and find activity partners.",
    section: "sports",
  },
  {
    icon: Package,
    name: "Quick Hustles",
    detail: "Get help with errands, parcel pickup and everyday tasks.",
    section: "help",
  },
  {
    icon: Coffee,
    name: "Social Connections",
    detail: "Meet new people, grab coffee and discover shared interests.",
    section: "hangouts",
  },
];
const examples = [
  {
    icon: Trophy,
    category: "Sports & Activities",
    title: "Need 3 more players for football.",
    detail: "Today · Sports Complex",
    initials: "AK",
    action: "Find a teammate",
  },
  {
    icon: Package,
    category: "Campus Help",
    title: "Can someone collect my parcel?",
    detail: "Campus gate · Reward: ₹50",
    initials: "RS",
    action: "Offer help",
  },
  {
    icon: BookOpen,
    category: "Academic Help",
    title: "Looking for someone to discuss a project.",
    detail: "Electrical Engineering · Study together",
    initials: "MP",
    action: "Connect",
  },
  {
    icon: Coffee,
    category: "Hangouts & Plans",
    title: "Anyone up for coffee?",
    detail: "Campus Café · Take a little break",
    initials: "SJ",
    action: "Join the plan",
  },
];
const steps = [
  ["Join your campus", "Sign up using your official college email."],
  ["Explore", "Browse tasks, activities and opportunities."],
  ["Connect", "Find students and coordinate through private chat when your request is accepted."],
  ["Complete", "Complete tasks, verify completion and build your reputation."],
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
        <span className="landing-category">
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
              "bg-secondary text-muted-foreground",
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
        const visible = entries.filter((entry) => entry.isIntersecting);
        visible.sort(
          (a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top),
        );
        if (visible[0]) setActive(visible[0].target.id);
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
    <div
      className="campus-landing landing-minimal"
      data-testid={ready ? "landing-ready" : "landing-loading"}
    >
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
          <div className="landing-container grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-24">
            <div className="landing-reveal">
              <p className="landing-kicker">THE COMMUNITY PLATFORM FOR COLLEGE STUDENTS</p>
              <h1 className="mt-6 text-[clamp(2.75rem,4.6vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
                Make the most of your campus life.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground">
                Find people who can help, discover activities, meet new friends and make everyday
                campus life easier with Campus Hustle.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:items-start">
                <JoinLink />
                <Link
                  to="/"
                  className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-medium sm:justify-start"
                >
                  Explore the Platform <ArrowRight className="size-4" />
                </Link>
              </div>
              <p className="mt-5 text-xs leading-6 text-muted-foreground">
                Free forever. No subscriptions. No advertisements.
              </p>
            </div>
            <div className="landing-hero-composition">
              <ProductPreview hero />
              <div className="landing-notification">
                <MessageCircle className="size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-xs font-medium">A connection starts with a hello.</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Example · Chat opens after acceptance
                  </p>
                </div>
                <CheckCheck className="ml-auto size-4 shrink-0 text-muted-foreground" />
              </div>
            </div>
          </div>
          <div className="landing-container">
            <div className="landing-hero-strip">
              {[
                "Verified college emails",
                "Your own campus community",
                "Free for every student",
              ].map((text) => (
                <span
                  key={text}
                  className="flex items-center justify-center gap-2 text-xs text-muted-foreground"
                >
                  <Check className="size-4" />
                  {text}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section id="about" data-landing-section className="landing-section landing-container">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <h2 className="landing-editorial-title">
              Everything happening around your campus, in one place.
            </h2>
            <div className="self-center">
              <p className="text-base leading-8 text-muted-foreground">
                From finding a football partner to getting help with assignments, Campus Hustle
                makes it easier to connect with students around you.
              </p>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                One Campus. Endless Connections. A community where you can ask for help today and be
                someone’s helping hand tomorrow.
              </p>
            </div>
          </div>
        </section>
        <section id="explore" data-landing-section className="landing-soft-section">
          <div className="landing-section landing-container">
            <div className="landing-section-heading">
              <div>
                <p className="landing-kicker">SMALL ASKS. MEANINGFUL CONNECTIONS.</p>
                <h2>Made for everyday campus life.</h2>
              </div>
              <Link to="/" className="landing-text-link">
                Explore your campus <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {categories.map(({ icon: Icon, name, detail, section }) => (
                <Link key={name} to="/" hash={section} className="landing-category-card">
                  <Icon className="size-6 text-muted-foreground" />
                  <h3 className="mt-5 text-lg font-semibold">{name}</h3>
                  <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">{detail}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-primary">
                    Explore <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section
          id="how-it-works"
          data-landing-section
          className="landing-section landing-container"
        >
          <div className="landing-section-heading">
            <div>
              <p className="landing-kicker">YOUR NEXT CONNECTION STARTS HERE</p>
              <h2>Simple to join. Easy to use.</h2>
            </div>
          </div>
          <div className="landing-steps">
            {steps.map(([title, detail], i) => (
              <article key={title} className="relative">
                <span className="landing-step-number">0{i + 1}</span>
                <h3 className="mt-5 text-base font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="product" className="landing-soft-section">
          <div className="landing-section landing-container">
            <div className="landing-centered-heading">
              <p className="landing-kicker">ONE PLACE FOR YOUR CAMPUS</p>
              <h2>A better way to experience your campus.</h2>
              <p>Find help, make plans, and build your reputation with the people around you.</p>
            </div>
            <div className="landing-dashboard-frame">
              <ProductPreview />
            </div>
            <p className="mt-5 text-center text-xs leading-6 text-muted-foreground">
              Illustrative product preview based on Campus Hustle features. Example posts, not live
              campus activity.
            </p>
          </div>
        </section>
        <section
          id="community"
          data-landing-section
          className="landing-section landing-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
        >
          <div className="landing-section-heading !block !mb-0">
            <p className="landing-kicker">A COMMUNITY WITH ACCOUNTABILITY</p>
            <h2>Built on trust and community.</h2>
            <p>
              Connect with verified students from your own college. Private conversations, clear
              expectations, and honest feedback help make every interaction more considered.
            </p>
            <p>
              Verification and ratings provide context—not a guarantee of another student’s conduct.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-border pb-5">
              <ShieldCheck className="size-6 text-primary" />
              <div>
                <p className="text-sm font-semibold">Your campus community</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Designed around verified college accounts
                </p>
              </div>
            </div>
            <ul className="mt-5 grid gap-5 text-sm">
              {[
                "College email verification",
                "College-specific communities",
                "Private task-based chat",
                "User ratings and reviews",
                "Reporting and moderation",
                "Task completion verification",
              ].map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="free" className="landing-container pb-20">
          <div className="landing-free-panel grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="landing-kicker">FREE IS THE POINT</p>
              <h2 className="landing-editorial-title mt-4">
                Everything included.
                <br />
                Absolutely free.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                Campus Hustle is free for every student. No payment processing. Just a simpler way
                to experience campus life.
              </p>
            </div>
            <ul className="grid gap-4 text-sm">
              {[
                "No subscriptions",
                "No premium membership",
                "No advertisements",
                "No hidden platform charges",
                "Equal access to all core features",
              ].map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <Check className="size-4 shrink-0 text-primary" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="landing-container pb-20">
          <div className="landing-final-cta">
            <h2 className="landing-editorial-title">Your campus. Your people. Your hustle.</h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              Join your campus community and make every day more connected.
            </p>
            <JoinLink className="mt-8" />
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
