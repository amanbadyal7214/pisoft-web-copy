import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaQuestion } from 'react-icons/fa'

const MotionDiv = motion.div
import { baseURl } from '../../../baseURL'
import { LuFileStack } from 'react-icons/lu'
import { FaPeopleGroup } from 'react-icons/fa6'
import { MdMiscellaneousServices } from 'react-icons/md'
import { SiFuturelearn } from 'react-icons/si'
import { Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const iconList = [
  LuFileStack,
  FaPeopleGroup,
  MdMiscellaneousServices,
  SiFuturelearn
]

const fallbackFeatures = [
  {
    id: 1,
    header: 'Proven Track Record',
    content:
      "We've delivered successful software, web, and ERP projects for businesses of all sizes and industries."
  },
  {
    id: 2,
    header: 'Expert Engineering Team',
    content:
      'Our team of professionals brings deep expertise in enterprise IT solutions and a passion for innovation.'
  },
  {
    id: 3,
    header: 'Personalized Service',
    content:
      "We take the time to understand our clients' unique needs and engineer tailored, high-ROI solutions."
  },
  {
    id: 4,
    header: 'Continuous Innovation',
    content:
      "We're committed to staying ahead with modern AI, cloud-native, and cybersecurity standards."
  }
]

const WhyUs = () => {
  const [features, setFeatures] = useState(fallbackFeatures)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${baseURl}/org/why-choose-us/modes/OFFLINE`
        )
        if (!response.ok) throw new Error('Failed to fetch')

        const jsonData = await response.json()
        if (Array.isArray(jsonData) && jsonData.length > 0) {
          setFeatures(jsonData)
        }
      } catch (error) {
        console.error('Error fetching why-choose-us:', error)
      }
    }

    fetchData()
  }, [])

  return (
    <section className='w-full py-6 lg:py-8 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
      <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto rounded-3xl bg-gradient-to-br from-slate-50 via-white to-sky-50/70 border border-slate-200/80 p-5 sm:p-6 lg:p-7 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.08)]'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center'>
          {/* Left Visual & Headline */}
          <MotionDiv
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className='lg:col-span-5 flex flex-col gap-4 2xl:gap-5 will-change-transform'
          >
            <div className='inline-flex w-fit items-center gap-2 rounded-full bg-sky-50 border border-sky-200/80 px-3.5 py-1 text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[#0EA5E9]'>
              <Sparkles className='h-3.5 w-3.5' />
              <span>Why Choose Pisoft</span>
            </div>

            <h2 className='font-INB text-3xl sm:text-4xl 2xl:text-5xl text-[#091642] leading-tight'>
              Built for Precision,{' '}
              <span className='bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] bg-clip-text text-transparent'>
                Trusted for Scale
              </span>
            </h2>

            <p className='font-in text-sm sm:text-base 2xl:text-lg text-slate-600 leading-relaxed'>
              We provide exceptional engineering with unmatched dedication. Your
              satisfaction and measurable ROI drive every sprint.
            </p>

            {/* Studio Photo Card instead of Clipart */}
            <div className='relative mt-2 rounded-2xl overflow-hidden border border-slate-200/80 shadow-md group'>
              <img
                src='/meeting.avif'
                alt='Dedicated engineering consultation at Pisoft Informatics'
                loading='lazy'
                className='w-full h-56 sm:h-64 2xl:h-72 object-cover transition-transform duration-700 group-hover:scale-105'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-[#091642]/90 via-[#091642]/20 to-transparent' />
              <div className='absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3'>
                <div className='flex items-center gap-2.5'>
                  <CheckCircle2 className='h-5 w-5 text-[#00B4FF] shrink-0' />
                  <span className='text-xs sm:text-sm font-medium text-white'>
                    Dedicated teams • Transparent sprints • Zero shortcuts
                  </span>
                </div>
                <Link
                  to='/contact'
                  className='hidden sm:inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 px-3 py-1.5 text-xs font-semibold text-white transition-colors shrink-0'
                >
                  <span>Talk to Us</span>
                  <ArrowUpRight className='h-3.5 w-3.5' />
                </Link>
              </div>
            </div>
          </MotionDiv>

          {/* Right Feature Cards */}
          <div className='lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3'>
            {features.map((feature, index) => {
              const Icon = iconList[index % iconList.length] || FaQuestion
              const accentBadge = [
                'from-[#091642] to-[#1e3a8a]',
                'from-[#00B4FF] to-[#2563EB]',
                'from-[#8B2CF5] to-[#6366F1]',
                'from-[#0EA5E9] to-[#091642]'
              ][index % 4]

              return (
                <MotionDiv
                  key={feature.id || index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.06, 0.24),
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={{ y: -4 }}
                  className='group rounded-2xl bg-white border border-slate-200/80 p-5 2xl:p-6 shadow-[0_12px_30px_-15px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_45px_-15px_rgba(9,22,66,0.14)] hover:border-sky-200 transition-[box-shadow,border-color] duration-300 will-change-transform flex flex-col justify-between gap-4'
                >
                  <div className='flex items-center justify-between'>
                    <div
                      className={`h-11 w-11 2xl:h-12 2xl:w-12 rounded-xl bg-gradient-to-br ${accentBadge} text-white flex items-center justify-center shadow-md`}
                    >
                      <Icon className='text-lg 2xl:text-xl' />
                    </div>
                    <span className='text-xs font-bold text-slate-300 group-hover:text-[#0EA5E9] transition-colors'>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <h3 className='font-INB text-lg 2xl:text-xl text-[#091642] mb-1.5 group-hover:text-[#0EA5E9] transition-colors'>
                      {feature.header}
                    </h3>
                    <p className='font-in text-sm 2xl:text-base text-slate-600 leading-relaxed'>
                      {feature.content}
                    </p>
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

export default WhyUs
