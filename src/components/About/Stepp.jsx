import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Workflow,
  MessageSquareText,
  Compass,
  Code2,
  ShieldCheck,
  Headphones,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Sparkles
} from 'lucide-react'

const MotionDiv = motion.div

const stepsData = [
  {
    step: '01',
    title: 'Discovery & Listening',
    subtitle: 'Requirements & Vision Alignment',
    tag: 'Phase 01 • Foundation',
    icon: MessageSquareText,
    image: '/meeting.avif',
    metric: '100% Scope Clarity',
    description:
      'We begin with focused stakeholder workshops to map your operational bottlenecks, compliance rules, and product vision before writing a single line of code.',
    deliverables: [
      'Stakeholder Workshops',
      'Workflow Audit',
      'Technical Scope Blueprint'
    ]
  },
  {
    step: '02',
    title: 'Planning & Strategy',
    subtitle: 'System Architecture & Roadmap',
    icon: Compass,
    tag: 'Phase 02 • Blueprint',
    image: '/Plan.webp',
    metric: 'Modular Cloud Design',
    description:
      'Our architects design a scalable database, API, and cloud topology paired with clear sprint milestones aligned to your business timeline and budget.',
    deliverables: [
      'System Architecture',
      'Database & API Schema',
      'Milestone Sprint Roadmap'
    ]
  },
  {
    step: '03',
    title: 'Engineering & UI/UX',
    subtitle: 'Design Systems & Full-Stack Build',
    icon: Code2,
    tag: 'Phase 03 • Execution',
    image: '/softvid.webp',
    metric: 'Weekly Sprint Demos',
    description:
      'We craft intuitive user interfaces and clean, high-performance production code delivered through transparent weekly sprint demos and iterative feedback.',
    deliverables: [
      'Interactive UI/UX',
      'Full-Stack Engineering',
      'CI/CD Staging Previews'
    ]
  },
  {
    step: '04',
    title: 'QA & Optimization',
    subtitle: 'Security & Performance Tuning',
    icon: ShieldCheck,
    tag: 'Phase 04 • Hardening',
    image: '/test.avif',
    metric: 'Zero-Defect Gate',
    description:
      'Every release undergoes automated testing, security hardening, and Core Web Vitals optimization for rock-solid reliability under real enterprise load.',
    deliverables: [
      'Security & QA Audit',
      'Load & Stress Testing',
      'Speed Optimization'
    ]
  },
  {
    step: '05',
    title: 'Launch & Ongoing Support',
    subtitle: 'Deployment & 24/7 Evolution',
    icon: Headphones,
    tag: 'Phase 05 • Scale',
    image: '/Support.webp',
    metric: '24/7 Active SLA',
    description:
      'Zero-downtime cloud deployment backed by 24/7 infrastructure monitoring, proactive security updates, and continuous feature evolution.',
    deliverables: [
      'Zero-Downtime Launch',
      '24/7 Live Monitoring',
      'Dedicated Support SLA'
    ]
  }
]

