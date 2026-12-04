'use client'

import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  X
} from 'lucide-react'
import { cn } from '../../lib/util'

const MotionDiv = motion.div

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'CL'

const StarRow = ({ rating = 5 }) => {
  const numericRating = Math.min(5, Math.max(0, Math.round(Number(rating) || 5)))
  return (
    <div className='inline-flex items-center gap-0.5'>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            'h-3.5 w-3.5',
            star <= numericRating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-slate-100 text-slate-300'
          )}
        />
      ))}
    </div>
  )
}

const ClientAvatar = ({ image, name }) => {
  const [imgError, setImgError] = useState(false)

  if (image && !imgError) {
    return (
      <img
        src={image}
        alt={name}
        loading='lazy'
        onError={() => setImgError(true)}
        className='h-11 w-11 rounded-full object-cover ring-2 ring-sky-100 shrink-0'
      />
    )
  }

  return (
    <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#091642] to-[#2563EB] text-xs font-INB text-white ring-2 ring-sky-100'>
      {getInitials(name)}
    </div>
  )
}

export const InfiniteMovingCards = ({
  items = [],
  direction = 'left',
  speed = 'slow',
  pauseOnHover = true,
  className
}) => {
  const containerRef = useRef(null)
  const [activeItem, setActiveItem] = useState(null)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(0)

  const speedMap = {
    fast: '32s',
    normal: '42s',
    slow: '55s'
  }
  const animationDuration = speedMap[speed] || '45s'

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveItem(null)
    }
    if (activeItem) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeItem])

  const scrollByAmount = 380

  const scrollLeft = () => {
    containerRef.current?.scrollBy({ left: -scrollByAmount, behavior: 'smooth' })
  }

  const scrollRight = () => {
    containerRef.current?.scrollBy({ left: scrollByAmount, behavior: 'smooth' })
  }

  const handleTouchStart = (e) => {
    if (pauseOnHover) setIsPaused(true)
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e, item) => {
    if (pauseOnHover) setIsPaused(false)
    const diffX = Math.abs(e.changedTouches[0].clientX - touchStartX.current)
    if (diffX < 10) setActiveItem(item)
  }

  const duplicatedItems = items.length > 0 ? [...items, ...items] : []

  return (
    <>
      <div className='relative group/carousel'>
        {/* Left & Right Navigation Buttons */}
        <button
          type='button'
          onClick={scrollLeft}
          aria-label='Scroll Left'
          className='hidden sm:flex items-center justify-center absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-blue-950 shadow-lg hover:bg-blue-950 hover:text-white transition-all cursor-pointer'
        >
          <ChevronLeft className='h-5 w-5' />
        </button>
        <button
          type='button'
          onClick={scrollRight}
          aria-label='Scroll Right'
          className='hidden sm:flex items-center justify-center absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-blue-950 shadow-lg hover:bg-[#0EA5E9] hover:text-white hover:border-[#0EA5E9] transition-all cursor-pointer'
        >
          <ChevronRight className='h-5 w-5' />
        </button>

        <div
          ref={containerRef}
          className={cn(
            'testimonial-scroller z-10 w-full overflow-x-auto py-2 lg:[mask-image:linear-gradient(to_right,transparent,white_4%,white_96%,transparent)]',
            className
          )}
        >
          <ul
            onMouseEnter={() => pauseOnHover && setIsPaused(true)}
            onMouseLeave={() => pauseOnHover && setIsPaused(false)}
            style={{ '--animation-duration': animationDuration }}
            className={cn(
              'flex w-max min-w-full shrink-0 flex-nowrap gap-3.5 px-2 sm:px-4',
              items.length > 0 &&
                (direction === 'right'
                  ? 'animate-testimonial-scroll-reverse'
                  : 'animate-testimonial-scroll'),
              (isPaused || Boolean(activeItem)) && 'testimonial-paused'
            )}
          >
            {duplicatedItems.map((item, idx) => {
              const quoteText = item.quote || ''
              const isLong = quoteText.length > 175
              return (
                <li
                  key={`${item.id || item.name}-${idx}`}
                  onClick={() => setActiveItem(item)}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={(e) => handleTouchEnd(e, item)}
                  className='group relative w-[310px] sm:w-[390px] md:w-[440px] shrink-0 rounded-[24px] bg-white border border-slate-200/90 p-6 sm:p-7 shadow-[0_14px_40px_-15px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_55px_-15px_rgba(9,22,66,0.16)] hover:border-sky-300 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between'
                >
                  {/* Top Quote Badge & Rating */}
                  <div>
                    <div className='flex items-center justify-between gap-3 mb-4'>
                      <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 border border-sky-100 text-[#0EA5E9] group-hover:bg-gradient-to-br group-hover:from-[#00B4FF] group-hover:to-[#8B2CF5] group-hover:text-white transition-colors'>
                        <Quote className='h-4 w-4' />
                      </div>
                      <div className='inline-flex items-center gap-2 rounded-full bg-slate-50 border border-slate-200/80 px-3 py-1'>
                        <StarRow rating={item.rating || 5} />
                        {item.rating && (
                          <span className='text-[11px] font-bold text-blue-950'>
                            {item.rating}/5
                          </span>
                        )}
                      </div>
                    </div>

                    <blockquote className='font-in text-sm sm:text-base text-slate-700 leading-relaxed'>
                      “{isLong ? `${quoteText.slice(0, 175).trim()}...` : quoteText}”
                    </blockquote>
                  </div>

                  {/* Client Footer */}
                  <div className='mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3'>
                    <div className='flex items-center gap-3 min-w-0'>
                      <ClientAvatar image={item.image} name={item.name} />
                      <div className='min-w-0'>
                        <div className='font-INB text-sm sm:text-base text-blue-950 truncate'>
                          {item.name}
                        </div>
                        <div className='flex items-center gap-1 text-[11px] font-medium text-emerald-600'>
                          <CheckCircle2 className='h-3 w-3 shrink-0' />
                          <span>Verified Client</span>
                        </div>
                      </div>
                    </div>

                    <span className='inline-flex items-center gap-1 text-xs font-semibold text-[#0EA5E9] opacity-85 group-hover:opacity-100 shrink-0'>
                      <span>Read</span>
                      <ArrowUpRight className='h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Full Testimonial Modal */}
        <AnimatePresence>
          {activeItem && (
            <MotionDiv
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className='fixed inset-0 z-50 flex items-center justify-center px-4 backdrop-blur-md bg-blue-950/40'
            >
              <MotionDiv
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className='relative bg-white rounded-[28px] shadow-2xl max-w-2xl w-full max-h-[90vh] p-6 sm:p-8 border border-slate-200 overflow-y-auto'
              >
                <button
                  type='button'
                  onClick={() => setActiveItem(null)}
                  className='absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-[#0EA5E9] transition-colors cursor-pointer'
                  aria-label='Close'
                >
                  <X className='h-5 w-5' />
                </button>

                <div className='flex items-center gap-4 pr-10'>
                  <ClientAvatar image={activeItem.image} name={activeItem.name} />
                  <div>
                    <div className='text-xs font-bold uppercase tracking-wider text-[#0EA5E9]'>
                      Client Testimonial
                    </div>
                    <h3 className='text-xl sm:text-2xl font-INB text-[#091642]'>
                      {activeItem.name}
                    </h3>
                    <div className='flex items-center gap-2 mt-1'>
                      <StarRow rating={activeItem.rating || 5} />
                      {activeItem.rating && (
                        <span className='text-xs font-semibold text-slate-600'>
                          {activeItem.rating}/5 Rating
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className='mt-6 rounded-2xl bg-slate-50 border border-slate-200/80 p-5 sm:p-6'>
                  <Quote className='h-6 w-6 text-[#0EA5E9]/50 mb-2' />
                  <p className='text-slate-700 font-in text-base sm:text-lg leading-relaxed'>
                    {activeItem.quote}
                  </p>
                </div>

                <div className='mt-6 flex justify-end'>
                  <button
                    type='button'
                    onClick={() => setActiveItem(null)}
                    className='px-6 py-2.5 rounded-full bg-[#091642] hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] text-white text-sm font-semibold transition-all cursor-pointer'
                  >
                    Close Story
                  </button>
                </div>
              </MotionDiv>
            </MotionDiv>
          )}
        </AnimatePresence>

        <style>{`
          .testimonial-scroller::-webkit-scrollbar {
            height: 0px;
          }
          .testimonial-scroller {
            scrollbar-width: none;
          }

          @keyframes testimonialScroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          @keyframes testimonialScrollReverse {
            from {
              transform: translateX(-50%);
            }
            to {
              transform: translateX(0);
            }
          }

          .animate-testimonial-scroll {
            animation: testimonialScroll var(--animation-duration, 45s) linear infinite;
          }

          .animate-testimonial-scroll-reverse {
            animation: testimonialScrollReverse var(--animation-duration, 55s) linear infinite;
          }

          .testimonial-paused {
            animation-play-state: paused !important;
          }
        `}</style>
      </div>
    </>
  )
}
