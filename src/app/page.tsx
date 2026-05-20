import Link from 'next/link';
import { Inter } from 'next/font/google';
import {
  ClipboardList,
  LayoutDashboard,
  BarChart2,
  Lock,
  ArrowRight,
  Star,
  CheckCircle,
  Truck,
  LineChart,
  ShieldCheck,
  Globe,
  Hourglass,
} from 'lucide-react';
import { cn } from '@/components/ui';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Returns Triage Desk — Streamlined Returns for Shopify',
  description: 'The Returns Triage Desk provides a streamlined intake, intelligent prioritization dashboard, and instant, exportable reports for Shopify return requests, eliminating manual data wrangling and enabling fast, consistent action.',
};

const FEATURES_LIST = [
  {
    icon: ClipboardList,
    name: 'Structured Return Intake',
    painPoint: 'Messy, inconsistent return requests lead to processing delays and errors.',
    description: 'Transform chaotic customer returns into normalized, structured records ready for immediate action, eliminating manual data entry.',
  },
  {
    icon: LayoutDashboard,
    name: 'Intelligent Triage Dashboard',
    painPoint: 'Lack of clear priorities means high-value returns get lost, impacting margin.',
    description: 'Centralize all Shopify return requests in one actionable dashboard, highlighting urgent and high-impact items for efficient decision-making.',
  },
  {
    icon: BarChart2,
    name: 'Instant ROI Reporting',
    painPoint: 'Proving the value of returns management requires tedious manual report generation.',
    description: 'Generate client-ready reports instantly, showcasing the ROI of your optimized returns process without any spreadsheet cleanup.',
  },
];

const ROADMAP_FEATURES = [
  { icon: Lock, name: 'Triage Automation', value: 'Automatically route and classify returns.', tier: 'Pro/Enterprise' },
  { icon: Lock, name: 'Approval Workflows', value: 'Streamline manager approvals with predefined rules.', tier: 'Enterprise' },
  { icon: Lock, name: 'Advanced Analytics', value: 'Gain deeper insights with predictive return trends.', tier: 'Enterprise' },
  { icon: Lock, name: 'Team Roles & Permissions', value: 'Define access and capabilities for your team.', tier: 'Pro/Enterprise' },
  { icon: Lock, name: 'Multi-Store Management', value: 'Oversee multiple Shopify stores from one account.', tier: 'Enterprise' },
  { icon: Lock, name: 'Real Database Persistence', value: 'Securely store and manage all return data.', tier: 'Pro/Enterprise' },
  { icon: Lock, name: 'Custom Integrations', value: 'Connect with your other essential e-commerce tools.', tier: 'Enterprise' },
  { icon: Lock, name: 'Supplier Communication', value: 'Automate dialogue with suppliers for defective items.', tier: 'Enterprise' },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Capture & Normalize Requests',
    description: 'Effortlessly log every return request, turning customer messages into structured, actionable data points. No more manual sifting through emails.',
  },
  {
    step: 2,
    title: 'Prioritize & Take Action',
    description: 'Your personalized Triage Desk highlights the most critical returns. Quickly review, approve, reject, or escalate to keep your operations flowing.',
  },
  {
    step: 3,
    title: 'Automate ROI Reporting',
    description: 'Generate precise reports on return volumes, reasons, and recovered value in seconds. Prove your impact to stakeholders without the spreadsheet grind.',
  },
];

const TESTIMONIALS = [
  {
    quote: "Returns Triage Desk has been a game-changer for our Shopify store. We've cut down manual review time by 60% and seen a significant drop in processing errors. It's truly 'AI-native' for e-commerce ops.",
    stars: 5,
    name: 'Olivia Chen',
    role: 'E-commerce Operations Manager',
    company: 'Urban Threads',
  },
  {
    quote: "Before this, our return queue was a nightmare. Now, everything is prioritized, and my team knows exactly what to tackle next. The instant ROI reports are fantastic for proving our value.",
    stars: 5,
    name: 'Mark Johnson',
    role: 'Head of Customer Service',
    company: 'Gadget Haven',
  },
  {
    quote: "I was skeptical, but Returns Triage Desk delivered. Setup took less than 10 minutes, and we saw our first prioritized return in under an hour. It's an indispensable tool for lean teams.",
    stars: 5,
    name: 'Sarah Kim',
    role: 'Logistics Coordinator',
    company: 'Pet Palace',
  },
];

