import { useState } from 'react';
import {
  Eye,
  Target,
  ShieldCheck,
  Users,
  HandCoins,
  Award,
  Lightbulb,
  CheckCircle2,
  Handshake,
  Sprout,
  Compass,
  Layers,
  LayoutGrid,
  Table2,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  Briefcase,
  HeartHandshake,
  Cpu,
  Building2,
  Scale,
  Globe2,
  Search
} from 'lucide-react';

/**
 * Mahuli Laghubitta - Mission, Vision, Core Values, Goals & Strategic Priorities Page
 * Built with React and Tailwind CSS using a clean, trustworthy institutional microfinance aesthetic.
 */
export default function MissionVisionGoals() {
  // State to toggle Core Values display between interactive Card Grid and clean Institutional Table
  const [valuesView, setValuesView] = useState('grid');
  // State for quick filtering/highlighting of Core Values
  const [searchQuery, setSearchQuery] = useState('');
  // State for mobile/tablet tab switching on Goals vs Priorities, or viewing both side-by-side
  const [strategyTab, setStrategyTab] = useState('both');

  // Core Values Data
  const coreValues = [
    {
      id: 'integrity',
      title: 'Integrity',
      statement: 'We act with honesty, ethics and transparency.',
      icon: ShieldCheck,
      tag: 'Governance & Trust'
    },
    {
      id: 'member-first',
      title: 'Member First',
      statement: 'We place our members at the center of every decision.',
      icon: Users,
      tag: 'Client Centricity'
    },
    {
      id: 'financial-inclusion',
      title: 'Financial Inclusion',
      statement: 'We expand responsible financial access for underserved communities.',
      icon: HandCoins,
      tag: 'Social Outreach'
    },
    {
      id: 'excellence',
      title: 'Excellence',
      statement: 'We continuously improve quality, efficiency and service.',
      icon: Award,
      tag: 'Service Quality'
    },
    {
      id: 'innovation',
      title: 'Innovation',
      statement: 'We embrace change and technology to create better solutions.',
      icon: Lightbulb,
      tag: 'Digital Future'
    },
    {
      id: 'accountability',
      title: 'Accountability',
      statement: 'We take responsibility for our decisions, actions and results.',
      icon: CheckCircle2,
      tag: 'Ownership'
    },
    {
      id: 'teamwork',
      title: 'Teamwork',
      statement: 'We collaborate with trust, respect and shared purpose.',
      icon: Handshake,
      tag: 'Culture'
    },
    {
      id: 'sustainability',
      title: 'Sustainability',
      statement: 'We create long-term value through responsible and sustainable growth.',
      icon: Sprout,
      tag: 'Long-Term Impact'
    }
  ];

  // Our Goals Data (7 items)
  const goals = [
    {
      number: '01',
      title: 'Expand Financial Inclusion',
      icon: Globe2
    },
    {
      number: '02',
      title: 'Empower Members Economically',
      icon: TrendingUp
    },
    {
      number: '03',
      title: 'Ensure Sustainable Institutional Growth',
      icon: Building2
    },
    {
      number: '04',
      title: 'Deliver Excellent Member Service',
      icon: HeartHandshake
    },
    {
      number: '05',
      title: 'Promote Innovation and Digital Transformation',
      icon: Cpu
    },
    {
      number: '06',
      title: 'Build a High Performance Organization',
      icon: Award
    },
    {
      number: '07',
      title: 'Create Lasting Value',
      icon: Sparkles
    }
  ];

  // Strategic Priorities Data (7 items)
  const strategicPriorities = [
    {
      number: '01',
      title: 'Sustainable Growth',
      icon: Sprout
    },
    {
      number: '02',
      title: 'Portfolio Quality',
      icon: Briefcase
    },
    {
      number: '03',
      title: 'Digital Transformation',
      icon: Cpu
    },
    {
      number: '04',
      title: 'Risk Management',
      icon: ShieldCheck
    },
    {
      number: '05',
      title: 'Human Capital Development',
      icon: Users
    },
    {
      number: '06',
      title: 'Good Governance',
      icon: Scale
    },
    {
      number: '07',
      title: 'Social Impact',
      icon: HandHeartIcon
    }
  ];

  // Filter core values based on search input
  const filteredValues = coreValues.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.statement.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-teal-100 selection:text-teal-900">
      {/* Subtle Top Institutional Accent Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-500" />

      {/* Hero / Header Section */}
      <header className="relative overflow-hidden bg-white border-b border-slate-200/80">
        {/* Subtle decorative geometric background elements */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-cyan-50/80 blur-3xl" />
          <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-teal-50/80 blur-3xl" />
          <svg
            className="absolute right-0 top-0 h-full w-1/3 text-slate-100/70 opacity-60"
            fill="none"
            viewBox="0 0 400 400"
          >
            <defs>
              <pattern
                id="grid-pattern"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-semibold tracking-wide uppercase mb-5 shadow-xs">
              <Compass className="w-3.5 h-3.5 text-teal-600" />
              <span>Institutional Identity &amp; Direction</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              Mahuli Laghubitta
              <span className="block mt-1.5 bg-gradient-to-r from-teal-700 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                Mission, Vision &amp; Strategic Direction
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Guiding principles, core institutional values, and strategic priorities
              dedicated to empowering underserved communities and fostering sustainable
              economic prosperity.
            </p>

            {/* Quick Section Jump Navigation */}
            <nav
              aria-label="Page Sections"
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              <a
                href="#vision-mission"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-xs"
              >
                Vision &amp; Mission
              </a>
              <a
                href="#core-values"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-white text-slate-700 border border-slate-200 hover:border-teal-300 hover:text-teal-700 transition-colors"
              >
                Core Values (8)
              </a>
              <a
                href="#goals-priorities"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-white text-slate-700 border border-slate-200 hover:border-teal-300 hover:text-teal-700 transition-colors"
              >
                Goals &amp; Strategic Priorities
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
        {/* SECTION 1: Vision & Mission Side-by-Side Cards */}
        <section id="vision-mission" aria-labelledby="vision-mission-heading">
          <div className="sr-only">
            <h2 id="vision-mission-heading">Vision and Mission</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Vision Card */}
            <article className="group relative bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-cyan-300/80 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-teal-500" />
              <div className="absolute -right-8 -bottom-8 text-cyan-50/90 pointer-events-none transition-transform duration-500 group-hover:scale-105">
                <Eye className="w-44 h-44" strokeWidth={1.25} />
              </div>

              <div className="relative">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-700 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-300">
                    <Eye className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full">
                    Our Aspiration
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
                  Vision
                </h2>

                <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal">
                  “To be a trusted, inclusive and innovative microfinance institution
                  contributing to sustainable economic prosperity.”
                </p>
              </div>

              <div className="relative mt-8 pt-5 border-t border-slate-100 flex items-center gap-4 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                  Trusted
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                  Inclusive
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                  Innovative
                </span>
              </div>
            </article>

            {/* Mission Card */}
            <article className="group relative bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-teal-300/80 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-600 to-emerald-500" />
              <div className="absolute -right-8 -bottom-8 text-teal-50/90 pointer-events-none transition-transform duration-500 group-hover:scale-105">
                <Target className="w-44 h-44" strokeWidth={1.25} />
              </div>

              <div className="relative">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                    Our Purpose
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
                  Mission
                </h2>

                <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal">
                  “To empower underserved communities through responsible financial
                  services, entrepreneurship development, financial literacy and
                  technology-enabled solutions.”
                </p>
              </div>

              <div className="relative mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                  Responsible Finance
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                  Entrepreneurship
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                  Financial Literacy
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 2: Core Values */}
        <section id="core-values" aria-labelledby="core-values-heading" className="scroll-mt-8">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 lg:p-12">
            {/* Section Header & Intro */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-100">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Cultural Foundation</span>
                </div>
                <h2
                  id="core-values-heading"
                  className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
                >
                  Core Values
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  At Mahuli Laghubitta, our values define who we are and guide
                  everything we do. Integrity, Member First, Financial Inclusion,
                  Excellence, Innovation, Accountability, Teamwork and Sustainability
                  are the foundation of our culture, our decisions and our commitment
                  to creating lasting value for our members and communities.
                </p>
              </div>

              {/* Controls: Filter & View Toggle (Cards vs Table) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter values..."
                    aria-label="Filter core values"
                    className="w-full sm:w-48 pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all"
                  />
                </div>

                <div
                  role="group"
                  aria-label="Core Values Display Format"
                  className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200/60"
                >
                  <button
                    type="button"
                    onClick={() => setValuesView('grid')}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      valuesView === 'grid'
                        ? 'bg-white text-teal-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Cards</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setValuesView('table')}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      valuesView === 'table'
                        ? 'bg-white text-teal-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" />
                    <span>Table</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Empty Search Feedback */}
            {filteredValues.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-slate-500 text-sm">
                  No core values matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-3 text-sm font-medium text-teal-700 hover:text-teal-800 underline underline-offset-4 cursor-pointer"
                >
                  Reset filter
                </button>
              </div>
            ) : valuesView === 'grid' ? (
              /* 8-Card Grid View */
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredValues.map((value, idx) => {
                  const IconComponent = value.icon;
                  return (
                    <div
                      key={value.id}
                      className="group relative flex flex-col justify-between rounded-2xl bg-slate-50/70 hover:bg-white p-6 border border-slate-200/80 hover:border-teal-300 shadow-2xs hover:shadow-md transition-all duration-200"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/80 text-teal-700 flex items-center justify-center shadow-2xs group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-colors duration-200">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-mono font-semibold text-slate-400 group-hover:text-teal-600 transition-colors">
                            0{idx + 1}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-800 transition-colors">
                          {value.title}
                        </h3>

                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {value.statement}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 group-hover:text-teal-600 transition-colors">
                          {value.tag}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Clean Institutional Table View (Modernizing the original HTML table) */
              <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th
                        scope="col"
                        className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-slate-600 w-16"
                      >
                        #
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-slate-600 w-1/3"
                      >
                        Core Value
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Statement
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 bg-white">
                    {filteredValues.map((value, idx) => {
                      const IconComponent = value.icon;
                      return (
                        <tr
                          key={value.id}
                          className="hover:bg-teal-50/40 transition-colors"
                        >
                          <td className="py-4 px-5 text-xs font-mono font-semibold text-slate-400">
                            0{idx + 1}
                          </td>
                          <td className="py-4 px-5">
                            <div className="flex items-center gap-3">
                              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-teal-50 text-teal-700 shrink-0">
                                <IconComponent className="w-4 h-4" />
                              </span>
                              <span className="font-semibold text-slate-900">
                                {value.title}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-5 text-sm sm:text-base text-slate-600">
                            {value.statement}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Paired Section for Our Goals & Strategic Priorities */}
        <section
          id="goals-priorities"
          aria-labelledby="goals-priorities-heading"
          className="scroll-mt-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-700 mb-2">
                <Compass className="w-4 h-4" />
                <span>Strategic Roadmap</span>
              </div>
              <h2
                id="goals-priorities-heading"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
              >
                Our Goals &amp; Strategic Priorities
              </h2>
            </div>

            {/* Optional Filter Pill for Focus Mode */}
            <div
              role="group"
              aria-label="Filter Goals and Priorities View"
              className="inline-flex self-start sm:self-auto rounded-xl bg-white p-1 border border-slate-200 shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setStrategyTab('both')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  strategyTab === 'both'
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Side-by-Side
              </button>
              <button
                type="button"
                onClick={() => setStrategyTab('goals')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  strategyTab === 'goals'
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Our Goals
              </button>
              <button
                type="button"
                onClick={() => setStrategyTab('priorities')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  strategyTab === 'priorities'
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Strategic Priorities
              </button>
            </div>
          </div>

          <div
            className={`grid gap-8 ${
              strategyTab === 'both'
                ? 'grid-cols-1 lg:grid-cols-2'
                : 'grid-cols-1 max-w-3xl mx-auto'
            }`}
          >
            {/* Column 1: Our Goals */}
            {(strategyTab === 'both' || strategyTab === 'goals') && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
                <div className="px-6 sm:px-8 py-6 bg-gradient-to-r from-teal-700 to-cyan-700 text-white flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal-100">
                      Institutional Objectives
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold mt-0.5">
                      Our Goals
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-xs flex items-center justify-center border border-white/20">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                </div>

                <ul className="divide-y divide-slate-100 p-3 sm:p-4 flex-1">
                  {goals.map((goal) => {
                    const IconComponent = goal.icon;
                    return (
                      <li
                        key={goal.number}
                        className="group flex items-center justify-between gap-4 p-3.5 sm:p-4 rounded-xl hover:bg-teal-50/60 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-teal-50 text-teal-700 font-mono text-xs font-bold border border-teal-100 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-colors shrink-0">
                            {goal.number}
                          </span>
                          <span className="text-base font-semibold text-slate-800 group-hover:text-slate-950">
                            {goal.title}
                          </span>
                        </div>

                        <IconComponent className="w-4 h-4 text-slate-400 group-hover:text-teal-600 shrink-0 transition-colors" />
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Column 2: Strategic Priorities */}
            {(strategyTab === 'both' || strategyTab === 'priorities') && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
                <div className="px-6 sm:px-8 py-6 bg-slate-900 text-white flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      Key Focus Areas
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold mt-0.5">
                      Strategic Priorities
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center border border-white/15">
                    <ArrowUpRight className="w-6 h-6 text-cyan-300" />
                  </div>
                </div>

                <ul className="divide-y divide-slate-100 p-3 sm:p-4 flex-1">
                  {strategicPriorities.map((priority) => {
                    const IconComponent = priority.icon;
                    return (
                      <li
                        key={priority.number}
                        className="group flex items-center justify-between gap-4 p-3.5 sm:p-4 rounded-xl hover:bg-cyan-50/60 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-50 text-cyan-700 font-mono text-xs font-bold border border-cyan-100 group-hover:bg-cyan-600 group-hover:text-white group-hover:border-cyan-600 transition-colors shrink-0">
                            {priority.number}
                          </span>
                          <span className="text-base font-semibold text-slate-800 group-hover:text-slate-950">
                            {priority.title}
                          </span>
                        </div>

                        <IconComponent className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 shrink-0 transition-colors" />
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Clean Corporate Footer */}
      <footer className="bg-white border-t border-slate-200/80 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
            <span className="font-semibold text-slate-800">Mahuli Laghubitta</span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline">
              Trusted, Inclusive &amp; Innovative Microfinance
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Mission, Vision, Core Values &amp; Strategic Direction
          </p>
        </div>
      </footer>
    </div>
  );
}

/**
 * Custom inline SVG icon for Social Impact to ensure crisp rendering alongside Lucide icons
 */
function HandHeartIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
      <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
      <path d="m2 15 6 6" />
      <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
    </svg>
  );
}