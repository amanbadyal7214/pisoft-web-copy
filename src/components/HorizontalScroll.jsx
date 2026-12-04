import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Headphones,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp
} from 'lucide-react'

const MotionDiv = motion.div

const SpotlightCard = ({ children, className = '', dark = false }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <div
        className='pointer-events-none absolute inset-0 transition-opacity duration-300 z-10'
        style={{
          opacity: hovered ? 1 : 0,
          background: dark
            ? `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(0, 180, 255, 0.22), rgba(139, 44, 245, 0.16), transparent 65%)`
            : `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(0, 180, 255, 0.11), rgba(139, 44, 245, 0.08), transparent 65%)`
        }}
      />
      {children}
    </div>
  )
}

const FILTER_TABS = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'engineering', label: 'AI & Engineering' },
  { id: 'enterprise', label: 'Enterprise & Growth' }
]

const Horizontal = () => {
  const [activeTab, setActiveTab] = useState('all')

  const showErp = activeTab === 'all' || activeTab === 'enterprise'
  const showSoftware = activeTab === 'all' || activeTab === 'engineering'
  const showWeb = activeTab === 'all' || activeTab === 'engineering'
  const showApp = activeTab === 'all' || activeTab === 'engineering'
  const showMarketing = activeTab === 'all' || activeTab === 'enterprise'
  const showSupport = activeTab === 'all' || activeTab === 'enterprise'

  return (
    <section className='relative w-full overflow-hidden bg-[#fafbfe] py-6 sm:py-8 lg:py-9 text-slate-900 border-y border-slate-200/70'>
      {/* Soft Aurora Mesh Gradient Backdrop */}
      <div className='pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-sky-200/40 blur-[130px]' />
      <div className='pointer-events-none absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-violet-200/35 blur-[130px]' />
      <div className='pointer-events-none absolute -bottom-40 left-10 h-[420px] w-[420px] rounded-full bg-blue-200/30 blur-[120px]' />

      <div className='relative z-10 mx-auto w-full max-w-[1850px] px-5 sm:px-8 md:px-10 lg:px-14'>
        {/* Centered Luxury Editorial Header */}
        <div className='mx-auto max-w-4xl text-center pb-5 sm:pb-6'>
          <div className='inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#091642] shadow-xs border border-sky-200/80 mb-4'>
            <Sparkles className='h-3.5 w-3.5 text-[#0EA5E9]' />
            <span>Your Vision, Our Innovation • Core Capabilities</span>
          </div>

          <h2 className='font-INB text-3xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#091642]'>
            Elevate Your Business with{' '}
            <span className='block mt-1 bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] bg-clip-text text-transparent'>
              Next-Gen Tech &amp; AI Services
            </span>
          </h2>

          <p className='font-in mt-3.5 text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed'>
            From AI-ready custom software and enterprise ERP ecosystems to
            high-speed web, mobile, and digital growth—crafted for scale.
          </p>

          {/* Centered Filter Pills & Case Study CTA */}
          <div className='mt-6 flex flex-wrap items-center justify-center gap-3'>
            <div className='inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl bg-white p-1.5 shadow-sm border border-slate-200/90'>
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type='button'
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#091642]'
                    }`}
                  >
                    {isActive && (
                      <MotionDiv
                        layoutId='activeLuxuryTab'
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className='absolute inset-0 rounded-xl bg-gradient-to-r from-[#091642] to-[#1e3a8a] shadow-sm'
                      />
                    )}
                    <span className='relative z-10'>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            <Link
              to='/all-projects'
              className='inline-flex items-center gap-1.5 rounded-2xl bg-white hover:bg-sky-50 border border-slate-200/90 hover:border-[#0EA5E9] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#091642] hover:text-[#0EA5E9] shadow-sm transition-all'
            >
              <span>Explore All Case Studies</span>
              <ArrowUpRight className='h-4 w-4' />
            </Link>
          </div>
        </div>

        {/* ROW 1: Asymmetric Flagship Showcase (7 + 5) */}
        {(showErp || showSoftware) && (
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-2.5 mb-2.5'>
            {/* Card 1: Flagship Enterprise ERP Card */}
            {showErp && (
              <SpotlightCard
                className={`${
                  showSoftware ? 'lg:col-span-7' : 'lg:col-span-12'
                } group rounded-2xl bg-white border border-slate-200/80 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] hover:shadow-[0_28px_60px_-15px_rgba(24,43,103,0.14)] p-4 sm:p-5 flex flex-col justify-between`}
              >
                <div className='relative z-20 grid grid-cols-1 md:grid-cols-12 gap-4 items-center h-full'>
                  <div className='md:col-span-7 flex flex-col justify-between gap-3'>
                    <div>
                      <div className='inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0EA5E9] mb-2'>
                        <Layers className='h-3.5 w-3.5' />
                        <span>01 • Enterprise ERP Solutions</span>
                      </div>

                      <h3 className='font-INB text-2xl sm:text-3xl text-[#091642] leading-tight'>
                        Centralize Operations with{' '}
                        <span className='bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] bg-clip-text text-transparent'>
                          Intelligent ERP
                        </span>
                      </h3>

                      <p className='font-in text-sm sm:text-base text-slate-600 mt-2 leading-relaxed'>
                        Scalable, cost-effective ERP suites for Education,
                        Finance, Real Estate, Automotive, and Healthcare—automating
                        workflows with real-time executive analytics.
                      </p>
                    </div>

                    <div className='flex flex-wrap gap-2 pt-0.5'>
                      {[
                        'Workflow Automation',
                        'Predictive Analytics',
                        'Multi-Branch Sync'
                      ].map((pill) => (
                        <span
                          key={pill}
                          className='rounded-lg bg-slate-100/90 border border-slate-200/80 px-3 py-1 text-xs font-medium text-blue-950'
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <div className='pt-1'>
                      <Link
                        to='/ERPSolutions'
                        className='inline-flex items-center gap-2 rounded-full bg-[#091642] hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md transition-all duration-300'
                      >
                        <span>Explore ERP Solutions</span>
                        <ArrowUpRight className='h-4 w-4' />
                      </Link>
                    </div>
                  </div>

                  {/* Floating Visual Stage */}
                  <div className='md:col-span-5 relative h-48 sm:h-52 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-sky-50 border border-slate-200/90 shadow-inner'>
                    <img
                      src='https://firebasestorage.googleapis.com/v0/b/carrier-lief.firebasestorage.app/o/bannerVideo%2Ferp3.webp?alt=media&token=fa64d965-71c6-4d09-b41c-44c1b3b7dd04'
                      alt='Enterprise ERP Solutions'
                      loading='lazy'
                      className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-[#091642]/70 via-transparent to-transparent' />

                    <div className='absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/80 p-2.5 shadow-lg flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <span className='flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse' />
                        <span className='text-xs font-semibold text-[#091642]'>
                          Live Operations Core
                        </span>
                      </div>
                      <span className='text-[11px] font-bold text-[#0EA5E9]'>
                        5+ Industries
                      </span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* Card 2: Contrasting Luxury Navy AI & Software Card */}
            {showSoftware && (
              <SpotlightCard
                dark
                className={`${
                  showErp ? 'lg:col-span-5' : 'lg:col-span-12'
                } group rounded-2xl bg-gradient-to-br from-[#091642] via-[#132666] to-[#1d1148] text-white border border-blue-900/60 shadow-[0_24px_60px_-15px_rgba(9,22,66,0.45)] p-4 sm:p-5 flex flex-col justify-between`}
              >
                <div className='pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#8B2CF5]/30 blur-3xl' />
                <div className='pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#00B4FF]/25 blur-3xl' />

                <div className='relative z-20 flex flex-col justify-between h-full gap-3'>
                  <div className='flex items-start justify-between gap-3'>
                    <div className='inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-300'>
                      <BrainCircuit className='h-3.5 w-3.5 text-violet-300' />
                      <span>02 • AI &amp; Custom Software</span>
                    </div>
                    <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-sky-300'>
                      <Bot className='h-4 w-4' />
                    </div>
                  </div>

                  {/* Sleek Framed Visual + Floating AI Stack */}
                  <div className='relative h-32 sm:h-36 rounded-xl overflow-hidden border border-white/15'>
                    <img
                      src='https://firebasestorage.googleapis.com/v0/b/carrier-lief.firebasestorage.app/o/bannerVideo%2Fsoftvid.webp?alt=media&token=69e4c718-d5a9-400e-b2b7-41f75d40ca5f'
                      alt='Custom AI and Software Development'
                      loading='lazy'
                      className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-[#0a1433]/90 via-[#0a1433]/35 to-transparent' />
                    <div className='absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5'>
                      {['AI Automation', 'Python FastAPI', 'Cloud APIs'].map(
                        (item) => (
                          <span
                            key={item}
                            className='rounded-md bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-0.5 text-[11px] font-medium text-white'
                          >
                            {item}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className='font-INB text-2xl text-white leading-tight'>
                      Custom Software &amp;{' '}
                      <span className='bg-gradient-to-r from-[#00B4FF] to-[#C084FC] bg-clip-text text-transparent'>
                        AI Architecture
                      </span>
                    </h3>
                    <p className='font-in text-sm text-slate-300 mt-1.5 leading-relaxed'>
                      From system design and intelligent automation hooks to
                      full-stack cloud microservices built for enterprise speed.
                    </p>
                  </div>

                  <div className='pt-1 flex items-center justify-between border-t border-white/15'>
                    <Link
                      to='/WebPortals'
                      className='inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-300 hover:text-white transition-colors pt-2'
                    >
                      <span>Explore Software Solutions</span>
                      <ArrowUpRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </Link>
                    <Cpu className='h-4 w-4 text-sky-300/80 mt-2' />
                  </div>
                </div>
              </SpotlightCard>
            )}
          </div>
        )}

        {/* ROW 2: 4-Column Bespoke Device & UI Framed Bento Grid */}
        {(showWeb || showApp || showMarketing || showSupport) && (
          <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5'>
            {/* Card 3: Web Development (Mini Browser Mockup Stage) */}
            {showWeb && (
              <SpotlightCard className='group rounded-2xl bg-white border border-slate-200/80 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.07)] hover:shadow-[0_24px_55px_-15px_rgba(24,43,103,0.14)] p-4 flex flex-col justify-between'>
                <div className='relative z-20 flex flex-col h-full justify-between gap-3'>
                  <div className='relative h-36 sm:h-40 rounded-xl bg-gradient-to-br from-sky-50 via-indigo-50/70 to-white border border-sky-100 p-2.5 flex flex-col justify-end overflow-hidden'>
                    {/* Mini Browser Frame */}
                    <div className='w-full h-full rounded-xl bg-white border border-slate-200/90 shadow-md overflow-hidden flex flex-col transition-transform duration-500 group-hover:scale-[1.03]'>
                      <div className='flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border-b border-slate-200/80'>
                        <span className='h-2 w-2 rounded-full bg-rose-400' />
                        <span className='h-2 w-2 rounded-full bg-amber-400' />
                        <span className='h-2 w-2 rounded-full bg-emerald-400' />
                        <span className='ml-2 text-[10px] font-mono text-slate-400 truncate'>
                          pisoft.app/web
                        </span>
                      </div>
                      <img
                        src='https://firebasestorage.googleapis.com/v0/b/carrier-lief.firebasestorage.app/o/bannerVideo%2Fweb.webp?alt=media&token=7b0e4e23-ea7a-4c3f-b75c-9bcb9ae59bd2'
                        alt='Web Development'
                        loading='lazy'
                        className='w-full flex-1 object-cover'
                      />
                    </div>
                  </div>

                  <div>
                    <div className='flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sky-600 mb-1.5'>
                      <Globe className='h-3.5 w-3.5' />
                      <span>03 • Web Engineering</span>
                    </div>
                    <h3 className='font-INB text-xl text-blue-950'>
                      Web Development
                    </h3>
                    <p className='font-in text-sm text-slate-600 mt-1.5 leading-relaxed'>
                      High-speed web apps &amp; SaaS portals built with MERN,
                      Next.js, Java Spring Boot, and Python.
                    </p>
                  </div>

                  <div className='pt-2.5 border-t border-slate-100 flex items-center justify-between'>
                    <Link
                      to='/WebApplications'
                      className='inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#091642] group-hover:text-[#0EA5E9] transition-colors'
                    >
                      <span>Explore Web</span>
                      <ArrowUpRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </Link>
                    <Code2 className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* Card 4: App Development (Floating Mobile Device Frame) */}
            {showApp && (
              <SpotlightCard className='group rounded-2xl bg-white border border-slate-200/80 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.07)] hover:shadow-[0_24px_55px_-15px_rgba(24,43,103,0.14)] p-4 flex flex-col justify-between'>
                <div className='relative z-20 flex flex-col h-full justify-between gap-3'>
                  <div className='relative h-36 sm:h-40 rounded-xl bg-gradient-to-br from-violet-50 via-purple-50/70 to-white border border-violet-100 pt-2.5 px-4 flex items-end justify-center overflow-hidden'>
                    {/* Floating Smartphone Bezel */}
                    <div className='relative w-36 h-32 sm:h-36 rounded-t-[22px] border-[5px] border-b-0 border-slate-900 bg-slate-900 shadow-xl overflow-hidden transition-transform duration-500 group-hover:-translate-y-1'>
                      <div className='mx-auto mt-1.5 mb-1.5 h-1.5 w-10 rounded-full bg-slate-700' />
                      <img
                        src='https://firebasestorage.googleapis.com/v0/b/carrier-lief.firebasestorage.app/o/bannerVideo%2FMD.webp?alt=media&token=1c95e250-36a5-4bc0-8887-dae95e417d77'
                        alt='Mobile App Development'
                        loading='lazy'
                        className='w-full h-full object-cover rounded-t-xl'
                      />
                    </div>
                    <span className='absolute top-3 right-3 rounded-full bg-white/95 border border-violet-200 px-2.5 py-0.5 text-[10px] font-bold text-[#8B2CF5] shadow-xs'>
                      iOS &amp; Android
                    </span>
                  </div>

                  <div>
                    <div className='flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#8B2CF5] mb-1.5'>
                      <Smartphone className='h-3.5 w-3.5' />
                      <span>04 • Mobile Ecosystems</span>
                    </div>
                    <h3 className='font-INB text-xl text-[#091642]'>
                      App Development
                    </h3>
                    <p className='font-in text-sm text-slate-600 mt-1.5 leading-relaxed'>
                      Native and cross-platform mobile apps designed for fluid
                      UX, speed, and cloud synchronization.
                    </p>
                  </div>

                  <div className='pt-2.5 border-t border-slate-100 flex items-center justify-between'>
                    <Link
                      to='/MobileApplications'
                      className='inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#091642] group-hover:text-[#8B2CF5] transition-colors'
                    >
                      <span>Explore Apps</span>
                      <ArrowUpRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </Link>
                    <Smartphone className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* Card 5: Digital Marketing (Growth Chart Overlay Stage) */}
            {showMarketing && (
              <SpotlightCard className='group rounded-2xl bg-white border border-slate-200/80 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.07)] hover:shadow-[0_24px_55px_-15px_rgba(24,43,103,0.14)] p-4 flex flex-col justify-between'>
                <div className='relative z-20 flex flex-col h-full justify-between gap-3'>
                  <div className='relative h-36 sm:h-40 rounded-xl overflow-hidden border border-emerald-100 bg-emerald-50/40'>
                    <img
                      src='https://firebasestorage.googleapis.com/v0/b/carrier-lief.firebasestorage.app/o/bannerVideo%2FDM.webp?alt=media&token=4e25759b-7b47-4b1b-9b9a-72ae8ae1ea4d'
                      alt='Digital Marketing'
                      loading='lazy'
                      className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent' />

                    {/* Floating Growth Sparkline Card */}
                    <div className='absolute bottom-2.5 left-2.5 right-2.5 rounded-xl bg-white/95 backdrop-blur-md p-2.5 shadow-lg flex items-center justify-between gap-2'>
                      <div>
                        <div className='text-[10px] font-semibold uppercase tracking-wider text-slate-500'>
                          SEO &amp; AI Ads
                        </div>
                        <div className='text-xs font-INB text-blue-950'>
                          Conversion Engine
                        </div>
                      </div>
                      <svg
                        viewBox='0 0 80 28'
                        className='h-7 w-20 text-emerald-500'
                        fill='none'
                      >
                        <path
                          d='M2 24 C16 20, 22 12, 34 15 C46 18, 56 6, 78 3'
                          stroke='currentColor'
                          strokeWidth='2.5'
                          strokeLinecap='round'
                        />
                        <circle cx='78' cy='3' r='2.5' fill='currentColor' />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <div className='flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-600 mb-1.5'>
                      <TrendingUp className='h-3.5 w-3.5' />
                      <span>05 • AI Growth &amp; SEO</span>
                    </div>
                    <h3 className='font-INB text-xl text-blue-950'>
                      Digital Marketing
                    </h3>
                    <p className='font-in text-sm text-slate-600 mt-1.5 leading-relaxed'>
                      Data-backed SEO, targeted paid campaigns, and content
                      strategies that generate qualified leads.
                    </p>
                  </div>

                  <div className='pt-2.5 border-t border-slate-100 flex items-center justify-between'>
                    <Link
                      to='/DigitalMarketing'
                      className='inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#091642] group-hover:text-[#0EA5E9] transition-colors'
                    >
                      <span>Explore Growth</span>
                      <ArrowUpRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </Link>
                    <TrendingUp className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* Card 6: Technical Support (Cloud & SecOps Pulse Stage) */}
            {showSupport && (
              <SpotlightCard className='group rounded-2xl bg-white border border-slate-200/80 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.07)] hover:shadow-[0_24px_55px_-15px_rgba(24,43,103,0.14)] p-4 flex flex-col justify-between'>
                <div className='relative z-20 flex flex-col h-full justify-between gap-3'>
                  <div className='relative h-36 sm:h-40 rounded-xl overflow-hidden border border-indigo-100 bg-indigo-50/40'>
                    <img
                      src='https://firebasestorage.googleapis.com/v0/b/carrier-lief.firebasestorage.app/o/bannerVideo%2FTC.webp?alt=media&token=862a7073-d99f-4ed3-8b58-614f464fb5ed'
                      alt='Technical Support'
                      loading='lazy'
                      className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/20 to-transparent' />

                    <div className='absolute bottom-2.5 left-2.5 right-2.5 rounded-xl bg-white/95 backdrop-blur-md p-2.5 shadow-lg flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <div className='flex h-7 w-7 items-center justify-center rounded-lg bg-blue-950 text-white'>
                          <ShieldCheck className='h-4 w-4 text-emerald-400' />
                        </div>
                        <div>
                          <div className='text-[10px] font-semibold uppercase tracking-wider text-slate-500'>
                            Cloud &amp; Cyber
                          </div>
                          <div className='text-xs font-INB text-blue-950'>
                            24/7 Active Support
                          </div>
                        </div>
                      </div>
                      <Cloud className='h-4 w-4 text-sky-600' />
                    </div>
                  </div>

                  <div>
                    <div className='flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-1.5'>
                      <Headphones className='h-3.5 w-3.5' />
                      <span>06 • Cloud &amp; SecOps</span>
                    </div>
                    <h3 className='font-INB text-xl text-blue-950'>
                      Technical Support
                    </h3>
                    <p className='font-in text-sm text-slate-600 mt-1.5 leading-relaxed'>
                      24/7 infrastructure monitoring, cybersecurity, networking,
                      and proactive maintenance for zero downtime.
                    </p>
                  </div>

                  <div className='pt-2.5 border-t border-slate-100 flex items-center justify-between'>
                    <Link
                      to='/contact'
                      className='inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#091642] group-hover:text-[#8B2CF5] transition-colors'
                    >
                      <span>Get Support</span>
                      <ArrowUpRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </Link>
                    <Headphones className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
              </SpotlightCard>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default Horizontal