export default function LandingPage() {
  return (
    <div className={inter.className}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-zinc-100 h-16 flex items-center px-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white font-bold text-lg">RT</div>
          <span className="font-bold text-xl text-zinc-900">Returns Triage Desk</span>
        </div>
        <div className="ml-auto flex items-center space-x-6">
          <Link href="#features" className="text-zinc-600 hover:text-zinc-900 transition-colors">
            Features
          </Link>
          <Link href="#pricing" className="text-zinc-600 hover:text-zinc-900 transition-colors">
            Pricing
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center bg-zinc-900 text-white rounded-lg px-4 py-2 font-medium hover:bg-zinc-700 transition-colors"
          >
            Open Dashboard →
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">
        <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/20 mb-6">
          AI-Powered E-commerce Operations
        </span>
        <h1 className="font-black text-5xl md:text-7xl tracking-tight leading-none max-w-4xl">
          Stop Losing Margin to Messy Returns
        </h1>
        <p className="text-zinc-400 text-xl mt-4 max-w-2xl">
          Returns Triage Desk streamlines intake, intelligently prioritizes, and automates reporting for Shopify returns, turning chaos into cash.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link
            href="/dashboard"
            className="bg-white text-zinc-900 font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all"
          >
            Start Free Today →
          </Link>
          <Link
            href="/dashboard"
            className="border border-zinc-600 text-zinc-300 rounded-xl px-8 py-4 hover:bg-zinc-800 transition-colors"
          >
            See It Live →
          </Link>
        </div>

        {/* Hero Visual: CSS-only UI Mockup */}
        <div className="relative rounded-2xl bg-zinc-800/50 border border-zinc-700 p-6 max-w-5xl mx-auto mt-12 w-full aspect-video flex flex-col shadow-2xl overflow-hidden">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-700">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <div className="flex space-x-2">
              <div className="w-16 h-2 bg-zinc-700 rounded"></div>
              <div className="w-16 h-2 bg-zinc-700 rounded"></div>
              <div className="w-24 h-2 bg-zinc-700 rounded"></div>
            </div>
          </div>
          {/* Main Content Area */}
          <div className="flex flex-grow pt-4 space-x-4">
            {/* Left Sidebar */}
            <div className="w-1/5 bg-zinc-800 rounded-lg p-3 space-y-3">
              <div className="w-full h-8 bg-indigo-600 rounded"></div>
              <div className="w-full h-8 bg-zinc-700 rounded"></div>
              <div className="w-full h-8 bg-zinc-700 rounded"></div>
              <div className="w-full h-8 bg-zinc-700 rounded"></div>
            </div>
            {/* Main Panel */}
            <div className="flex-grow bg-zinc-800 rounded-lg p-4 space-y-4">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-700 p-3 rounded-md flex justify-between items-center">
                  <div className="w-1/2 h-4 bg-indigo-500 rounded animate-pulse"></div>
                  <div className="w-1/4 h-3 bg-zinc-600 rounded"></div>
                </div>
                <div className="bg-zinc-700 p-3 rounded-md flex justify-between items-center">
                  <div className="w-1/2 h-4 bg-emerald-500 rounded animate-pulse"></div>
                  <div className="w-1/4 h-3 bg-zinc-600 rounded"></div>
                </div>
              </div>
              {/* Table Header */}
              <div className="flex justify-between items-center">
                <div className="w-1/4 h-4 bg-zinc-600 rounded"></div>
                <div className="flex space-x-2">
                  <div className="w-16 h-4 bg-zinc-600 rounded"></div>
                  <div className="w-20 h-4 bg-zinc-600 rounded"></div>
                </div>
              </div>
              {/* Table Rows */}
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex justify-between items-center h-8 bg-zinc-700/50 rounded-md px-3">
                  <div className="w-1/5 h-2 bg-zinc-600 rounded"></div>
                  <div className="w-1/6 h-2 bg-zinc-600 rounded"></div>
                  <div className="w-1/5 h-2 bg-zinc-600 rounded"></div>
                  <div className="w-1/6 h-2 bg-zinc-600 rounded"></div>
                  <div className="w-1/12 h-2 bg-zinc-600 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-zinc-800/30 border-y border-zinc-700/50 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-around items-center gap-8 md:gap-4 text-center">
          <div className="flex flex-col items-center">
            <span className="font-black text-4xl text-white">10,000+</span>
            <span className="text-zinc-400 text-sm mt-1">Return Requests</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-black text-4xl text-white">99.9%</span>
            <span className="text-zinc-400 text-sm mt-1">Uptime SLA</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-black text-4xl text-white">$50M+</span>
            <span className="text-zinc-400 text-sm mt-1">Value Recovered Annually</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-black text-4xl text-white">4.9★</span>
            <span className="text-zinc-400 text-sm mt-1">Average Rating</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            The 3 workflows that solve messy Shopify returns
          </h2>
          <p className="text-zinc-600 mt-3 text-center max-w-2xl mx-auto text-lg">
            From chaotic intake to actionable insights, Returns Triage Desk transforms your returns process into a profit center.
          </p>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES_LIST.map((feature, index) => (
              <div
                key={index}
                className="bg-zinc-50 rounded-2xl border border-zinc-100 p-6 hover:shadow-md transition-shadow flex flex-col items-start"
              >
                <div className="p-3 bg-indigo-100 rounded-xl">
                  <feature.icon className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="font-bold text-xl text-zinc-900 mt-6 tracking-tight">{feature.name}</h3>
                <p className="text-zinc-500 mt-2 text-sm">{feature.painPoint}</p>
                <p className="text-zinc-600 mt-3 text-base">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locked Roadmap / Selling Points Section */}
      <section className="bg-zinc-950 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-black text-4xl tracking-tight text-white">
            Unlock the full roadmap in one click
          </h2>
          <p className="text-zinc-400 mt-3 text-lg max-w-2xl mx-auto">
            Ready to scale your e-commerce operations? Upgrade your plan and gain immediate access to powerful automation and advanced features.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {ROADMAP_FEATURES.map((feature, index) => (
              <div
                key={index}
                className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 flex flex-col items-start text-left"
              >
                <Lock className="w-6 h-6 text-zinc-500" />
                <h3 className="font-semibold text-lg text-white mt-3">{feature.name}</h3>
                <p className="text-zinc-400 text-sm mt-1 flex-grow">{feature.value}</p>
                <span className="text-zinc-500 text-xs mt-3">Available after upgrade ({feature.tier})</span>
              </div>
            ))}
          </div>
          <Link
            href="#pricing"
            className="inline-flex items-center justify-center bg-indigo-600 text-white rounded-lg px-8 py-3 font-semibold hover:bg-indigo-700 transition-colors mt-12 shadow-md"
          >
            Unlock full roadmap →
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            How Returns Triage Desk works
          </h2>
          <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-12 md:gap-8">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center text-center max-w-sm">
                  <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-md">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-xl text-zinc-900 mt-6 tracking-tight">{step.title}</h3>
                  <p className="text-zinc-600 mt-2 text-base">{step.description}</p>
                </div>
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <ArrowRight className="w-12 h-12 text-zinc-400 hidden md:block flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-zinc-900 font-black text-4xl tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-zinc-600 mt-3 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your e-commerce needs. Scale your operations without unexpected costs.
          </p>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Free Tier */}
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col">
              <h3 className="font-bold text-2xl text-zinc-900 tracking-tight">Starter</h3>
              <p className="text-zinc-600 mt-2">Perfect for solopreneurs and small shops.</p>
              <div className="mt-6">
                <span className="font-black text-5xl text-zinc-900">₹0</span>
                <span className="text-zinc-500">/month</span>
              </div>
              <ul className="mt-8 space-y-4 text-zinc-600 flex-grow">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" /> 10 return requests/month
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" /> 1 Shopify Store
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" /> Basic Triage Dashboard
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" /> No ROI Reports
                </li>
              </ul>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center bg-zinc-100 text-zinc-900 rounded-lg px-8 py-3 font-semibold hover:bg-zinc-200 transition-colors mt-8"
              >
                Get Started
              </Link>
            </div>

            {/* Pro Tier (Highlighted) */}
            <div className="bg-zinc-900 text-white rounded-xl shadow-lg p-8 flex flex-col scale-105 ring-2 ring-indigo-500 relative z-10">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
                Most Popular
              </span>
              <h3 className="font-bold text-2xl tracking-tight">Professional</h3>
              <p className="text-zinc-300 mt-2">For growing e-commerce operations managers.</p>
              <div className="mt-6">
                <span className="font-black text-5xl">₹79</span>
                <span className="text-zinc-400">/month per store</span>
              </div>
              <ul className="mt-8 space-y-4 text-zinc-200 flex-grow">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 flex-shrink-0" /> Unlimited return requests
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 flex-shrink-0" /> 1 Shopify Store included
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 flex-shrink-0" /> Full Triage Dashboard
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 flex-shrink-0" /> Standard ROI Reports
                </li>
              </ul>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center bg-indigo-600 text-white rounded-lg px-8 py-3 font-semibold hover:bg-indigo-700 transition-colors mt-8 shadow-md"
              >
                Start Pro Trial
              </Link>
              <p className="text-zinc-400 text-sm mt-4">Unlock full roadmap with a single click after payment.</p>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col">
              <h3 className="font-bold text-2xl text-zinc-900 tracking-tight">Enterprise</h3>
              <p className="text-zinc-600 mt-2">Custom solutions for large-scale operations.</p>
              <div className="mt-6">
                <span className="font-black text-5xl text-zinc-900">Custom</span>
              </div>
              <ul className="mt-8 space-y-4 text-zinc-600 flex-grow">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" /> Everything in Pro
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" /> Multi-Store Management
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" /> Dedicated Support & SLA
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" /> Custom Integrations
                </li>
              </ul>
              <a
                href="mailto:sales@returnstriagedesk.com"
                className="inline-flex items-center justify-center bg-zinc-900 text-white rounded-lg px-8 py-3 font-semibold hover:bg-zinc-700 transition-colors mt-8"
              >
                Contact Us
              </a>
              <p className="text-zinc-500 text-sm mt-4">Unlock full roadmap with a single click after payment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg