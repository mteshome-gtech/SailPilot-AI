
import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Compass,
  Crosshair,
  Database,
  Globe2,
  Inbox,
  Layers3,
  LockKeyhole,
  MapPin,
  Menu,
  MessageSquare,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

const agents: {
  number: string;
  name: string;
  icon: LucideIcon;
  description: string;
  output: string;
}[] = [
  {
    number: "01",
    name: "Discovery",
    icon: Search,
    description:
      "Find relevant prospects using business context, ideal customer profiles, industry and geographic targeting.",
    output: "Relevant prospect opportunities",
  },
  {
    number: "02",
    name: "Enrichment",
    icon: Database,
    description:
      "Build richer prospect profiles using relevant business information and available public sources.",
    output: "Enriched prospect profiles",
  },
  {
    number: "03",
    name: "Qualification",
    icon: Crosshair,
    description:
      "Evaluate prospect fit, apply business-specific criteria and prioritize opportunities.",
    output: "Prioritized opportunities",
  },
  {
    number: "04",
    name: "Conversation",
    icon: MessageSquare,
    description:
      "Assist with personalized engagement, respond to questions and identify buying interest.",
    output: "Managed conversations",
  },
];

const capabilities = [
  {
    number: "01",
    icon: MapPin,
    title: "Discover opportunities",
    description:
      "Translate your ideal customer profile into targeted prospect searches. Explore locations, industries, audiences and geographic coverage.",
    points: [
      "Location and radius targeting",
      "Industry-aware discovery",
      "Prospect list organization",
    ],
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Understand every prospect",
    description:
      "Go beyond a name and an address. Build context around the businesses and people your sales operation wants to reach.",
    points: [
      "Business information enrichment",
      "Prospect context and research",
      "Relevant qualification signals",
    ],
  },
  {
    number: "03",
    icon: Workflow,
    title: "Coordinate intelligent workflows",
    description:
      "Connect specialized AI agents through a coordinated workflow, with defined responsibilities and human oversight.",
    points: [
      "Specialized agent responsibilities",
      "Connected workflow stages",
      "Human-controlled decisions",
    ],
  },
];

const industries = [
  {
    icon: Building2,
    name: "Home services",
    examples: "Painting, cleaning, landscaping and contractors",
    audience: "Property managers, homeowners and commercial properties",
    approach: "Identify the audience most relevant to the service.",
  },
  {
    icon: BriefcaseBusiness,
    name: "Professional services",
    examples: "Consulting, agencies and business services",
    audience: "Companies, decision-makers and organizations",
    approach: "Prioritize organizations based on business fit.",
  },
  {
    icon: Globe2,
    name: "Restaurants and hospitality",
    examples: "Restaurants, catering and local hospitality",
    audience: "Individuals, local communities and relevant organizations",
    approach: "Focus on the customer audience appropriate to the offering.",
  },
  {
    icon: Users,
    name: "B2B businesses",
    examples: "Technology, logistics and commercial services",
    audience: "Companies, departments and relevant decision-makers",
    approach: "Build prospecting criteria around organizational needs.",
  },
];

const questions = [
  {
    q: "What is SailPilot AI?",
    a: "SailPilot AI is an AI-powered sales and prospect intelligence platform designed to help businesses discover prospects, enrich information, qualify opportunities and manage customer conversations.",
  },
  {
    q: "How does the AI workforce operate?",
    a: "The platform is designed around four specialized agents: Discovery, Enrichment, Qualification and Conversation. Each has a distinct responsibility within a coordinated workflow.",
  },
  {
    q: "Does SailPilot work for different industries?",
    a: "Yes. SailPilot is designed to adapt prospecting logic to your business model, service offering, ideal customer profile and intended audience.",
  },
  {
    q: "Can I control AI conversations?",
    a: "The unified inbox is designed to support human takeover, AI assistance controls and continuous conversation history. The business owner remains in control.",
  },
  {
    q: "Can I manage all my prospects in one place?",
    a: "SailPilot connects prospect discovery, enriched lead profiles, qualification and conversations in one unified workspace.",
  },
  {
    q: "Does SailPilot support campaigns?",
    a: "Campaign management is designed to organize outreach workflows and provide visibility into engagement.",
  },
  {
    q: "What integrations will be available?",
    a: "SailPilot is being built with an extensible integration architecture. Specific supported integrations will be published as they become available.",
  },
  {
    q: "How does pricing work?",
    a: "You can purchase 100 leads for $5 as a one-time credit pack, or subscribe for $19.99 per month for unlimited lead generation. The unlimited plan includes a 3-day free trial.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "You can manage your subscription through your account. Review the subscription terms during checkout for the applicable billing and cancellation details.",
  },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl transition duration-300 group-hover:rotate-[-7deg] group-hover:scale-105 ${
          light
            ? "bg-white text-[#123D2D]"
            : "bg-[#123D2D] text-white shadow-lg shadow-[#123D2D]/15"
        }`}
      >
        <Compass size={23} strokeWidth={2} />
      </span>
      <span
        className={`text-xl font-bold tracking-[-0.055em] ${
          light ? "text-white" : "text-[#123D2D]"
        }`}
      >
        SailPilot<span className="text-[#20B879]"> AI</span>
      </span>
    </Link>
  );
}

function ButtonLink({
  href,
  children,
  secondary = false,
  light = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  light?: boolean;
}) {
  const style = secondary
    ? "border border-[#DDE7E0] bg-white !text-[#123D2D] hover:border-[#20B879] hover:bg-[#F3FAF5]"
    : light
      ? "border border-white bg-white !text-[#123D2D] hover:border-[#B8F5D5] hover:bg-[#B8F5D5]"
      : "border border-[#20B879] bg-[#20B879] !text-white shadow-lg shadow-[#20B879]/20 hover:border-[#123D2D] hover:bg-[#123D2D] hover:shadow-[#123D2D]/20";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold !no-underline transition-all duration-300 hover:-translate-y-1 active:translate-y-0 ${style}`}
    >
      <span className="!text-inherit">{children}</span>
      <ArrowUpRight size={16} className="!text-inherit transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}

