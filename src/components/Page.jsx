import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe2,
  Sparkles
} from 'lucide-react'
import { projects as fallbackProjects } from '../assets/data'
import { baseURl } from '../../baseURL'

const MotionDiv = motion.div

const FALLBACK_DESCRIPTIONS = {
  'Chandigarh Web':
    'Modern, responsive web platform crafted for high-speed performance, clear service discovery, and seamless client inquiries.',
  'Achievers Point':
    'Dedicated digital learning and institutional platform designed to streamline student engagement and academic resources.',
  'E-Live':
    'Dynamic real-time digital portal built with clean navigation, responsive layouts, and reliable content delivery.',
  Majestic:
    'International commercial service platform built for Canadian operations with streamlined booking and high local visibility.',
  'DT Path Lab':
    'Healthcare diagnostics web solution focused on accessible lab information, trust-driven UX, and fast mobile performance.',
  DTS:
    'Enterprise business portal engineered for operational clarity, customer trust, and scalable digital presence.'
}

const formatDomain = (url = '') => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] || 'pisoftinformatics.com'
  }
}

export default function ScrollT() {
  const [portfolio, setPortfolio] = useState(() =>
    fallbackProjects.map((item) => ({
      ...item,
      description:
        FALLBACK_DESCRIPTIONS[item.title] ||
        'Custom digital solution engineered by Pisoft Informatics for reliability, speed, and measurable business growth.'
    }))
  )
  const [activeIndex, setActiveIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const fetchPortfolios = async () => {
      try {
        const res = await fetch(`${baseURl}/portfolio`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()

        if (isMounted && Array.isArray(data) && data.length > 0) {
          const formattedData = data.map((item) => {
            let imageSrc = item.imagePath
            if (!imageSrc && item.dp) {
              imageSrc = item.dp.startsWith('data:')
                ? item.dp
                : `data:image/gif;base64,${item.dp}`
            }

            return {
              title: item.projectName || 'Enterprise Project',
              description:
                item.projectDescription ||
                FALLBACK_DESCRIPTIONS[item.projectName] ||
                'Custom digital solution engineered by Pisoft Informatics for reliability, speed, and measurable business growth.',
              url: item.projectUrl || 'https://www.pisoftinformatics.com',
              src: imageSrc || item.tempDp || fallbackProjects[0]?.src
            }
          })

          setPortfolio(formattedData)
          setActiveIndex(0)
        }
      } catch (err) {
        console.error('Failed to fetch portfolios:', err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchPortfolios()
    return () => {
      isMounted = false
    }
  }, [])

  const safeIndex = activeIndex < portfolio.length ? activeIndex : 0
  const activeProject = portfolio[safeIndex] || portfolio[0]

  const visibleThumbnails = useMemo(
    () => portfolio.slice(0, 6),
    [portfolio]
  )

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + portfolio.length) % portfolio.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % portfolio.length)
  }

  return (
    <section className='relative w-full bg-white py-5 sm:py-7 overflow-hidden'>
      {/* Subtle Ambient Glow */}
      <div className='pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-violet-100/50 blur-3xl' />
      <div className='pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-sky-100/50 blur-3xl' />

      <div className='relative z-10 mx-auto w-full max-w-[1850px] px-4 sm:px-8 md:px-10 lg:px-14'>
        {/* Centered Luxury Editorial Header */}
        <div className='mx-auto max-w-4xl text-center pb-4 sm:pb-5'>
          <div className='inline-flex items-center gap-2 rounded-full bg-white border border-sky-200/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#091642] shadow-xs mb-4'>
            <Globe2 className='h-3.5 w-3.5 text-[#0EA5E9]' />
            <span>National &amp; International Portfolio</span>
          </div>

          <h2 className='font-INB text-3xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#091642]'>
            Real Work.{' '}
            <span className='bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] bg-clip-text text-transparent'>
              Results That Matter.
            </span>
          </h2>

          <p className='font-in mt-3.5 text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed'>
            Discover how our custom software and web platforms deliver
            measurable outcomes for organizations across India and abroad.
          </p>

          <div className='mt-5 flex flex-wrap items-center justify-center gap-3'>
            <Link
              to='/all-projects'
              className='inline-flex items-center gap-2 rounded-full bg-[#091642] hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all'
            >
              <span>View Full Portfolio ({portfolio.length}+)</span>
              <ArrowUpRight className='h-4 w-4' />
            </Link>
            <span className='inline-flex items-center gap-2 rounded-full bg-white border border-slate-200/90 px-4 py-2 text-xs font-semibold text-slate-600 shadow-2xs'>
              <span className='h-2 w-2 rounded-full bg-emerald-500 animate-pulse' />
              Live Production Deployments
            </span>
          </div>
        </div>

        {/* Interactive Featured Spotlight Stage */}
        {activeProject && (
          <div className='mt-3 sm:mt-4 rounded-[28px] bg-gradient-to-br from-slate-50 via-white to-sky-50/40 border border-slate-200/90 p-4 sm:p-5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)]'>
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center'>
              {/* Left: Studio Display Mockup Showcase */}
              <div className='lg:col-span-7'>
                <div className='relative'>
                  {/* Soft Cyan-Violet Studio Glow */}
                  <div className='pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#00B4FF]/20 via-blue-500/10 to-[#8B2CF5]/20 blur-2xl' />

                  {/* Sleek Midnight-Navy Display Bezel */}
                  <div className='relative overflow-hidden rounded-[22px] bg-[#091642] p-2 sm:p-2.5 shadow-[0_28px_65px_-15px_rgba(9,22,66,0.35)] ring-1 ring-white/15'>
                    {/* Minimal Top Bezel Bar */}
                    <div className='flex items-center justify-between gap-3 px-2.5 pb-2 pt-0.5'>
                      <div className='flex items-center gap-1.5'>
                        <span className='h-2 w-2 rounded-full bg-sky-400/80' />
                        <span className='h-2 w-2 rounded-full bg-violet-400/70' />
                      </div>

                      <a
                        href={activeProject.url}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 px-3 py-0.5 text-[11px] font-mono text-sky-100 truncate max-w-[230px] sm:max-w-sm transition-colors'
                      >
                        <span className='h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0' />
                        <span className='truncate'>
                          {formatDomain(activeProject.url)}
                        </span>
                        <ExternalLink className='h-2.5 w-2.5 shrink-0 text-sky-300' />
                      </a>

                      <span className='hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300'>
                        <span className='h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse' />
                        Live
                      </span>
                    </div>

                    {/* Active Project Display Viewport */}
                    <div className='relative aspect-[2.15/1] w-full rounded-[14px] bg-white overflow-hidden group'>
                      <AnimatePresence mode='wait'>
                        <MotionDiv
                          key={`${safeIndex}-${activeProject.title}`}
                          initial={{ opacity: 0, scale: 1.01 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.99 }}
                          transition={{ duration: 0.3 }}
                          className='h-full w-full'
                        >
                          <a
                            href={activeProject.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='block h-full w-full relative'
                          >
                            <img
                              src={activeProject.src}
                              alt={activeProject.title}
                              className='h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]'
                            />
                            <div className='pointer-events-none absolute inset-x-0 bottom-3 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                              <span className='inline-flex items-center gap-1.5 rounded-full bg-[#091642]/90 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-white shadow-lg border border-white/20'>
                                <span>Open Live Preview</span>
                                <ArrowUpRight className='h-3.5 w-3.5 text-[#00B4FF]' />
                              </span>
                            </div>
                          </a>
                        </MotionDiv>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Subtle Brand Gradient Accent Stand */}
                  <div className='mx-auto h-1.5 w-28 sm:w-36 rounded-b-full bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] opacity-85 shadow-sm' />
                </div>
              </div>

              {/* Right: Project Details & Actions */}
              <div className='lg:col-span-5 flex flex-col justify-between gap-5'>
                <AnimatePresence mode='wait'>
                  <MotionDiv
                    key={`details-${safeIndex}-${activeProject.title}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className='space-y-4'
                  >
                    <div className='flex items-center justify-between gap-3'>
                      <span className='inline-flex items-center gap-1.5 rounded-full bg-[#091642] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white'>
                        <Sparkles className='h-3 w-3 text-[#00B4FF]' />
                        Featured Case Study
                      </span>
                      <div className='flex items-center gap-2'>
                        <span className='font-mono text-xs font-semibold text-slate-500 mr-1'>
                          {String(safeIndex + 1).padStart(2, '0')} /{' '}
                          {String(portfolio.length).padStart(2, '0')}
                        </span>
                        <button
                          type='button'
                          onClick={handlePrev}
                          aria-label='Previous project'
                          className='flex h-8 w-8 items-center justify-center rounded-full bg-white hover:bg-[#091642] text-[#091642] hover:text-white border border-slate-200 shadow-xs transition-colors cursor-pointer'
                        >
                          <ChevronLeft className='h-4 w-4' />
                        </button>
                        <button
                          type='button'
                          onClick={handleNext}
                          aria-label='Next project'
                          className='flex h-8 w-8 items-center justify-center rounded-full bg-white hover:bg-[#0EA5E9] text-[#091642] hover:text-white border border-slate-200 shadow-xs transition-colors cursor-pointer'
                        >
                          <ChevronRight className='h-4 w-4' />
                        </button>
                      </div>
                    </div>

                    <h3 className='font-INB text-2xl sm:text-3xl lg:text-4xl text-[#091642] leading-tight'>
                      {activeProject.title}
                    </h3>

                    <p className='font-in text-sm sm:text-base text-slate-600 leading-relaxed'>
                      {activeProject.description}
                    </p>

                    <div className='rounded-2xl bg-white border border-slate-200/90 p-3.5 flex items-center justify-between gap-3'>
                      <div className='min-w-0'>
                        <div className='text-[11px] font-semibold uppercase tracking-wider text-slate-400'>
                          Production URL
                        </div>
                        <div className='font-mono text-xs sm:text-sm text-[#091642] truncate'>
                          {formatDomain(activeProject.url)}
                        </div>
                      </div>
                      <span className='shrink-0 rounded-lg bg-sky-50 border border-sky-200 px-2.5 py-1 text-[11px] font-bold text-[#0EA5E9]'>
                        {loading ? 'Syncing...' : 'Verified Live'}
                      </span>
                    </div>
                  </MotionDiv>
                </AnimatePresence>

                <div className='flex flex-wrap items-center gap-3 pt-2'>
                  <a
                    href={activeProject.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] hover:opacity-95 px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all'
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className='h-4 w-4' />
                  </a>

                  <Link
                    to='/all-projects'
                    className='inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 px-5 py-3 text-xs sm:text-sm font-semibold text-blue-950 transition-colors'
                  >
                    <span>Explore All Projects</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom User-Friendly Thumbnail Switcher */}
        <div className='mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5'>
          {visibleThumbnails.map((project, idx) => {
            const isActive = idx === safeIndex
            return (
              <button
                key={`${project.title}-${idx}`}
                type='button'
                onClick={() => setActiveIndex(idx)}
                className={`group text-left rounded-2xl p-2.5 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-sky-50/80 border-[#0EA5E9] shadow-md ring-2 ring-[#0EA5E9]/15'
                    : 'bg-white border-slate-200/90 hover:border-[#091642]/30 hover:-translate-y-0.5 shadow-2xs'
                }`}
              >
                <div className='relative aspect-[2.15/1] w-full overflow-hidden rounded-xl bg-white mb-2'>
                  <img
                    src={project.src}
                    alt={project.title}
                    loading='lazy'
                    className='h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]'
                  />
                  <span
                    className={`absolute top-1.5 left-1.5 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      isActive
                        ? 'bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] text-white'
                        : 'bg-slate-900/75 text-white'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className='px-0.5'>
                  <div
                    className={`font-INB text-xs sm:text-sm truncate ${
                      isActive ? 'text-[#0EA5E9]' : 'text-[#091642]'
                    }`}
                  >
                    {project.title}
                  </div>
                  <div className='text-[11px] font-mono text-slate-400 truncate'>
                    {formatDomain(project.url)}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
