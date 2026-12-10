import React, { useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import {
  Search,
  MousePointerClick,
  Share2,
  PenTool,
  Megaphone,
  BarChart3,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Target,
  Zap,
  ShieldCheck,
  ChevronRight,
  Globe
} from 'lucide-react'

import AuthFloatingButtons from '../components/AuthFloatingButtons'
import { Example } from '../components/Corn'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { NavbarDemo } from '../components/navbar/Navbar2'
import ScrollButtons from '../components/TopBottomButtons'
import SocialLinks from '../components/SocialLinks'

const MotionDiv = motion.div
const MotionPath = motion.path

const channelsData = [
  {
    id: 'seo',
    step: '01',
    title: 'Search Engine Optimization (SEO)',
    subtitle: 'Organic Rankings & Technical Authority',
    icon: Search,
    badge: 'Long-Term Compounding',
    metricLabel: 'Focus',
    metricValue: 'Top-3 SERP Intent',
    summary:
      'Capture high-intent buyers actively searching for your products and services without paying for every click.',
    items: [
      'Keyword research & On-page / Off-page SEO',
      'Technical SEO & Core Web Vitals speed audit',
      'Local SEO & Google Business Profile optimization',
      'High-authority editorial backlink building'
    ],
    tools: ['Search Console', 'Ahrefs', 'Schema.org']
  },
  {
    id: 'ppc',
    step: '02',
    title: 'Pay-Per-Click (PPC) Advertising',
    subtitle: 'Precision Paid Search & Retargeting',
    icon: MousePointerClick,
    badge: 'Immediate Pipeline',
    metricLabel: 'Focus',
    metricValue: 'High-ROAS Bidding',
    summary:
      'Launch laser-targeted Google, Bing, and Display campaigns engineered around qualified cost-per-lead.',
    items: [
      'Google Ads & Bing Search intent campaigns',
      'Dynamic remarketing & Display Advertising',
      'Conversion tracking & A/B landing page tests',
      'Negative keyword sculpting & bid optimization'
    ],
    tools: ['Google Ads', 'Tag Manager', 'Looker Studio']
  },
  {
    id: 'smm',
    step: '03',
    title: 'Social Media Marketing (SMM)',
    subtitle: 'Paid Social, Reels & Community',
    icon: Share2,
    badge: 'Audience Demand',
    metricLabel: 'Focus',
    metricValue: 'Thumb-Stopping Creative',
    summary:
      'Build brand recall and capture demand across Meta, Instagram, LinkedIn, and X with scroll-stopping creative.',
    items: [
      'Targeted Meta, LinkedIn & X ad campaigns',
      'Creative visual design & short-form Reels',
      'Active community management & engagement',
      'Creator partnerships & paid social amplification'
    ],
    tools: ['Meta Business', 'LinkedIn Ads', 'Canva / Figma']
  },
  {
    id: 'content',
    step: '04',
    title: 'Content Marketing & Copywriting',
    subtitle: 'Persuasive Copy & Lead Magnets',
    icon: PenTool,
    badge: 'Trust & Authority',
    metricLabel: 'Focus',
    metricValue: 'Conversion Copy',
    summary:
      'Turn complex B2B and consumer value propositions into clear, persuasive pages, blogs, and email sequences.',
    items: [
      'SEO-driven pillar blogs & thought leadership',
      'High-converting landing page wireframes & copy',
      'Case studies, whitepapers & buyer guides',
      'Automated email & WhatsApp nurture funnels'
    ],
    tools: ['HubSpot', 'Mailchimp', 'Notion CMS']
  },
  {
    id: 'brand',
    step: '05',
    title: 'Brand Positioning & Management',
    subtitle: 'Identity, Reviews & Video Strategy',
    icon: Megaphone,
    badge: 'Market Differentiation',
    metricLabel: 'Focus',
    metricValue: 'Category Leadership',
    summary:
      'Stand out in crowded markets with cohesive brand messaging, strong online reviews, and consistent visual storytelling.',
    items: [
      'Brand voice, positioning & competitor mapping',
      'Online reputation & verified review curation',
      'Short-form video & Reels production strategy',
      'Multi-channel monthly editorial calendars'
    ],
    tools: ['Brand Kit', 'Google Reviews', 'YouTube']
  },
  {
    id: 'cro',
    step: '06',
    title: 'Analytics & CRO',
    subtitle: 'GA4 Attribution & Funnel Speed',
    icon: BarChart3,
    badge: 'Revenue Multiplier',
    metricLabel: 'Focus',
    metricValue: 'Zero Wasted Spend',
    summary:
      'Eliminate funnel leaks using GA4 event tracking, user heatmaps, and continuous landing page optimization.',
    items: [
      'Google Analytics 4 (GA4) server/event tracking',
      'User scroll heatmaps & session replay audits',
      'Checkout & lead-form friction removal',
      'Transparent weekly ROI & attribution reports'
    ],
    tools: ['GA4', 'Microsoft Clarity', 'Hotjar']
  }
]

const goalConfigs = [
  {
    id: 'leads',
    label: 'Generate Qualified Leads',
    tagline: 'Best for B2B SaaS, Real Estate, Education & Service Brands',
    mix: [
      { channel: 'Google Search PPC', share: '45%', role: 'Capture active high-intent buyers' },
      { channel: 'Technical & Local SEO', share: '30%', role: 'Build compounding organic pipeline' },
      { channel: 'Landing Page CRO', share: '25%', role: 'Maximize form & call conversions' }
    ]
  },
  {
    id: 'roas',
    label: 'Scale Sales & ROAS',
    tagline: 'Best for E-Commerce, D2C & Product Catalogs',
    mix: [
      { channel: 'Meta Reels & Catalog Ads', share: '45%', role: 'Drive impulse & discovery traffic' },
      { channel: 'Google Shopping & PMax', share: '35%', role: 'Capture ready-to-buy shoppers' },
      { channel: 'Email & Retargeting', share: '20%', role: 'Recover carts & boost repeat LTV' }
    ]
  },
  {
    id: 'brand',
    label: 'Build Brand Authority',
    tagline: 'Best for New Launches, Multi-Branch & Market Leaders',
    mix: [
      { channel: 'Social Storytelling & Video', share: '40%', role: 'Expand regional & national reach' },
      { channel: 'Content & PR Clusters', share: '35%', role: 'Own category search topics' },
      { channel: 'Reputation & LinkedIn B2B', share: '25%', role: 'Convert trust into inbound deals' }
    ]
  }
]

const ecosystemStack = [
  'Google Ads',
  'Meta Business Suite',
  'Google Analytics 4',
  'Search Console',
  'LinkedIn Campaign Manager',
  'Microsoft Clarity',
  'WhatsApp Business API',
  'Looker Studio'
]

function DigitalMarketing() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  })

  const [showAuthButtons] = useState(true)
  const [activeChannelIdx, setActiveChannelIdx] = useState(0)
  const [activeGoalIdx, setActiveGoalIdx] = useState(0)
  const [heroMouse, setHeroMouse] = useState({ x: 300, y: 200 })

  const activeChannel = channelsData[activeChannelIdx]
  const ActiveIcon = activeChannel.icon
  const activeGoal = goalConfigs[activeGoalIdx]

  const handleHeroMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setHeroMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <main className='overflow-x-hidden w-full bg-white font-in text-slate-800'>
      <Helmet>
        <title>
          Digital Marketing Agency | SEO, PPC & Social Media Services | Pisoft
        </title>
        <meta
          name='description'
          content='Pisoft Informatics is a top digital marketing agency delivering custom growth strategies. See how our services drive traffic, leads, and sales for your business.'
        />
        <meta
          property='og:title'
          content='Digital Marketing Agency | SEO, PPC & Social Media Services | Pisoft'
        />
        <meta
          property='og:description'
          content='Pisoft Informatics is a top digital marketing agency delivering custom growth strategies. See how our services drive traffic, leads, and sales for your business.'
        />
        <meta
          property='og:url'
          content='https://Pisoftinformatics.com/DigitalMarketing'
        />
        <link
          rel='canonical'
          href='https://Pisoftinformatics.com/DigitalMarketing'
        />
      </Helmet>

      {/* Scroll Progress Bar */}
      <MotionDiv
        style={{ scaleX: smoothProgress }}
        className='fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] pointer-events-none'
      />

      <SocialLinks className='hidden lg:block' />

      {/* Desktop Navbar + Auth Buttons */}
      <div className='fixed top-0 left-0 w-full pt-2 px-4 xl:px-8 z-50 hidden lg:block'>
        <AnimatePresence>
          {showAuthButtons && (
            <MotionDiv
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.3 }}
            >
              <AuthFloatingButtons />
            </MotionDiv>
          )}
        </AnimatePresence>

        <div className='flex items-center justify-end lg:justify-center'>
          <Navbar className='hidden lg:block' />
          <NavbarDemo />
        </div>
      </div>

      {/* Mobile Nav */}
      <div className='fixed left-2 top-2 z-50 lg:hidden'>
        <Navbar />
      </div>
      <div className='fixed top-4 right-4 z-50 max-w-[90%] sm:max-w-none lg:hidden'>
        <Example />
      </div>
      {showAuthButtons && (
        <div className='block lg:hidden'>
          <AuthFloatingButtons />
        </div>
      )}

      <ScrollButtons />

      {/* 1. FRAMED DARK EDITORIAL HERO CANVAS */}
      <section className='pt-24 sm:pt-28 lg:pt-36 px-3 sm:px-5 lg:px-8 xl:px-10'>
        <div
          onMouseMove={handleHeroMove}
          className='max-w-[1680px] mx-auto relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#060f2e] via-[#091642] to-[#170e3b] text-white border border-blue-900/60 shadow-[0_32px_80px_-20px_rgba(9,22,66,0.55)] p-6 sm:p-9 lg:p-12 2xl:p-14'
        >
          {/* Cursor-Tracked Spotlight */}
          <div
            aria-hidden='true'
            className='pointer-events-none absolute -inset-px transition-opacity duration-300'
            style={{
              background: `radial-gradient(560px circle at ${heroMouse.x}px ${heroMouse.y}px, rgba(0, 180, 255, 0.14), transparent 70%)`
            }}
          />
          <div className='pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#8B2CF5]/25 blur-3xl' />
          <div className='pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#00B4FF]/20 blur-3xl' />

          <div className='relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center'>
            {/* Left: Bold Editorial Copy */}
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className='lg:col-span-6 space-y-5'
            >
              <div className='inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-300'>
                <span className='h-2 w-2 rounded-full bg-[#00B4FF] animate-pulse' />
                <span>Pisoft Growth Studio • Mohali</span>
              </div>

              <h1 className='font-INB text-3xl sm:text-5xl lg:text-[3.3rem] 2xl:text-6xl text-white leading-[1.08] tracking-tight'>
                We Engineer{' '}
                <span className='bg-gradient-to-r from-[#00B4FF] via-[#60A5FA] to-[#C084FC] bg-clip-text text-transparent'>
                  Digital Growth
                </span>{' '}
                That Compounds.
              </h1>

              <p className='font-in text-sm sm:text-base xl:text-[17px] text-slate-300 leading-relaxed max-w-xl'>
                From technical SEO and high-ROAS Google &amp; Meta ad campaigns
                to conversion-engineered landing pages—we build full-funnel
                marketing engines that turn attention into measurable revenue.
              </p>

              <div className='pt-1 flex flex-wrap items-center gap-3'>
                <Link
                  to='/contact'
                  className='inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] hover:shadow-[0_0_28px_rgba(0,180,255,0.45)] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-all duration-300'
                >
                  <span>Book a Free Growth Audit</span>
                  <ArrowUpRight className='h-4 w-4' />
                </Link>
                <a
                  href='#channels'
                  className='inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors'
                >
                  <span>Explore Channels</span>
                </a>
              </div>

              {/* Compact Trust Bar */}
              <div className='pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300'>
                {[
                  'GA4 & Server Tracking',
                  'Weekly A/B Creative Sprints',
                  '100% Transparent ROAS'
                ].map((item) => (
                  <div key={item} className='flex items-center gap-1.5'>
                    <CheckCircle2 className='h-3.5 w-3.5 text-[#00B4FF]' />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </MotionDiv>

            {/* Right: Live Glassmorphic Growth Telemetry + Studio Visual */}
            <MotionDiv
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className='lg:col-span-6 space-y-3'
            >
              {/* Top Glass Telemetry Card with Animated SVG Curve */}
              <div className='rounded-2xl bg-white/[0.07] backdrop-blur-xl border border-white/15 p-4 sm:p-5 shadow-xl'>
                <div className='flex items-center justify-between gap-3 mb-3'>
                  <div className='flex items-center gap-2.5'>
                    <div className='h-9 w-9 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#8B2CF5] flex items-center justify-center text-white'>
                      <TrendingUp className='h-4 w-4' />
                    </div>
                    <div>
                      <div className='text-[11px] uppercase tracking-wider text-sky-300 font-bold'>
                        Full-Funnel Telemetry
                      </div>
                      <div className='font-INB text-sm sm:text-base text-white'>
                        Traffic → Qualified Pipeline → Revenue
                      </div>
                    </div>
                  </div>
                  <span className='rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300'>
                    LIVE OPTIMIZATION
                  </span>
                </div>

                {/* Animated SVG Growth Curve */}
                <div className='h-24 sm:h-28 w-full rounded-xl bg-[#071133]/80 border border-white/10 p-2 overflow-hidden'>
                  <svg viewBox='0 0 400 90' className='w-full h-full' fill='none'>
                    <defs>
                      <linearGradient id='dmGrad' x1='0' y1='0' x2='1' y2='0'>
                        <stop offset='0%' stopColor='#00B4FF' />
                        <stop offset='100%' stopColor='#C084FC' />
                      </linearGradient>
                    </defs>
                    <MotionPath
                      d='M 10 78 C 65 72, 95 54, 150 58 C 210 62, 245 30, 305 26 C 345 23, 370 12, 392 8'
                      stroke='url(#dmGrad)'
                      strokeWidth='3.5'
                      strokeLinecap='round'
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.4, ease: 'easeOut' }}
                    />
                    <circle cx='392' cy='8' r='4.5' fill='#00B4FF' />
                  </svg>
                </div>
              </div>

              {/* Bottom Visual Frame */}
              <div className='relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/15 group'>
                <img
                  src='/digitalmarket.webp'
                  alt='Pisoft Digital Marketing Studio'
                  className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-[#060f2e]/90 via-[#060f2e]/20 to-transparent' />
                <div className='absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2'>
                  <div className='inline-flex items-center gap-1.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/20 px-3 py-1 text-xs font-semibold text-white'>
                    <Globe className='h-3.5 w-3.5 text-[#00B4FF]' />
                    <span>Google • Meta • LinkedIn • SEO</span>
                  </div>
                  <span className='text-[11px] font-bold text-sky-300'>
                    Mohali &amp; Global Campaigns
                  </span>
                </div>
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* 2. ECOSYSTEM TOOLS STRIP */}
      <section className='py-5 px-4 sm:px-6 lg:px-10'>
        <div className='max-w-[1680px] mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3'>
          <span className='text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1'>
            Powered By:
          </span>
          {ecosystemStack.map((tool) => (
            <span
              key={tool}
              className='rounded-full bg-slate-50 border border-slate-200/80 px-3.5 py-1 text-xs font-medium text-[#091642]'
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE 6-CHANNEL SPLIT SHOWCASE (LIGHT-BLUE STUDIO CONTAINER) */}
      <section
        id='channels'
        className='w-full py-6 lg:py-8 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'
      >
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto'>
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className='flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-5'
          >
            <div>
              <div className='inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-2'>
                <Sparkles className='h-3.5 w-3.5' />
                <span>6 Core Growth Pillars</span>
              </div>
              <h2 className='font-INB text-3xl sm:text-4xl lg:text-5xl text-[#091642] leading-tight'>
                Interactive{' '}
                <span className='bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] bg-clip-text text-transparent'>
                  Channel Architecture
                </span>
              </h2>
            </div>

            <p className='font-in text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed'>
              Select any marketing discipline below to inspect deliverables,
              tooling, and strategic outcomes.
            </p>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className='rounded-3xl bg-gradient-to-br from-sky-100/90 via-blue-50 to-indigo-100/80 border border-sky-200/90 p-4 sm:p-6 lg:p-7 shadow-[0_24px_60px_-20px_rgba(14,165,233,0.18)]'
          >
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch'>
              {/* Left: Dark Blue Interactive Channel Cards */}
              <div className='lg:col-span-5 flex flex-col justify-between gap-1.5'>
                {channelsData.map((ch, idx) => {
                  const Icon = ch.icon
                  const isActive = idx === activeChannelIdx
                  return (
                    <button
                      key={ch.id}
                      type='button'
                      onClick={() => setActiveChannelIdx(idx)}
                      onMouseEnter={() => setActiveChannelIdx(idx)}
                      className={`w-full text-left rounded-2xl p-2.5 sm:p-3 transition-all duration-300 flex items-center gap-3 cursor-pointer border ${
                        isActive
                          ? 'bg-gradient-to-r from-[#091642] via-[#132a73] to-[#1b368f] border-[#00B4FF] shadow-lg'
                          : 'bg-[#091642]/90 border-blue-900/60 hover:bg-[#0d1f59] hover:border-sky-400/50'
                      }`}
                    >
                      <div
                        className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                          isActive
                            ? 'bg-gradient-to-br from-[#00B4FF] to-[#8B2CF5] text-white shadow-[0_0_16px_rgba(0,180,255,0.45)]'
                            : 'bg-white/10 border border-white/15 text-sky-300'
                        }`}
                      >
                        <Icon className='h-4 w-4' />
                      </div>
                      <div className='min-w-0 flex-1'>
                        <div className='flex items-center gap-2'>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider ${
                              isActive ? 'text-[#00B4FF]' : 'text-sky-300/80'
                            }`}
                          >
                            {ch.step} • {ch.badge}
                          </span>
                        </div>
                        <div className='font-INB text-sm sm:text-base text-white truncate'>
                          {ch.title}
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? 'text-[#00B4FF] translate-x-0.5'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>

              {/* Right: Live Channel Detail Stage */}
              <div className='lg:col-span-7 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm'>
                <AnimatePresence mode='wait'>
                  <MotionDiv
                    key={activeChannel.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className='flex flex-col justify-between h-full gap-4'
                  >
                    <div className='flex items-start justify-between gap-3'>
                      <div>
                        <span className='inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200/80 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0EA5E9]'>
                          <ActiveIcon className='h-3 w-3' />
                          <span>{activeChannel.subtitle}</span>
                        </span>
                        <h3 className='font-INB text-2xl sm:text-3xl text-[#091642] mt-1.5'>
                          {activeChannel.title}
                        </h3>
                      </div>
                      <span className='font-INB text-3xl sm:text-4xl text-slate-200/80 select-none leading-none'>
                        {activeChannel.step}
                      </span>
                    </div>

                    <p className='font-in text-sm sm:text-base text-slate-600 leading-relaxed'>
                      {activeChannel.summary}
                    </p>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                      {activeChannel.items.map((item) => (
                        <div
                          key={item}
                          className='rounded-xl bg-sky-50/70 border border-sky-100 p-3 flex items-start gap-2.5'
                        >
                          <CheckCircle2 className='h-4 w-4 text-[#0EA5E9] mt-0.5 shrink-0' />
                          <span className='text-xs sm:text-sm font-medium text-[#091642]'>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className='pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3'>
                      <div className='flex flex-wrap items-center gap-1.5'>
                        <span className='text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1'>
                          Stack:
                        </span>
                        {activeChannel.tools.map((tool) => (
                          <span
                            key={tool}
                            className='rounded-lg bg-slate-100 border border-slate-200/70 px-2.5 py-1 text-[11px] font-semibold text-[#091642]'
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      <Link
                        to='/contact'
                        className='inline-flex items-center gap-2 rounded-full bg-[#091642] text-white hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] px-5 py-2 text-xs sm:text-sm font-semibold shadow-sm transition-all duration-300'
                      >
                        <span>Launch {activeChannel.step} Strategy</span>
                        <ArrowUpRight className='h-4 w-4' />
                      </Link>
                    </div>
                  </MotionDiv>
                </AnimatePresence>
              </div>
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* 4. INTERACTIVE GOAL-TO-CHANNEL MIX PLANNER */}
      <section className='w-full py-6 lg:py-8 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto rounded-3xl bg-white border border-slate-200/85 p-5 sm:p-8 shadow-[0_18px_45px_-18px_rgba(15,23,42,0.08)]'>
          <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6'>
            <div>
              <div className='inline-flex items-center gap-2 rounded-full bg-violet-50 border border-violet-200/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8B2CF5] mb-2'>
                <Target className='h-3.5 w-3.5' />
                <span>Smart Channel Mix</span>
              </div>
              <h2 className='font-INB text-2xl sm:text-3xl lg:text-4xl text-[#091642]'>
                Pick Your Primary Business Goal
              </h2>
            </div>

            <div className='flex flex-wrap gap-2'>
              {goalConfigs.map((goal, idx) => (
                <button
                  key={goal.id}
                  type='button'
                  onClick={() => setActiveGoalIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    activeGoalIdx === idx
                      ? 'bg-[#091642] text-white border-transparent shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {goal.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode='wait'>
            <MotionDiv
              key={activeGoal.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className='space-y-4'
            >
              <div className='text-xs sm:text-sm font-medium text-slate-500'>
                {activeGoal.tagline}
              </div>

              <div className='grid grid-cols-1 md:grid-cols-3 gap-3.5'>
                {activeGoal.mix.map((m) => (
                  <div
                    key={m.channel}
                    className='rounded-2xl bg-slate-50/90 border border-slate-200/80 p-5 flex flex-col justify-between gap-3'
                  >
                    <div className='flex items-center justify-between'>
                      <span className='font-INB text-lg text-[#091642]'>
                        {m.channel}
                      </span>
                      <span className='rounded-full bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] px-3 py-0.5 text-xs font-bold text-white'>
                        {m.share} Focus
                      </span>
                    </div>
                    <p className='text-xs sm:text-sm text-slate-600'>
                      {m.role}
                    </p>
                  </div>
                ))}
              </div>
            </MotionDiv>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. WHY PISOFT + CTA STUDIO BANNER */}
      <section className='w-full py-6 lg:py-8 pb-10 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-center rounded-3xl bg-gradient-to-r from-[#091642] via-[#122460] to-[#1d1148] text-white p-6 sm:p-8 lg:p-10 shadow-xl'>
          <div className='lg:col-span-5'>
            <div className='rounded-2xl overflow-hidden border border-white/15 h-56 sm:h-64'>
              <img
                src='/digital.webp'
                alt='Pisoft Digital Marketing Team'
                loading='lazy'
                className='w-full h-full object-cover'
              />
            </div>
          </div>

          <div className='lg:col-span-7 space-y-4'>
            <div className='inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300'>
              <Zap className='h-3.5 w-3.5 text-[#00B4FF]' />
              <span>Ready To Scale?</span>
            </div>

            <h2 className='font-INB text-2xl sm:text-3xl lg:text-4xl text-white'>
              Every Ad Rupee Tracked, Tested &amp; Maximized
            </h2>

            <p className='font-in text-sm sm:text-base text-slate-300 leading-relaxed'>
              Get a free 30-minute audit of your current SEO rankings, ad
              accounts, and landing page conversion leaks with our Mohali
              growth team.
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1'>
              {[
                {
                  icon: ShieldCheck,
                  title: '100% Data Ownership',
                  desc: 'Your ad accounts, analytics & pixels stay yours.'
                },
                {
                  icon: TrendingUp,
                  title: 'Continuous A/B Testing',
                  desc: 'Weekly creative, copy & funnel improvements.'
                }
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className='rounded-xl bg-white/[0.07] border border-white/10 p-3.5 flex items-start gap-3'
                  >
                    <Icon className='h-5 w-5 text-[#00B4FF] shrink-0 mt-0.5' />
                    <div>
                      <div className='font-INB text-sm text-white'>
                        {item.title}
                      </div>
                      <div className='text-xs text-slate-300'>{item.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className='pt-2'>
              <Link
                to='/contact'
                className='inline-flex items-center gap-2 rounded-full bg-white text-[#091642] hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] hover:text-white px-6 py-3 text-xs sm:text-sm font-semibold transition-all duration-300'
              >
                <span>Schedule Your Free Audit</span>
                <ArrowUpRight className='h-4 w-4' />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default DigitalMarketing
