import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { baseURl } from '../../../baseURL'
import {
  Code2,
  Layers,
  TrendingUp,
  CloudCog,
  Sparkles,
  ArrowUpRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

const MotionDiv = motion.div

const expertiseIcons = [Code2, Layers, TrendingUp, CloudCog]
const expertiseRoutes = [
  '/WebApplications',
  '/ERPSolutions',
  '/DigitalMarketing',
  '/contact'
]

function OurExpertise() {
  const staticExpertise = [
    {
      id: 1,
      header: 'Software Development',
      content:
        'Custom software solutions, mobile app development, and high-speed web engineering.'
    },
    {
      id: 2,
      header: 'ERP Solutions',
      content:
        'Education Sector, Finance, Retail, Wholesale, Real Estate, and Medical Sector.'
    },
    {
      id: 3,
      header: 'Digital Marketing',
      content:
        'Social Media, SEO, Digital Advertisement, SMS, WhatsApp, and Email campaigns.'
    },
    {
      id: 4,
      header: 'IT Consulting',
      content:
        'Strategic planning, IT infrastructure management, and scalable cloud computing.'
    }
  ]

  const [values, setValues] = useState(staticExpertise)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${baseURl}/org/our-expertises/modes/OFFLINE`
        )
        if (!response.ok) throw new Error('Failed to fetch')

        const jsonData = await response.json()
        if (Array.isArray(jsonData) && jsonData.length > 0) {
          setValues(jsonData)
        }
      } catch (error) {
        console.error('Error fetching expertise:', error)
      }
    }

    fetchData()
  }, [])

  return (
    <section className='w-full py-6 lg:py-8 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
      <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#091642] via-[#10215b] to-[#1a1040] text-white p-5 sm:p-6 lg:p-8 shadow-[0_28px_70px_-20px_rgba(9,22,66,0.5)] border border-blue-900/50'>
        {/* Ambient Glow Orbs */}
        <div className='pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#8B2CF5]/25 blur-3xl' />
        <div className='pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#00B4FF]/20 blur-3xl' />

        <div className='relative z-10'>
          <MotionDiv
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className='flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6 will-change-transform'
          >
            <div>
              <div className='inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1 text-xs 2xl:text-sm font-bold uppercase tracking-wider text-sky-300 mb-3'>
                <Sparkles className='h-3.5 w-3.5 text-violet-300' />
                <span>Domain Mastery</span>
              </div>

              <h2 className='font-INB text-3xl sm:text-4xl lg:text-5xl leading-tight'>
                Our{' '}
                <span className='bg-gradient-to-r from-[#00B4FF] to-[#C084FC] bg-clip-text text-transparent'>
                  Expertise
                </span>
              </h2>
            </div>

            <p className='font-in text-sm sm:text-base 2xl:text-lg text-slate-300 max-w-md 2xl:max-w-lg leading-relaxed'>
              Cross-functional engineering capabilities built to modernize legacy
              operations and launch high-growth digital products.
            </p>
          </MotionDiv>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3'>
            {values.map((value, index) => {
              const Icon = expertiseIcons[index % expertiseIcons.length]
              const route = expertiseRoutes[index % expertiseRoutes.length]

              return (
                <MotionDiv
                  key={value.id || index}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.08 }}
                  transition={{
                    delay: index * 0.14,
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={{ y: -4 }}
                  className='group rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/15 hover:border-[#00B4FF]/50 hover:bg-white/[0.1] p-5 2xl:p-7 transition-[background-color,border-color,box-shadow] duration-300 will-change-transform flex flex-col justify-between gap-5'
                >
                  <div>
                    <div className='flex items-center justify-between mb-4'>
                      <div className='h-11 w-11 2xl:h-12 2xl:w-12 rounded-xl bg-gradient-to-br from-[#00B4FF]/25 to-[#8B2CF5]/25 border border-white/15 flex items-center justify-center text-sky-300'>
                        <Icon className='h-5 w-5 2xl:h-6 2xl:w-6' />
                      </div>
                      <span className='text-xs font-bold text-white/30 group-hover:text-sky-300 transition-colors'>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className='font-INB text-xl 2xl:text-2xl text-white mb-2'>
                      {value.header}
                    </h3>
                    <p className='font-in text-sm 2xl:text-base text-slate-300 leading-relaxed'>
                      {value.content}
                    </p>
                  </div>

                  <div className='pt-3 border-t border-white/10'>
                    <Link
                      to={route}
                      className='inline-flex items-center gap-1.5 text-xs 2xl:text-sm font-semibold text-sky-300 group-hover:text-white transition-colors'
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className='h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </Link>
                  </div>
                </MotionDiv>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurExpertise
