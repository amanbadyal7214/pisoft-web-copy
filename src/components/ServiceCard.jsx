import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  Plus,
  Search,
  ShieldCheck,
  Sparkles
} from 'lucide-react'
import { baseURl } from '../../baseURL'

const MotionDiv = motion.div
const ITEMS_PER_PAGE = 7

const SUPPORT_HIGHLIGHTS = [
  {
    icon: Clock,
    title: 'Fast Engineering Response',
    desc: 'Direct answers from senior architects and delivery leads.'
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Milestones',
    desc: 'Clear sprint schedules, demos, and full project visibility.'
  },
  {
    icon: CheckCircle2,
    title: 'Dedicated Post-Launch Care',
    desc: 'Ongoing updates, cloud monitoring, and technical support.'
  }
]

const QUICK_TOPICS = [
  'Custom Software',
  'Enterprise ERP',
  'Web & Mobile Apps',
  'Cloud & Security',
  'Internships & Training'
]

export default function AccordionMenu() {
  const [faqs, setFaqs] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    let isMounted = true

    const fetchFaqs = async () => {
      try {
        const response = await fetch(`${baseURl}/FAQs/OFFLINE`)
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        if (isMounted && Array.isArray(data)) {
          setFaqs(data)
          if (data.length > 0) {
            setActiveId(data[0].id ?? 0)
          }
        }
      } catch (err) {
        console.error('Error fetching FAQs:', err)
        if (isMounted) setError('Unable to load FAQs right now.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchFaqs()
    return () => {
      isMounted = false
    }
  }, [])

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return faqs
    return faqs.filter(
      (item) =>
        (item.question || '').toLowerCase().includes(q) ||
        (item.answer || '').toLowerCase().includes(q)
    )
  }, [faqs, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredFaqs.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const paginatedFaqs = filteredFaqs.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  const handleSearchChange = (value) => {
    setSearchQuery(value)
    setCurrentPage(1)
    setActiveId(null)
  }

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return
    setActiveId(null)
    setCurrentPage(page)
  }

  return (
    <section className='relative w-full overflow-hidden bg-gradient-to-b from-[#fafbfe] via-white to-sky-50/40 py-6 sm:py-8 border-t border-slate-200/80'>
      {/* Soft Ambient Background Glows */}
      <div className='pointer-events-none absolute -top-24 left-10 h-80 w-80 rounded-full bg-sky-200/35 blur-[120px]' />
      <div className='pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-violet-200/35 blur-[120px]' />

      <div className='relative z-10 mx-auto w-full max-w-[1850px] px-4 sm:px-8 md:px-10 lg:px-14'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch'>
          {/* Left Column: Rich Editorial Summary + Highlights + Consultation Card */}
          <div className='lg:col-span-5 flex flex-col justify-between gap-5'>
            <div className='space-y-4'>
              <div className='inline-flex items-center gap-2 rounded-full bg-white border border-sky-200/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#091642] shadow-2xs'>
                <HelpCircle className='h-3.5 w-3.5 text-[#0EA5E9]' />
                <span>FAQs • Knowledge &amp; Support Hub</span>
              </div>

              <h2 className='font-INB text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-[#091642]'>
                You Might Be{' '}
                <span className='bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] bg-clip-text text-transparent'>
                  Wondering…
                </span>
              </h2>

              <p className='font-in text-sm sm:text-base text-slate-600 leading-relaxed'>
                Everything you need to know about how Pisoft Informatics designs,
                builds, secures, and scales custom software, web &amp; mobile
                applications, and enterprise ERP ecosystems.
              </p>

              {/* Quick Topic Filter Chips */}
              <div className='flex flex-wrap gap-1 pt-1'>
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type='button'
                    onClick={() =>
                      handleSearchChange(
                        searchQuery === topic.split(' ')[0]
                          ? ''
                          : topic.split(' ')[0]
                      )
                    }
                    className={`rounded-full px-3 py-1 text-xs font-semibold border transition-all cursor-pointer ${
                      searchQuery.toLowerCase() ===
                      topic.split(' ')[0].toLowerCase()
                        ? 'bg-[#091642] text-white border-[#091642]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-[#0EA5E9] hover:text-[#0EA5E9]'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Support Guarantees Card */}
            <div className='rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4'>
              {SUPPORT_HIGHLIGHTS.map((item) => (
                <div key={item.title} className='flex items-start gap-3.5'>
                  <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 border border-sky-100 text-[#0EA5E9]'>
                    <item.icon className='h-4 w-4' />
                  </div>
                  <div>
                    <div className='font-INB text-sm sm:text-base text-[#091642]'>
                      {item.title}
                    </div>
                    <p className='font-in text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed'>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dark Navy Consultation Banner Card */}
            {/* <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#091642] via-[#132666] to-[#1d1148] p-6 text-white shadow-xl'>
              <div className='pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-[#00B4FF]/25 blur-2xl' />
              <div className='pointer-events-none absolute -bottom-14 -left-14 h-40 w-40 rounded-full bg-[#8B2CF5]/25 blur-2xl' />

              <div className='relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                <div>
                  <div className='inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300'>
                    <Sparkles className='h-3.5 w-3.5' />
                    <span>Need Tailored Guidance?</span>
                  </div>
                  <h3 className='font-INB text-lg sm:text-xl text-white mt-1'>
                    Speak with Our Solution Architects
                  </h3>
                  <p className='font-in text-xs sm:text-sm text-slate-300 mt-1'>
                    Get clear estimates, architecture advice, or live product demos.
                  </p>
                </div>

                <Link
                  to='/contact'
                  className='inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] hover:opacity-95 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all shrink-0'
                >
                  <span>Ask Experts</span>
                  <ArrowUpRight className='h-4 w-4' />
                </Link>
              </div>
            </div> */}
          </div>

          {/* Right Column: Unified Architectural Accordion Container */}
          <div className='lg:col-span-7 flex flex-col justify-between'>
            <div className='relative overflow-hidden rounded-[28px] bg-white border border-slate-200/90 shadow-[0_24px_60px_-15px_rgba(9,22,66,0.08)] flex-1 flex flex-col'>
              <div className='h-1 w-full bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5]' />

              {/* Integrated Search & Status Bar */}
              <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-slate-50/80 border-b border-slate-200/80'>
                <div className='flex items-center gap-2.5 flex-1'>
                  <Search className='h-4 w-4 text-[#0EA5E9] shrink-0' />
                  <input
                    type='text'
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder='Search questions (e.g. ERP, web, software, support)...'
                    className='w-full bg-transparent text-sm text-[#091642] placeholder:text-slate-400 focus:outline-none font-in'
                  />
                  {searchQuery && (
                    <button
                      type='button'
                      onClick={() => handleSearchChange('')}
                      className='text-xs font-semibold text-slate-400 hover:text-[#091642] cursor-pointer'
                    >
                      Clear
                    </button>
                  )}
                </div>

                <span className='self-start sm:self-auto shrink-0 rounded-full bg-white border border-sky-200/90 px-3 py-1 text-[11px] font-bold text-[#0EA5E9] shadow-2xs'>
                  {filteredFaqs.length} {filteredFaqs.length === 1 ? 'Question' : 'Questions'}
                </span>
              </div>

              {loading ? (
                <div className='divide-y divide-slate-100 flex-1'>
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div
                      key={item}
                      className='p-5 sm:p-6 animate-pulse flex items-center justify-between gap-4'
                    >
                      <div className='flex items-center gap-4 flex-1'>
                        <div className='h-8 w-8 rounded-xl bg-slate-200 shrink-0' />
                        <div className='h-4 w-3/4 rounded bg-slate-200' />
                      </div>
                      <div className='h-8 w-8 rounded-full bg-slate-100 shrink-0' />
                    </div>
                  ))}
                </div>
              ) : error ? (
                <div className='p-10 text-center text-sm sm:text-base text-rose-600 flex-1 flex items-center justify-center'>
                  {error}
                </div>
              ) : paginatedFaqs.length === 0 ? (
                <div className='p-10 text-center text-sm sm:text-base text-slate-600 flex-1 flex items-center justify-center'>
                  No matching questions found for “{searchQuery}”.
                </div>
              ) : (
                <div className='divide-y divide-slate-100 flex-1'>
                  {paginatedFaqs.map((item, index) => {
                    const itemKey = item.id ?? `${startIndex + index}`
                    const isActive = activeId === itemKey
                    const displayNumber = String(startIndex + index + 1).padStart(
                      2,
                      '0'
                    )

                    return (
                      <div
                        key={itemKey}
                        className={`transition-colors duration-300 ${
                          isActive
                            ? 'bg-gradient-to-r from-sky-50/70 via-white to-violet-50/50'
                            : 'hover:bg-slate-50/70'
                        }`}
                      >
                        <button
                          type='button'
                          onClick={() => setActiveId(isActive ? null : itemKey)}
                          aria-expanded={isActive}
                          className='w-full text-left flex items-center justify-between gap-4 px-5 py-2 sm:px-7 sm:py-3 cursor-pointer'
                        >
                          <div className='flex items-center gap-3.5 sm:gap-4 min-w-0'>
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-all ${
                                isActive
                                  ? 'bg-gradient-to-br from-[#00B4FF] to-[#8B2CF5] text-white shadow-md shadow-sky-500/20'
                                  : 'bg-slate-100 text-[#091642]'
                              }`}
                            >
                              {displayNumber}
                            </span>

                            <span
                              className={`font-INB text-base sm:text-lg leading-snug transition-colors ${
                                isActive ? 'text-[#091642]' : 'text-slate-800'
                              }`}
                            >
                              {item.question}
                            </span>
                          </div>

                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                              isActive
                                ? 'bg-[#091642] border-[#091642] text-white rotate-45'
                                : 'bg-white border-slate-200 text-[#091642]'
                            }`}
                          >
                            <Plus className='h-4 w-4' />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isActive && item.answer && (
                            <MotionDiv
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeInOut' }}
                              className='overflow-hidden'
                            >
                              <div className='px-5 sm:px-7 pb-5 pl-[4.25rem] sm:pl-[5rem]'>
                                <p className='border-l-2 border-[#0EA5E9] pl-4 font-in text-sm sm:text-base text-slate-600 leading-relaxed'>
                                  {item.answer}
                                </p>
                              </div>
                            </MotionDiv>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Clean Pagination Bar */}
            {totalPages > 1 && (
              <div className='mt-5 flex flex-wrap items-center justify-between gap-3 px-1'>
                <span className='text-xs font-mono font-semibold text-slate-500'>
                  Showing {startIndex + 1}–
                  {Math.min(startIndex + ITEMS_PER_PAGE, filteredFaqs.length)} of{' '}
                  {filteredFaqs.length} questions
                </span>

                <div className='flex items-center gap-2'>
                  <button
                    type='button'
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage <= 1}
                    aria-label='Previous page'
                    className='flex h-9 w-9 items-center justify-center rounded-full bg-white hover:bg-[#091642] text-[#091642] hover:text-white disabled:opacity-40 disabled:pointer-events-none border border-slate-200 shadow-2xs transition-colors cursor-pointer'
                  >
                    <ChevronLeft className='h-4 w-4' />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        type='button'
                        onClick={() => handlePageChange(page)}
                        className={`h-9 min-w-9 px-3 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                          page === safePage
                            ? 'bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] text-white shadow-sm'
                            : 'bg-white border border-slate-200 text-slate-600 hover:border-[#0EA5E9]'
                        }`}
                      >
                        {String(page).padStart(2, '0')}
                      </button>
                    )
                  )}

                  <button
                    type='button'
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage >= totalPages}
                    aria-label='Next page'
                    className='flex h-9 w-9 items-center justify-center rounded-full bg-white hover:bg-[#0EA5E9] text-[#091642] hover:text-white disabled:opacity-40 disabled:pointer-events-none border border-slate-200 shadow-2xs transition-colors cursor-pointer'
                  >
                    <ChevronRight className='h-4 w-4' />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