function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={`mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] ${
        dark ? "text-[#B8F5D5]" : "text-[#168653]"
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-[#20B879] shadow-[0_0_12px_rgba(32,184,121,0.65)]" />
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`text-3xl font-semibold leading-[1.12] tracking-[-0.05em] sm:text-4xl lg:text-[52px] ${
          dark ? "text-white" : "text-[#123D2D]"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-6 text-base leading-8 ${
          dark ? "text-white/65" : "text-[#718078]"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

function Navbar() {
  const links = [
    ["Platform", "#platform"],
    ["AI workforce", "#agents"],
    ["Industries", "#industries"],
    ["Solutions", "#solutions"],
    ["Pricing", "#pricing"],
  ];

  return (
    <>
      <div className="bg-[#123D2D] px-4 py-2.5 text-center text-[11px] font-medium tracking-wide text-white sm:text-xs">
        Meet a smarter way to build your sales pipeline.
        <Link
          href="#platform"
          className="ml-2 font-bold !text-[#B8F5D5] hover:!text-white hover:underline"
        >
          Explore SailPilot <ArrowRight className="ml-1 inline" size={12} />
        </Link>
      </div>

      <header className="sticky top-0 z-50 border-b border-[#E9EEE9]/80 bg-white/90 shadow-[0_4px_24px_rgba(18,61,45,0.035)] backdrop-blur-2xl">
        <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Logo />

          <div className="hidden items-center gap-8 lg:flex">
            {links.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="text-[13px] font-semibold text-[#52635A] transition duration-200 hover:text-[#20A56B]"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-5 sm:flex">
            <Link
              href="/login"
              className="text-sm font-bold text-[#123D2D] transition hover:text-[#20A56B]"
            >
              Sign in
            </Link>
            <ButtonLink href="/signup">Start free trial</ButtonLink>
          </div>

          <details className="relative sm:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-[#E7ECE8] text-[#123D2D] transition hover:bg-[#F4F8F5]">
              <Menu size={21} />
            </summary>
            <div className="absolute right-0 top-14 z-50 w-64 rounded-2xl border border-[#E7ECE8] bg-white p-4 shadow-2xl">
              {links.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-[#123D2D] hover:bg-[#F4F8F5]"
                >
                  {label}
                </Link>
              ))}
              <div className="my-2 border-t border-[#E7ECE8]" />
              <Link
                href="/login"
                className="block px-3 py-3 text-sm font-semibold text-[#123D2D]"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="mt-2 block rounded-xl bg-[#20B879] px-4 py-3 text-center text-sm font-bold !text-white transition hover:bg-[#123D2D]"
              >
                Start free trial
              </Link>
            </div>
          </details>
        </nav>
      </header>
    </>
  );
}

function AnimatedPipelineChart({ compact = false }: { compact?: boolean }) {
  const points = compact
    ? "0,82 28,74 56,78 84,55 112,62 140,39 168,48 196,25 224,34 252,12"
    : "0,118 34,108 68,112 102,86 136,96 170,70 204,78 238,48 272,57 306,28 340,38 374,12";
  const pointList = points
    .split(" ")
    .map((point) => point.split(",").map(Number));
  const width = compact ? 252 : 374;
  const height = compact ? 96 : 136;
  const path = pointList
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ");
  const area = `${path} L ${width} ${height} L 0 ${height} Z`;
  const last = pointList[pointList.length - 1];
  const gradientId = compact ? "pipelineFillCompact" : "pipelineFill";

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Illustrative pipeline activity trend"
        className="h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#20B879" stopOpacity=".27" />
            <stop offset="100%" stopColor="#20B879" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((fraction) => (
          <line
            key={fraction}
            x1="0"
            x2={width}
            y1={height * fraction}
            y2={height * fraction}
            stroke="#EAF0EB"
            strokeDasharray="3 5"
          />
        ))}
        <path
          d={area}
          fill={`url(#${gradientId})`}
          className="chart-area-in"
        />
        <path
          d={path}
          fill="none"
          stroke="#20B879"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          className="chart-line-in"
        />
        <circle
          cx={last[0]}
          cy={last[1]}
          r="5"
          fill="#fff"
          stroke="#168653"
          strokeWidth="3"
          className="chart-point-pulse"
        />
      </svg>
      <div className="pointer-events-none absolute right-0 top-0 rounded-lg border border-[#DDEBE1] bg-white/95 px-2.5 py-1.5 shadow-sm">
        <p className="text-[9px] font-medium text-[#829087]">Pipeline trend</p>
        <p className="text-xs font-bold text-[#168653]">↗ Growing</p>
      </div>
    </div>
  );
}

function DashboardPreview() {
  const metrics = [
    ["Prospects discovered", "1,284", "+18.6%"],
    ["Qualified opportunities", "326", "+12.4%"],
    ["Conversations", "189", "+24.8%"],
    ["Active opportunities", "42", "+8.2%"],
  ];

  const navigation: [LucideIcon, string][] = [
    [Layers3, "Overview"],
    [Search, "Discovery"],
    [Users, "Leads"],
    [Inbox, "Unified inbox"],
    [Zap, "Campaigns"],
    [TrendingUp, "Analytics"],
  ];

  return (
    <div className="relative mx-auto max-w-[1150px]">
      <div className="absolute -inset-8 rounded-[50%] bg-[#B8F5D5]/35 blur-[90px]" />

      <div className="relative overflow-hidden rounded-[24px] border border-[#E0E9E2] bg-white shadow-[0_40px_120px_-40px_rgba(18,61,45,0.3)] transition duration-500 hover:shadow-[0_45px_130px_-35px_rgba(18,61,45,0.35)]">
        <div className="flex h-14 items-center justify-between border-b border-[#EAF0EB] px-5">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden text-xs text-[#9AA69D] sm:block">
              / Workspace
            </span>
          </div>
          <div className="flex items-center gap-3 text-[10px] text-[#718078]">
            <span className="flex items-center gap-1.5 rounded-full bg-[#EAF8EF] px-3 py-1.5 font-semibold text-[#168653]">
              <CircleDot size={10} /> Sample environment
            </span>
            <span className="hidden h-8 w-8 items-center justify-center rounded-full bg-[#EAF8EF] font-bold text-[#123D2D] sm:flex">
              SP
            </span>
          </div>
        </div>

        <div className="grid min-h-[430px] md:grid-cols-[190px_1fr]">
          <aside className="hidden border-r border-[#EAF0EB] bg-white p-4 md:block">
            <p className="mb-4 px-3 text-[9px] font-bold uppercase tracking-[0.17em] text-[#A1ACA4]">
              Workspace
            </p>
            {navigation.map(([Icon, label]) => (
              <div
                key={label}
                className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-3 text-[11px] font-medium ${
                  label === "Overview"
                    ? "bg-[#EAF8EF] text-[#168653]"
                    : "text-[#718078]"
                }`}
              >
                <Icon size={15} />
                {label}
              </div>
            ))}
            <div className="mt-10 rounded-xl bg-[#F5FAF6] p-3">
              <Sparkles size={16} className="text-[#20B879]" />
              <p className="mt-3 text-[10px] font-bold text-[#123D2D]">
                AI workforce
              </p>
              <p className="mt-1 text-[9px] leading-5 text-[#829087]">
                Specialized agents working together.
              </p>
            </div>
          </aside>

          <div className="min-w-0 bg-[#F8FBF8] p-4 sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xl font-bold tracking-tight text-[#123D2D]">
                  Workspace overview
                </p>
                <p className="mt-1 text-xs text-[#829087]">
                  Your sales operation, connected.
                </p>
              </div>
              <span className="rounded-lg border border-[#E4ECE5] bg-white px-3 py-2 text-[10px] text-[#52635A]">
                Sample data · Last 30 days
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {metrics.map(([label, value, growth]) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#E7EEE8] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#B8E8CC] hover:shadow-lg hover:shadow-[#123D2D]/5"
                >
                  <p className="text-[10px] text-[#829087]">{label}</p>
                  <p className="mt-3 text-2xl font-bold tracking-tight text-[#123D2D]">
                    {value}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold text-[#20A56B]">
                    ↗ {growth}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="rounded-xl border border-[#E7EEE8] bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#123D2D]">
                      Prospect activity
                    </p>
                    <p className="mt-1 text-[10px] text-[#9AA69D]">
                      Illustrative activity visualization
                    </p>
                  </div>
                  <TrendingUp size={17} className="text-[#20B879]" />
                </div>
                <div className="mt-7">
                  <AnimatedPipelineChart compact />
                </div>
                <div className="mt-2 flex justify-between text-[9px] text-[#A0AAA3]">
                  <span>Week 01</span>
                  <span>Week 02</span>
                  <span>Week 03</span>
                  <span>Week 04</span>
                </div>
              </div>

              <div className="rounded-xl border border-[#E7EEE8] bg-white p-5">
                <p className="text-xs font-bold text-[#123D2D]">
                  AI workforce
                </p>
                {agents.map((agent) => (
                  <div
                    key={agent.number}
                    className="mt-4 flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-2 text-[10px] text-[#64736A]">
                      <agent.icon size={13} />
                      {agent.name}
                    </span>
                    <span className="text-[9px] font-semibold text-[#168653]">
                      Assigned
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="relative mt-4 text-center text-[10px] text-[#829087]">
        Product concept · Illustrative interface and sample metrics, not live customer data.
      </p>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FBFDFC]">
      <div className="pointer-events-none absolute -right-40 -top-32 h-[600px] w-[600px] rounded-full bg-[#B8F5D5]/35 blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 top-64 h-[450px] w-[450px] rounded-full bg-[#A9D9E9]/20 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-20 pt-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:pb-28 lg:pt-28">
        <div className="hero-copy">
          <Eyebrow>Intelligent sales infrastructure</Eyebrow>
          <h1 className="max-w-3xl text-[48px] font-semibold leading-[1.04] tracking-[-0.065em] text-[#123D2D] sm:text-6xl lg:text-[76px]">
            Find your next opportunity.
            <span className="mt-2 block text-[#20B879]">
              Let intelligence move it forward.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#68786F] sm:text-lg">
            SailPilot AI connects prospect discovery, business intelligence,
            lead qualification and customer conversations into one intelligent
            sales workspace.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/signup">Start your 3-day free trial</ButtonLink>
            <ButtonLink href="#platform" secondary>
              Explore the platform
            </ButtonLink>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#718078]">
            {[
              "Intelligent prospect discovery",
              "Coordinated AI workforce",
              "Human-controlled conversations",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <Check size={14} className="text-[#20B879]" />
                {item}
              </span>
            ))}
          </div>

          <p className="mt-5 text-[11px] text-[#98A49B]">
            No complicated setup. Start building your pipeline.
          </p>
        </div>

        <div className="relative hero-visual">
          <div className="absolute inset-8 rounded-full bg-[#B8F5D5]/50 blur-[75px]" />
          <div className="relative rounded-[28px] border border-[#E3ECE5] bg-white p-3 shadow-[0_35px_90px_-40px_rgba(18,61,45,0.35)] sm:p-5">
            <div className="rounded-[20px] bg-[#F6FAF6] p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#168653]">
                    Intelligent workflow
                  </p>
                  <p className="mt-2 text-lg font-bold text-[#123D2D]">
                    From discovery to conversation.
                  </p>
                </div>
                <Sparkles className="text-[#20B879]" size={23} />
              </div>

              <div className="mt-7 space-y-3">
                {agents.map((agent, i) => (
                  <div key={agent.number}>
                    <div className="flex items-center gap-4 rounded-xl border border-[#E5ECE6] bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#B8E8CC] hover:shadow-md">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF8EF] text-[#168653]">
                        <agent.icon size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#123D2D]">
                          {agent.name} Agent
                        </p>
                        <p className="mt-1 text-[10px] text-[#829087]">
                          {agent.output}
                        </p>
                      </div>
                      <ChevronRight size={17} className="text-[#20B879]" />
                    </div>
                    {i !== agents.length - 1 && (
                      <div className="ml-9 h-3 w-px bg-[#A9DCC0]" />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl bg-[#123D2D] p-4 text-white shadow-lg shadow-[#123D2D]/15">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Workflow size={16} className="text-[#B8F5D5]" />
                  One coordinated sales workflow
                </div>
                <p className="mt-2 text-[10px] leading-5 text-white/65">
                  Connected intelligence. Clear responsibilities. Human oversight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-16">
        <DashboardPreview />
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    ["Fragmented tools", "Prospecting, research, outreach and conversations live in disconnected places."],
    ["Unfocused prospecting", "Finding more contacts does not necessarily mean finding the right customers."],
    ["Lost context", "Customer conversations become difficult to manage when AI and people work separately."],
  ];

  return (
    <section className="border-y border-[#E8EEE9] bg-white py-24">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-16">
        <SectionHeading
          eyebrow="The challenge"
          title="Sales shouldn't feel like disconnected work."
          description="Businesses need more than another list of contacts. They need a connected process for finding, understanding and engaging the right opportunities."
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {problems.map(([title, description], i) => (
            <div
              key={title}
              className="rounded-2xl border border-[#E6ECE7] bg-[#FAFCFA] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B8E8CC] hover:shadow-xl hover:shadow-[#123D2D]/5"
            >
              <span className="text-xs font-bold tracking-widest text-[#20B879]">
                0{i + 1}
              </span>
              <h3 className="mt-8 text-lg font-bold text-[#123D2D]">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#718078]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Platform() {
  return (
    <section id="platform" className="bg-white py-28 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="The SailPilot platform"
          title="One connected system for the entire sales journey."
          description="Bring prospecting, intelligence and customer engagement together in a unified operating environment."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {capabilities.map((feature) => (
            <div
              key={feature.number}
              className="group rounded-2xl border border-[#E5ECE6] bg-[#FBFDFC] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#B8E8CC] hover:shadow-2xl hover:shadow-[#123D2D]/[0.07]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-[#20B879]">
                  {feature.number}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF8EF] text-[#168653] transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
                  <feature.icon size={23} />
                </div>
              </div>
              <h3 className="mt-9 text-2xl font-bold tracking-tight text-[#123D2D]">
                {feature.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#718078]">
                {feature.description}
              </p>
              <div className="mt-7 space-y-3 border-t border-[#E8EEE9] pt-6">
                {feature.points.map((point) => (
                  <p
                    key={point}
                    className="flex items-center gap-2 text-xs font-medium text-[#52635A]"
                  >
                    <Check size={14} className="text-[#20B879]" />
                    {point}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Discovery() {
  return (
    <section
      id="discovery"
      className="overflow-hidden bg-[#F5F9F5] py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <div>
          <SectionHeading
            eyebrow="01 / Lead discovery"
            title="Find opportunities with context, not guesswork."
            description="Define where you want to search, which businesses you want to reach and the audience that makes sense for your offering."
          />
          <div className="mt-8 space-y-4">
            {[
              "Search using location and geographic radius.",
              "Define industry and business-specific criteria.",
              "Build organized prospect lists.",
              "Connect discovery to downstream enrichment and qualification.",
            ].map((item) => (
              <p
                key={item}
                className="flex items-start gap-3 text-sm leading-6 text-[#52635A]"
              >
                <Check className="mt-1 shrink-0 text-[#20B879]" size={16} />
                {item}
              </p>
            ))}
          </div>
          <Link
            href="/signup"
            className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-[#168653] transition hover:gap-3"
          >
            Discover the platform <ArrowRight size={16} />
          </Link>
        </div>

        <div className="relative rounded-3xl border border-[#DFE9E1] bg-white p-4 shadow-2xl shadow-[#123D2D]/5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#123D2D]">Lead discovery</p>
              <p className="mt-1 text-[10px] text-[#829087]">
                Example search configuration
              </p>
            </div>
            <Search size={19} className="text-[#20B879]" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              ["Industry", "Home services"],
              ["Location", "Dallas–Fort Worth"],
              ["Search radius", "25 miles"],
              ["Audience", "Commercial prospects"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-[#E8EEE9] p-3"
              >
                <p className="text-[9px] uppercase tracking-wider text-[#9AA69D]">
                  {label}
                </p>
                <p className="mt-2 text-xs font-semibold text-[#123D2D]">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="relative mt-4 h-[220px] overflow-hidden rounded-xl border border-[#E3ECE5] bg-[#EAF2EA]">
            <div
              className="absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  "linear-gradient(30deg, transparent 47%, #c6d9c9 48%, #c6d9c9 49%, transparent 50%), linear-gradient(120deg, transparent 47%, #c6d9c9 48%, #c6d9c9 49%, transparent 50%)",
                backgroundSize: "72px 72px",
              }}
            />
            <div className="absolute left-[20%] top-[24%] h-20 w-32 rotate-12 rounded-[40%] border-2 border-[#20B879]/50 bg-[#B8F5D5]/30" />
            <div className="absolute left-[52%] top-[36%] h-24 w-36 -rotate-12 rounded-[40%] border-2 border-[#20B879]/50 bg-[#B8F5D5]/30" />
            {[
              ["left-[26%]", "top-[32%]"],
              ["left-[42%]", "top-[58%]"],
              ["left-[61%]", "top-[26%]"],
              ["left-[72%]", "top-[62%]"],
              ["left-[49%]", "top-[18%]"],
            ].map(([x, y], i) => (
              <span
                key={i}
                className={`absolute ${x} ${y} flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#123D2D] text-[9px] font-bold text-white shadow-lg transition duration-300 hover:scale-125`}
              >
                <MapPin size={13} />
              </span>
            ))}
            <span className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-2 text-[9px] font-semibold text-[#52635A]">
              Illustrative map visualization
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F5FAF6] p-4">
            <div>
              <p className="text-[10px] text-[#829087]">
                Search configuration
              </p>
              <p className="mt-1 text-sm font-bold text-[#123D2D]">
                Ready for discovery
              </p>
            </div>
            <span className="rounded-full bg-[#DDF7E8] px-3 py-1.5 text-[10px] font-bold text-[#168653]">
              Example
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Enrichment() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <div className="order-2 rounded-3xl border border-[#E5ECE6] bg-[#FAFCFA] p-6 sm:p-9 lg:order-1">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-[#123D2D]">
              Prospect intelligence
            </p>
            <Sparkles size={19} className="text-[#20B879]" />
          </div>
          <div className="mt-7 rounded-2xl border border-[#E6ECE7] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF8EF] text-[#168653]">
                <Building2 size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#123D2D]">
                  Example business profile
                </p>
                <p className="mt-1 text-[10px] text-[#829087]">
                  Illustrative prospect record
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {[
                ["Business category", "Commercial services"],
                ["Location", "Target service area"],
                ["Business fit", "Awaiting qualification"],
                ["Research status", "Example profile"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-3 border-b border-[#EDF1ED] pb-3"
                >
                  <span className="text-xs text-[#829087]">{label}</span>
                  <span className="text-right text-xs font-semibold text-[#123D2D]">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#123D2D] p-4 text-white">
            <Database size={19} className="text-[#B8F5D5]" />
            <div>
              <p className="text-xs font-bold">Enrichment workflow</p>
              <p className="mt-1 text-[10px] text-white/60">
                Research · Context · Structured information
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="02 / Business intelligence"
            title="A prospect is more than a name on a list."
            description="Relevant information helps businesses make better decisions about who to pursue and why."
          />
          <p className="mt-7 text-sm leading-8 text-[#718078]">
            SailPilot's enrichment workflow is designed to connect discovered
            prospects with relevant business context, helping qualification
            become more meaningful than a simple contact count.
          </p>
          <div className="mt-8 space-y-4">
            {[
              "Research relevant business information.",
              "Organize information into structured profiles.",
              "Connect research with qualification criteria.",
            ].map((item) => (
              <p
                key={item}
                className="flex items-center gap-3 text-sm text-[#52635A]"
              >
                <Check size={16} className="text-[#20B879]" /> {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Agents() {
  return (
    <section id="agents" className="bg-[#123D2D] py-28 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="03 / Your AI workforce"
          title="Four specialized agents. One coordinated intelligence layer."
          description="Instead of asking one general-purpose assistant to do everything, SailPilot organizes work around distinct agent responsibilities."
          center
          dark
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <div
              key={agent.number}
              className="rounded-2xl border border-white/15 bg-white/[0.055] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#20B879]/70 hover:bg-white/[0.1] hover:shadow-xl hover:shadow-black/10"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-[#B8F5D5]">
                  {agent.number}
                </span>
                <agent.icon size={23} className="text-[#6EDCA6]" />
              </div>
              <h3 className="mt-9 text-xl font-bold text-white">
                {agent.name} Agent
              </h3>
              <p className="mt-4 min-h-28 text-sm leading-7 text-white/60">
                {agent.description}
              </p>
              <div className="mt-5 border-t border-white/15 pt-5">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#7CE0AD]">
                  Primary output
                </p>
                <p className="mt-2 text-xs font-medium text-white/85">
                  {agent.output}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/15 bg-white/[0.06] p-7 sm:flex-row">
          <div className="flex items-center gap-4">
            <Network className="text-[#B8F5D5]" size={27} />
            <div>
              <p className="text-sm font-bold text-white">
                Coordinated agent orchestration
              </p>
              <p className="mt-1 text-xs text-white/55">
                Connected responsibilities, shared context and defined workflows.
              </p>
            </div>
          </div>
          <Link
            href="#how-it-works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8F5D5] transition hover:gap-3 hover:text-white"
          >
            See how it works <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function IndustrySection() {
  return (
    <section id="industries" className="bg-white py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="Industry-aware intelligence"
          title="Different businesses. Different customers. Smarter targeting."
          description="A restaurant, a painting company and a B2B software business should not all use the same prospecting strategy."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {industries.map((industry, i) => (
            <div
              key={industry.name}
              className="rounded-2xl border border-[#E6ECE7] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B8E8CC] hover:shadow-xl hover:shadow-[#123D2D]/5 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF8EF] text-[#168653]">
                  <industry.icon size={23} />
                </div>
                <span className="text-xs font-bold tracking-widest text-[#20B879]">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold text-[#123D2D]">
                {industry.name}
              </h3>
              <p className="mt-2 text-xs text-[#829087]">
                {industry.examples}
              </p>
              <div className="mt-6 grid gap-4 border-t border-[#E8EEE9] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-[#20A56B]">
                    Potential audience
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[#52635A]">
                    {industry.audience}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-[#20A56B]">
                    Targeting approach
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[#52635A]">
                    {industry.approach}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InboxShowcase() {
  return (
    <section
      id="solutions"
      className="overflow-hidden bg-[#F5F9F5] py-28 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <div>
          <SectionHeading
            eyebrow="04 / Unified inbox"
            title="One conversation. One history. Your control."
            description="AI assistance and human communication should work together, not compete with each other."
          />
          <div className="mt-8 space-y-5">
            {[
              ["One conversation history", "Keep customer context connected across interactions."],
              ["AI-assisted engagement", "Let the conversation agent assist with customer questions."],
              ["Human takeover", "Step in when judgment, expertise or a personal touch matters."],
              ["Return control", "Resume AI assistance when you're ready."],
            ].map(([title, description]) => (
              <div key={title} className="flex gap-4">
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DDF7E8] text-[#168653]">
                  <Check size={14} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#123D2D]">{title}</p>
                  <p className="mt-1 text-xs leading-6 text-[#718078]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E1EAE3] bg-white p-4 shadow-2xl shadow-[#123D2D]/5 sm:p-7">
          <div className="flex items-center justify-between border-b border-[#EAF0EB] pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF8EF] text-[#168653]">
                <Users size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#123D2D]">
                  Customer conversation
                </p>
                <p className="mt-1 text-[10px] text-[#829087]">
                  Example conversation · Sample UI
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#EAF8EF] px-3 py-1.5 text-[10px] font-bold text-[#168653]">
              AI active
            </span>
          </div>

          <div className="space-y-5 py-7">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F1F5F1] p-4">
              <p className="text-xs leading-6 text-[#52635A]">
                Hi! I'm interested in learning more about your services. Could
                you tell me a little more?
              </p>
              <p className="mt-2 text-[9px] text-[#9AA69D]">
                Prospect · Example
              </p>
            </div>
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#123D2D] p-4 shadow-lg shadow-[#123D2D]/10">
              <p className="text-xs leading-6 text-white">
                Absolutely! I'd be happy to help. What type of service are you
                looking for?
              </p>
              <p className="mt-2 text-[9px] text-[#B8F5D5]">
                AI assistant · Example
              </p>
            </div>
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F1F5F1] p-4">
              <p className="text-xs leading-6 text-[#52635A]">
                I'd like to discuss pricing with someone.
              </p>
              <p className="mt-2 text-[9px] text-[#9AA69D]">
                Prospect · Example
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E6ECE7] p-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-[10px] font-semibold text-[#168653]">
                <ShieldCheck size={15} /> Human takeover available
              </span>
              <span className="rounded-lg bg-[#123D2D] px-4 py-2.5 text-[10px] font-semibold text-white">
                Take over conversation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HumanControl() {
  return (
    <section id="how-it-works" className="bg-white py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <div className="rounded-3xl bg-[#123D2D] p-7 text-white shadow-2xl shadow-[#123D2D]/10 sm:p-10">
          <Eyebrow dark>Human-centered AI</Eyebrow>
          <h3 className="text-3xl font-semibold leading-tight tracking-tight">
            Automation should create more room for human judgment.
          </h3>
          <p className="mt-5 text-sm leading-7 text-white/65">
            AI can help organize work and support engagement. Your team should
            always have clear control over how customer conversations are handled.
          </p>
          <div className="mt-9 space-y-3">
            {[
              ["AI assistance", "Support routine engagement."],
              ["Human control", "Take over whenever needed."],
              ["Shared context", "Keep the conversation history connected."],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="flex items-center gap-4 rounded-xl border border-white/15 p-4"
              >
                <Check size={17} className="text-[#B8F5D5]" />
                <div>
                  <p className="text-xs font-bold">{title}</p>
                  <p className="mt-1 text-[10px] text-white/55">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="Human in the loop"
            title="Technology works best when people remain in control."
            description="SailPilot's interaction model is designed around explicit ownership of conversations, with AI assistance available when appropriate."
          />
          <p className="mt-7 text-sm leading-8 text-[#718078]">
            A prospect might ask a complex question, request a custom proposal
            or need a personal conversation. The ability to move between AI
            assistance and human ownership is central to our product philosophy.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#168653] transition hover:gap-3"
          >
            Explore SailPilot <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Campaigns() {
  return (
    <section id="campaigns" className="bg-[#F5F9F5] py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <div>
          <SectionHeading
            eyebrow="05 / Campaign management"
            title="Bring structure to your outreach."
            description="Organize prospects into meaningful campaigns and create a more consistent process for managing engagement."
          />
          <div className="mt-8 space-y-4">
            {[
              "Organize prospects by campaign and audience.",
              "Coordinate outreach workflows.",
              "Connect engagement with conversation history.",
              "Maintain visibility into campaign activity.",
            ].map((item) => (
              <p
                key={item}
                className="flex items-center gap-3 text-sm text-[#52635A]"
              >
                <Check size={16} className="text-[#20B879]" /> {item}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E4EBE5] bg-white p-6 shadow-xl shadow-[#123D2D]/5 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-[#123D2D]">
                Campaign workspace
              </p>
              <p className="mt-1 text-[10px] text-[#829087]">
                Illustrative interface
              </p>
            </div>
            <Zap className="text-[#20B879]" size={20} />
          </div>
          <div className="mt-7 space-y-3">
            {[
              ["Local service outreach", "Prospect organization", "Draft"],
              ["Commercial prospects", "Audience segmentation", "Planning"],
              ["Returning customers", "Engagement workflow", "Draft"],
            ].map(([name, detail, status]) => (
              <div
                key={name}
                className="rounded-xl border border-[#E7EEE8] p-4 transition hover:border-[#B8E8CC] hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold text-[#123D2D]">{name}</p>
                  <span className="rounded-full bg-[#F1F5F1] px-2.5 py-1 text-[9px] font-semibold text-[#718078]">
                    {status}
                  </span>
                </div>
                <p className="mt-2 text-[10px] text-[#829087]">{detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-[#F5FAF6] p-4">
            <p className="text-[10px] font-bold text-[#168653]">
              Connected workflow
            </p>
            <p className="mt-1 text-xs text-[#52635A]">
              Prospects → Campaigns → Conversations → Insights
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Analytics() {
  return (
    <section id="analytics" className="bg-white py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <SectionHeading
            eyebrow="06 / Sales intelligence"
            title="See the activity behind your pipeline."
            description="Bring visibility to discovery, qualification, engagement and the movement of opportunities."
          />
          <p className="max-w-lg text-sm leading-8 text-[#718078] lg:justify-self-end">
            Analytics should help business owners understand what is happening
            across their sales workflows, not simply display attractive charts.
            SailPilot is designed to connect operational activity with useful insights.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-2xl border border-[#E5ECE6] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-[#123D2D]">
                  Pipeline activity
                </p>
                <p className="mt-1 text-[10px] text-[#829087]">
                  Illustrative chart · Sample values
                </p>
              </div>
              <TrendingUp className="text-[#20B879]" />
            </div>
            <div className="mt-10 rounded-xl bg-[#F8FBF8] px-3 pb-3 pt-8 sm:px-5">
              <div className="mb-3 flex items-center justify-between text-[9px] text-[#829087]">
                <span>Opportunity activity</span>
                <span>Sample visualization</span>
              </div>
              <AnimatedPipelineChart />
            </div>
            <div className="mt-4 flex justify-between text-[10px] text-[#829087]">
              <span>Week 01</span>
              <span>Week 02</span>
              <span>Week 03</span>
              <span>Week 04</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#123D2D] p-7 text-white">
            <p className="text-sm font-bold">A connected view</p>
            <p className="mt-2 text-xs leading-6 text-white/55">
              Understand the relationship between different stages of your sales workflow.
            </p>
            <div className="mt-8 space-y-5">
              {[
                ["Discovery", Search],
                ["Qualification", Target],
                ["Engagement", MessageSquare],
                ["Opportunities", TrendingUp],
              ].map(([label, Icon]) => {
                const ItemIcon = Icon as LucideIcon;
                return (
                  <div
                    key={label as string}
                    className="flex items-center gap-3 border-b border-white/10 pb-4"
                  >
                    <ItemIcon size={17} className="text-[#B8F5D5]" />
                    <span className="text-xs font-medium text-white/85">
                      {label as string}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  const items: [LucideIcon, string][] = [
    [Database, "Business data"],
    [BrainCircuit, "AI services"],
    [Workflow, "Automation"],
    [Globe2, "External APIs"],
    [ShieldCheck, "Authentication"],
    [Layers3, "Application services"],
  ];

  return (
    <section id="integrations" className="bg-[#F5F9F5] py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <SectionHeading
          eyebrow="Connected infrastructure"
          title="Designed to fit into a broader technology ecosystem."
          description="SailPilot is being built with an extensible architecture to connect AI capabilities, business data and external services as the platform evolves."
        />
        <div className="rounded-3xl border border-[#E3EAE4] bg-white p-8 shadow-xl shadow-[#123D2D]/5">
          <div className="grid grid-cols-2 gap-3">
            {items.map(([Icon, label]) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-[#E9EEE9] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#B8E8CC] hover:shadow-md"
              >
                <Icon size={19} className="shrink-0 text-[#20B879]" />
                <span className="text-[10px] font-semibold text-[#52635A]">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[10px] text-[#829087]">
            Architecture concepts · Not a list of currently supported integrations
          </p>
        </div>
      </div>
    </section>
  );
}

function Security() {
  const items: [LucideIcon, string, string][] = [
    [LockKeyhole, "Account protection", "Authentication and account access controls."],
    [ShieldCheck, "Human oversight", "Clear ownership of AI-assisted conversations."],
    [Database, "Data architecture", "Structured handling of prospect and conversation information."],
    [Users, "Team permissions", "A foundation for controlled workspace collaboration."],
  ];

  return (
    <section id="security" className="bg-white py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Security and control"
            title="Intelligence needs responsible foundations."
            description="Trust should be considered throughout the product architecture, not added as an afterthought."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map(([Icon, title, desc]) => (
              <div
                key={title}
                className="rounded-2xl border border-[#E6ECE7] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B8E8CC] hover:shadow-lg hover:shadow-[#123D2D]/5"
              >
                <Icon size={23} className="text-[#20B879]" />
                <h3 className="mt-6 text-lg font-bold text-[#123D2D]">
                  {title}
                </h3>
                <p className="mt-3 text-xs leading-6 text-[#718078]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-8 text-xs leading-6 text-[#9AA69D]">
          Product architecture objectives, not a representation of certifications or security controls already independently verified.
        </p>
      </div>
    </section>
  );
}

function UseCases() {
  const items = [
    ["Independent operators", "Organize prospect discovery and manage customer interactions in one workspace."],
    ["Growing service businesses", "Build repeatable processes for identifying and engaging relevant audiences."],
    ["Sales teams", "Coordinate prospect research, qualification and conversation workflows."],
    ["Agencies", "Structure prospecting activities across different client industries."],
    ["Commercial businesses", "Focus on relevant organizations and decision-maker audiences."],
    ["Multi-location businesses", "Organize discovery around geographic markets and service areas."],
  ];

  return (
    <section className="bg-[#F5F9F5] py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="Built for businesses"
          title="A more connected way to pursue growth."
          description="From independent operators to growing teams, the platform is designed to bring more structure to prospecting and customer engagement."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, desc]) => (
            <div
              key={title}
              className="rounded-2xl border border-[#E4EBE5] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B8E8CC] hover:shadow-xl hover:shadow-[#123D2D]/5"
            >
              <ArrowUpRight size={19} className="text-[#20B879]" />
              <h3 className="mt-7 text-lg font-bold text-[#123D2D]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#718078]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-white py-28 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-24 h-96 w-96 -translate-x-1/2 rounded-full bg-[#B8F5D5]/25 blur-[100px]" />

      <div className="relative mx-auto max-w-[1100px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="Simple, transparent pricing"
          title="More opportunities. Less friction."
          description="Start small with lead credits or unlock unlimited lead generation with one straightforward monthly subscription."
          center
        />

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-[28px] border border-[#E2EAE3] bg-white p-8 shadow-lg shadow-[#123D2D]/[0.035] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#123D2D]/[0.08] sm:p-10">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF8EF] text-[#168653]">
                <Target size={23} />
              </div>
              <span className="rounded-full bg-[#F1F5F1] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#64736A]">
                Pay as you go
              </span>
            </div>

            <h3 className="mt-8 text-xl font-bold text-[#123D2D]">
              Lead credits
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#718078]">
              A simple way to get started. Purchase leads when you need them.
            </p>

            <div className="mt-7 flex items-end gap-2">
              <span className="text-5xl font-bold tracking-[-0.06em] text-[#123D2D]">
                $5
              </span>
              <span className="pb-2 text-sm font-medium text-[#829087]">
                / 100 leads
              </span>
            </div>

            <p className="mt-2 text-xs text-[#829087]">
              One-time purchase · No monthly subscription
            </p>

            <div className="my-8 h-px bg-[#E8EEE9]" />

            <div className="flex-1 space-y-4">
              {[
                "100 lead credits per purchase",
                "Use credits when you need them",
                "Organize discovered prospects",
                "No recurring monthly fee",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#52635A]"
                >
                  <Check size={17} className="mt-0.5 shrink-0 text-[#20B879]" />
                  {item}
                </p>
              ))}
            </div>

            <Link
              href="/signup"
              className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DDE7E0] bg-white px-6 py-4 text-sm font-bold text-[#123D2D] transition duration-300 hover:-translate-y-0.5 hover:border-[#20B879] hover:bg-[#F4FAF5]"
            >
              Get started <ArrowRight size={16} />
            </Link>
          </div>

          <div className="relative flex flex-col overflow-hidden rounded-[28px] border border-[#20B879] bg-[#123D2D] p-8 text-white shadow-[0_25px_80px_-25px_rgba(18,61,45,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_35px_90px_-25px_rgba(18,61,45,0.48)] sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#20B879]/20 blur-[70px]" />

            <div className="relative flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#B8F5D5]">
                <Sparkles size={23} />
              </div>
              <span className="rounded-full border border-[#B8F5D5]/30 bg-[#20B879]/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B8F5D5]">
                Best value
              </span>
            </div>

            <h3 className="relative mt-8 text-xl font-bold text-white">
              Unlimited
            </h3>
            <p className="relative mt-2 text-sm leading-7 text-white/65">
              Your sales operation without a lead-generation ceiling.
            </p>

            <div className="relative mt-7 flex items-end gap-2">
              <span className="text-5xl font-bold tracking-[-0.06em] text-white">
                $19.99
              </span>
              <span className="pb-2 text-sm font-medium text-white/60">
                / month
              </span>
            </div>

            <p className="relative mt-2 text-xs text-[#B8F5D5]">
              3-day free trial · Then $19.99/month
            </p>

            <div className="relative my-8 h-px bg-white/15" />

            <div className="relative flex-1 space-y-4">
              {[
                "Unlimited lead generation",
                "No purchasing lead packs",
                "Access to the SailPilot workspace",
                "Organized prospect workflows",
                "AI-powered prospect intelligence",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-start gap-3 text-sm text-white/85"
                >
                  <Check size={17} className="mt-0.5 shrink-0 text-[#B8F5D5]" />
                  {item}
                </p>
              ))}
            </div>

            <Link
              href="/signup"
              className="relative mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#20B879] bg-[#20B879] px-6 py-4 text-sm font-bold !text-white shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:!text-[#123D2D]"
            >
              Start 3-day free trial <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <p className="mt-7 text-center text-xs leading-6 text-[#829087]">
          The unlimited plan renews at $19.99/month after the 3-day trial unless canceled.
          See checkout for billing details and applicable terms.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="bg-[#F8FBF8] py-28">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="Frequently asked questions"
          title="Everything starts with a good question."
          description="Learn more about the SailPilot vision, product architecture and approach to intelligent sales operations."
          center
        />
        <div className="mt-12 divide-y divide-[#E1E9E2] border-y border-[#E1E9E2]">
          {questions.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-sm font-bold text-[#123D2D]">
                {item.q}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-[#20B879] transition duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="max-w-2xl pt-4 text-sm leading-7 text-[#718078]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-white px-6 py-20 sm:px-10 lg:px-16">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-[#123D2D] px-7 py-16 text-center shadow-[0_30px_90px_-35px_rgba(18,61,45,0.35)] sm:px-16 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full bg-[#20B879]/20 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-20 h-96 w-96 rounded-full bg-[#A9D9E9]/10 blur-[100px]" />
        <div className="relative mx-auto max-w-3xl">
          <Eyebrow dark>The next chapter of your sales operation</Eyebrow>
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-6xl">
            Stop managing disconnected workflows.
            <span className="block text-[#B8F5D5]">
              Start building with intelligence.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Discover the possibilities of a connected sales workforce with SailPilot AI.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/signup" light>
              Start your free trial
            </ButtonLink>
            <Link
              href="#platform"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              Explore the platform
            </Link>
          </div>
          <p className="mt-5 text-[11px] text-white/45">
            3 days free · Then $19.99/month for unlimited leads
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const groups = [
    {
      title: "Platform",
      links: [
        ["Overview", "#platform"],
        ["Lead discovery", "#discovery"],
        ["AI workforce", "#agents"],
        ["Unified inbox", "#solutions"],
        ["Analytics", "#analytics"],
      ],
    },
    {
      title: "Company",
      links: [
        ["Industries", "#industries"],
        ["Use cases", "#industries"],
        ["Security", "#security"],
        ["Pricing", "#pricing"],
        ["FAQ", "#faq"],
      ],
    },
    {
      title: "Account",
      links: [
        ["Create account", "/signup"],
        ["Sign in", "/login"],
        ["Contact", "mailto:hello@sailpilot.ai"],
      ],
    },
  ];

  return (
    <footer className="bg-[#102F24] text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-8 text-[#B5C9BC]">
              Discover opportunities. Understand prospects. Build meaningful
              customer relationships with an intelligent sales workforce.
            </p>
            <p className="mt-7 flex items-center gap-2 text-xs text-[#B8F5D5]">
              <CircleDot size={12} /> Intelligent sales operations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-bold">{group.title}</p>
                <div className="mt-6 space-y-4">
                  {group.links.map(([label, href]) => (
                    <Link
                      key={label}
                      href={href}
                      className="block text-xs text-[#B5C9BC] transition hover:text-white"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-[#A5BBAA] sm:flex-row">
          <p>© {new Date().getFullYear()} SailPilot AI. All rights reserved.</p>
          <p>Built to make every sales opportunity count.</p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <>

      <Navbar />

      <main>
        <Hero />
        <ProblemSection />
        <Platform />
        <Discovery />
        <Enrichment />
        <Agents />
        <IndustrySection />
        <InboxShowcase />
        <HumanControl />
        <Campaigns />
        <Analytics />
        <Integrations />
        <Security />
        <UseCases />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
