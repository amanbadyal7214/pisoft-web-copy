import React, { useEffect, useMemo, useState } from 'react'
import { MessageSquareQuote, Star } from 'lucide-react'
import { baseURl } from '../../baseURL'
import { InfiniteMovingCards } from './Intern/infiniteCards'

function Testimonial() {
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const fetchTestimonials = async () => {
      try {
        const res = await fetch(`${baseURl}/testimonials`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()

        if (isMounted && Array.isArray(data)) {
          const formattedData = data
            .filter((item) => item.isApproved)
            .map((item) => ({
              id: item.id,
              name: item.name,
              quote: item.feedback,
              image: item.dp
                ? item.dp.startsWith('data:')
                  ? item.dp
                  : `data:image/gif;base64,${item.dp}`
                : item.tempDp,
              rating: item.rating
            }))

          setTestimonials(formattedData)
        }
      } catch (err) {
        console.error('Failed to fetch testimonials:', err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchTestimonials()
    return () => {
      isMounted = false
    }
  }, [])

  const averageRating = useMemo(() => {
    const rated = testimonials.filter((t) => Number(t.rating) > 0)
    if (rated.length === 0) return '5.0'
    const avg =
      rated.reduce((sum, item) => sum + Number(item.rating), 0) / rated.length
    return avg.toFixed(1)
  }, [testimonials])

  return (
    <section className='relative w-full overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-sky-50/30 py-5 sm:py-6 border-y border-slate-200/70'>
      {/* Subtle Ambient Glows */}
      <div className='pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-sky-100/50 blur-3xl' />
      <div className='pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-violet-100/50 blur-3xl' />

      <div className='relative z-10 mx-auto w-full max-w-[1850px] px-4 sm:px-8 md:px-10 lg:px-14'>
        {/* Editorial Header */}
        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-slate-200/80'>
          <div className='max-w-3xl'>
            <div className='inline-flex items-center gap-2 rounded-full bg-white border border-sky-200/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#0EA5E9] shadow-2xs mb-3'>
              <MessageSquareQuote className='h-3.5 w-3.5' />
              <span>Client Voices • Verified Partners</span>
            </div>

            <h2 className='font-INB text-3xl sm:text-4xl md:text-5xl leading-[1.08] tracking-tight text-[#091642]'>
              A Word From Our{' '}
              <span className='bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] bg-clip-text text-transparent'>
                Satisfied Clients
              </span>
            </h2>

            <p className='font-in mt-2.5 text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed'>
              Hear directly from our partners and clients about how our custom
              software and enterprise solutions have created measurable impact.
            </p>
          </div>

          {/* Client Trust Pill */}
          <div className='inline-flex items-center gap-4 self-start lg:self-auto rounded-2xl bg-white border border-slate-200/90 px-5 py-3.5 shadow-sm'>
            <div className='flex flex-col'>
              <div className='flex items-center gap-1'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className='h-4 w-4 fill-amber-400 text-amber-400'
                  />
                ))}
                <span className='ml-1.5 font-INB text-base text-blue-950'>
                  {averageRating}/5
                </span>
              </div>
              <span className='text-xs font-medium text-slate-500 mt-0.5'>
                350+ Clients Served Across Industries
              </span>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel / Loading Skeletons */}
        <div className='mt-3'>
          {loading ? (
            <div className='grid grid-cols-1 md:grid-cols-3 gap-5 py-4'>
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className='rounded-[24px] bg-white border border-slate-200 p-6 shadow-sm animate-pulse space-y-4'
                >
                  <div className='flex justify-between'>
                    <div className='h-9 w-9 rounded-xl bg-slate-200' />
                    <div className='h-6 w-24 rounded-full bg-slate-200' />
                  </div>
                  <div className='space-y-2'>
                    <div className='h-4 w-full rounded bg-slate-200' />
                    <div className='h-4 w-5/6 rounded bg-slate-200' />
                    <div className='h-4 w-2/3 rounded bg-slate-200' />
                  </div>
                  <div className='pt-4 border-t border-slate-100 flex items-center gap-3'>
                    <div className='h-11 w-11 rounded-full bg-slate-200' />
                    <div className='space-y-1.5'>
                      <div className='h-3.5 w-28 rounded bg-slate-200' />
                      <div className='h-3 w-20 rounded bg-slate-100' />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : testimonials.length === 0 ? (
            <div className='rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm sm:text-base text-slate-600'>
              Client feedback is currently syncing. Please check back shortly.
            </div>
          ) : (
            <InfiniteMovingCards
              items={testimonials}
              direction='left'
              speed='slow'
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