function Stepp() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 320, y: 180 })
  const current = stepsData[activeIndex]
  const CurrentIcon = current.icon

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <section className='w-full py-6 lg:py-8 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
      <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto'>
        {/* Section Header */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className='flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-5'
        >
          <div>
            <div className='inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200/80 px-3.5 py-1 text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[#0EA5E9] mb-2'>
              <Workflow className='h-3.5 w-3.5' />
              <span>How We Deliver</span>
            </div>

            <h2 className='font-INB text-3xl sm:text-4xl lg:text-5xl text-[#091642] leading-tight'>
              Our 5-Step{' '}
              <span className='bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] bg-clip-text text-transparent'>
                Execution Process
              </span>
            </h2>
          </div>

          <p className='font-in text-sm sm:text-base 2xl:text-lg text-slate-600 max-w-xl leading-relaxed'>
            Explore each phase of our interactive delivery pipeline—built for
            clarity, speed, and enterprise reliability.
          </p>
        </MotionDiv>

        {/* Light-Blue Interactive Orbital Timeline + Live Spotlight Stage */}
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-100/90 via-blue-50 to-indigo-100/80 text-[#091642] border border-sky-200/90 shadow-[0_24px_65px_-20px_rgba(14,165,233,0.18)] p-4 sm:p-6 lg:p-8'
        >
          {/* Subtle Blue Ambient Glow Orbs */}
          <div className='pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#00B4FF]/20 blur-3xl' />
          <div className='pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#2563EB]/15 blur-3xl' />

          <div className='relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch'>
            {/* LEFT: Glowing Vertical Timeline Rail */}
            <div className='lg:col-span-5 relative flex flex-col justify-between gap-1.5'>
              {/* Vertical Connecting Spine */}
              <div
                aria-hidden='true'
                className='hidden sm:block absolute left-[27px] top-7 bottom-7 w-[2px] bg-gradient-to-b from-[#00B4FF]/50 via-sky-300/60 to-[#8B2CF5]/50'
              />

              {stepsData.map((item, idx) => {
                const Icon = item.icon
                const isActive = idx === activeIndex

                return (
                  <button
                    key={item.step}
                    type='button'
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`relative w-full text-left rounded-2xl p-2.5 sm:p-3 transition-all duration-300 flex items-center gap-3 cursor-pointer border ${isActive
                      ? 'bg-gradient-to-r from-[#091642] via-[#132a73] to-[#1b368f] border-[#00B4FF] shadow-[0_14px_30px_-10px_rgba(9,22,66,0.45)]'
                      : 'bg-[#091642]/90 border-blue-900/60 hover:bg-[#0d1f59] hover:border-sky-400/50'
                      }`}
                  >
                    {/* Glowing Node */}
                    <div
                      className={`relative z-10 h-10 w-10 sm:h-11 sm:w-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${isActive
                        ? 'bg-gradient-to-br from-[#00B4FF] to-[#8B2CF5] text-white shadow-[0_0_18px_rgba(0,180,255,0.5)] scale-105'
                        : 'bg-white/10 border border-white/15 text-sky-300'
                        }`}
                    >
                      <Icon className='h-4 w-4 sm:h-5 sm:w-5' />
                    </div>

                    <div className='min-w-0 flex-1'>
                      <div className='flex items-center gap-2'>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-[#00B4FF]' : 'text-sky-300/80'
                            }`}
                        >
                          Step {item.step}
                        </span>
                        <span className='text-[10px] text-slate-300/80 hidden sm:inline'>
                          • {item.subtitle}
                        </span>
                      </div>
                      <div
                        className={`font-INB text-sm sm:text-base truncate ${isActive ? 'text-white' : 'text-slate-100'
                          }`}
                      >
                        {item.title}
                      </div>
                    </div>

                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-all duration-300 ${isActive
                        ? 'text-[#00B4FF] translate-x-0.5'
                        : 'text-slate-400'
                        }`}
                    />
                  </button>
                )
              })}
            </div>

            {/* RIGHT: Mouse-Tracked Spotlight Live Stage */}
            <div
              onMouseMove={handleMouseMove}
              className='lg:col-span-7 relative overflow-hidden rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-sm p-4 sm:p-5 flex flex-col justify-between gap-3'
            >
              {/* Cursor Radial Spotlight */}
              <div
                aria-hidden='true'
                className='pointer-events-none absolute -inset-px transition-opacity duration-300'
                style={{
                  background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 180, 255, 0.09), transparent 70%)`
                }}
              />

              <AnimatePresence mode='wait'>
                <MotionDiv
                  key={current.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className='relative z-10 flex flex-col justify-between h-full gap-3'
                >
                  {/* Top Meta Row */}
                  <div className='flex items-start justify-between gap-3'>
                    <div className='space-y-0.5'>
                      <div className='inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0EA5E9]'>
                        <Sparkles className='h-3 w-3 text-[#00B4FF]' />
                        <span>{current.tag}</span>
                      </div>
                      <h3 className='font-INB text-xl sm:text-2xl 2xl:text-3xl text-[#091642] pt-0.5'>
                        {current.title}
                      </h3>
                    </div>

                    <span className='font-INB text-3xl sm:text-4xl text-slate-200/80 select-none leading-none'>
                      {current.step}
                    </span>
                  </div>

                  {/* Middle Side-by-Side Row: Text & Deliverables (Left) + Visual Stage (Right) */}
                  <div className='grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch flex-1'>
                    <div className='sm:col-span-6 flex flex-col justify-between gap-2.5'>
                      <p className='font-in text-xs sm:text-sm 2xl:text-base text-slate-600 leading-relaxed'>
                        {current.description}
                      </p>

                      <div className='flex flex-col gap-1.5'>
                        {current.deliverables.map((deliv) => (
                          <div
                            key={deliv}
                            className='flex items-center justify-between rounded-xl bg-sky-50/80 border border-sky-100 px-3 py-2 text-xs font-semibold text-[#091642]'
                          >
                            <span className='inline-flex items-center gap-2'>
                              <CheckCircle2 className='h-3.5 w-3.5 text-[#0EA5E9] shrink-0' />
                              <span>{deliv}</span>
                            </span>
                            <span className='text-[10px] font-bold uppercase tracking-wider text-[#0EA5E9]'>
                              Included
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className='sm:col-span-6 relative min-h-[175px] rounded-2xl overflow-hidden border border-slate-200/85 bg-gradient-to-br from-sky-50 via-white to-indigo-50/70 flex items-center justify-center p-3'>
                      <img
                        src={current.image}
                        alt={current.title}
                        className='w-full h-full max-h-[180px] object-contain rounded-xl'
                      />
                      <div className='absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#091642]/75 via-[#091642]/25 to-transparent pointer-events-none' />

                      <div className='absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2'>
                        <div className='inline-flex items-center gap-1.5 rounded-lg bg-white/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-[#091642] shadow-sm truncate'>
                          <CurrentIcon className='h-3.5 w-3.5 text-[#0EA5E9] shrink-0' />
                          <span className='truncate'>{current.subtitle}</span>
                        </div>
                        <span className='rounded-full bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-md shrink-0'>
                          {current.metric}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Progress & CTA */}
                  <div className='pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3'>
                    <div className='flex items-center gap-2'>
                      {stepsData.map((s, idx) => (
                        <button
                          key={s.step}
                          type='button'
                          aria-label={`Select step ${idx + 1}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                            ? 'w-7 bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5]'
                            : 'w-2 bg-slate-300 hover:bg-slate-400'
                            }`}
                        />
                      ))}
                      <span className='text-[11px] text-slate-500 ml-1'>
                        {activeIndex + 1} / {stepsData.length}
                      </span>
                    </div>

                    <Link
                      to='/contact'
                      className='inline-flex items-center gap-2 rounded-full bg-[#091642] text-white hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] px-5 py-2 text-xs sm:text-sm font-semibold shadow-sm transition-all duration-300'
                    >
                      <span>Start Your Project</span>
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
  )
}

export default Stepp
