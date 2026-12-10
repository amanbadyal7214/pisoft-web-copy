import React, { useEffect, useState, lazy, Suspense, useMemo } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion'
import { Link } from 'react-router-dom'
import ScrollToHashElement from '../components/ScrollToHash'
import { baseURl } from '../../baseURL'
import { Example } from '../components/Corn'
import Navbar from '../components/Navbar'
import { NavbarDemo } from '../components/navbar/Navbar2'
import BlurText from '../components/BlurText'
import { Helmet } from 'react-helmet'
import {
  Sparkles,
  ArrowUpRight,
  Building2,
  Cpu,
  Layers,
  ShieldCheck,
  MapPin
} from 'lucide-react'

const Tech = lazy(() => import('../components/About/Tech'))
const Stepp = lazy(() => import('../components/About/Stepp'))
const Footer = lazy(() => import('../components/Footer'))
const AuthFloatingButtons = lazy(() =>
  import('../components/AuthFloatingButtons')
)
const SocialLinks = lazy(() => import('../components/SocialLinks'))
const ScrollButtons = lazy(() => import('../components/TopBottomButtons'))
const WhyUs = lazy(() => import('../components/About/WhyChooseUs'))
const OurValues = lazy(() => import('../components/About/Values'))
const OurExpertise = lazy(() => import('../components/About/Expertise'))

const MotionDiv = motion.div

function About() {
  const { scrollYProgress, scrollY } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  })
  const heroImageY = useTransform(scrollY, [0, 500], [0, -28])

  const [showAuthButtons] = useState(true)
  const [content, setContent] = useState({
    message: '',
    visions: '',
    missions: ''
  })

  useEffect(() => {
    const cleanHTML = (html) => {
      const parser = new DOMParser()
      const doc = parser.parseFromString(html, 'text/html')
      doc.querySelectorAll('[style]').forEach((el) => el.removeAttribute('style'))
      return doc.body.innerHTML
    }

    async function fetchContent() {
      try {
        const endpoints = [
          `${baseURl}/org/about-us/modes/OFFLINE`,
          `${baseURl}/org/our-vision/modes/OFFLINE`,
          `${baseURl}/org/our-mission/modes/OFFLINE`
        ]
        const responses = await Promise.all(endpoints.map((url) => fetch(url)))
        if (responses.some((res) => !res.ok)) {
          throw new Error('Failed to fetch about content')
        }
        const [aboutHTML, visionHTML, missionHTML] = await Promise.all(
          responses.map((res) => res.text())
        )
        setContent({
          message: aboutHTML,
          visions: cleanHTML(visionHTML),
          missions: cleanHTML(missionHTML)
        })
      } catch (error) {
        console.error(error)
      }
    }

    fetchContent()
  }, [])

  const memoizedMessage = useMemo(() => {
    if (!content.message || !content.message.trim()) return null
    return content.message
      .split('\n')
      .filter((line) => line.trim().length > 0)
      .map((line, idx) => (
        <div
          key={idx}
          className='font-in text-sm sm:text-base text-slate-600 leading-relaxed'
          dangerouslySetInnerHTML={{ __html: line }}
        />
      ))
  }, [content.message])

  return (
    <>
      <Helmet>
        <title>Pisoft Informatics: About Us | Custom Software & ERP Solutions</title>
        <meta
          name='description'
          content='Pisoft Informatics delivers custom software, web, and mobile app solutions. Learn how our IT services and ERP expertise are loading businesses for success.'
        />
        <meta
          name='keywords'
          content='Pisoft Informatics, IT company India, software development, custom software solutions, web development, mobile app development, business technology, digital transformation, IT consulting, tech company, services, loading, pisoft, software, solutions, erp, informatics, how'
        />
        <meta property='og:url' content='https://Pisoftinformatics.com/about' />
        <link rel='canonical' href='https://Pisoftinformatics.com/about' />
      </Helmet>

      <ScrollToHashElement />
      <MotionDiv
        style={{ scaleX: smoothProgress }}
        className='fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] pointer-events-none'
      />
      <Suspense fallback={null}>
        <SocialLinks className='hidden lg:block' />
      </Suspense>

      <main className='w-full overflow-hidden bg-slate-50/40'>
        <div className='w-full flex flex-col relative'>
          {/* Navbar */}
          <div className='fixed top-0 left-0 w-full pt-2 px-4 xl:px-8 z-50 hidden lg:block'>
            <AnimatePresence>
              {showAuthButtons && (
                <MotionDiv
                  initial={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <Suspense fallback={null}>
                    <AuthFloatingButtons />
                  </Suspense>
                </MotionDiv>
              )}
            </AnimatePresence>

            <div className='flex items-center justify-center'>
              <Navbar className='hidden lg:block' />
              <NavbarDemo />
            </div>
          </div>

          {/* Mobile Nav & Floating Btn */}
          <div className='fixed left-1 -top-2 z-50 lg:hidden'>
            <Navbar />
          </div>
          <div className='fixed top-4 right-4 z-50 max-w-[90%] sm:max-w-none lg:hidden'>
            <Example />
          </div>
          {showAuthButtons && (
            <div className='block lg:hidden'>
              <Suspense fallback={null}>
                <AuthFloatingButtons />
              </Suspense>
            </div>
          )}

          {/* Scroll buttons */}
          <Suspense fallback={null}>
            <ScrollButtons />
          </Suspense>

          {/* HERO SECTION */}
          <section
            id='about-us'
            className='relative pt-20 pb-6 sm:pt-24 sm:pb-8 lg:pt-28 lg:pb-10 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 overflow-hidden bg-gradient-to-b from-[#f4f8ff] via-white to-slate-50/40'
          >
            {/* Subtle Architectural Grid & Glow Orbs */}
            <div
              aria-hidden='true'
              className='pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-35'
            />
            <div className='pointer-events-none absolute -top-24 left-1/4 h-80 w-80 2xl:h-[28rem] 2xl:w-[28rem] rounded-full bg-[#00B4FF]/15 blur-3xl' />
            <div className='pointer-events-none absolute top-16 right-1/6 h-80 w-80 2xl:h-[28rem] 2xl:w-[28rem] rounded-full bg-[#8B2CF5]/12 blur-3xl' />

            <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto relative z-10'>
              <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 2xl:gap-16 items-center'>
                {/* Left Column: Headline, Copy, CTAs & Credibility Strip */}
                <MotionDiv
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className='lg:col-span-6 space-y-5 2xl:space-y-6'
                >
                  <div className='inline-flex items-center gap-2 rounded-full bg-white/90 border border-sky-200/90 px-3.5 py-1.5 text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[#0EA5E9] shadow-xs'>
                    <Sparkles className='h-3.5 w-3.5' />
                    <span>About Pisoft Informatics • Est. 2016</span>
                  </div>

                  <h1 className='font-INB text-3xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem] 2xl:text-6xl text-[#091642] leading-[1.08] tracking-tight'>
                    Bringing Bold Ideas to{' '}
                    <span className='bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] bg-clip-text text-transparent'>
                      Digital Reality
                    </span>
                  </h1>

                  <div className='space-y-3 max-w-2xl 2xl:max-w-3xl'>
                    {memoizedMessage || (
                      <>
                        <p className='font-in text-sm sm:text-base xl:text-[17px] 2xl:text-lg text-slate-600 leading-relaxed'>
                          Founded in 2016, Pisoft Informatics bridges enterprise
                          technology and real-world business growth. Our
                          engineers deliver custom software, intelligent ERP
                          suites, web platforms, and mobile apps built for scale.
                        </p>
                        <p className='font-in text-sm sm:text-base xl:text-[17px] 2xl:text-lg text-slate-600 leading-relaxed'>
                          From initial discovery to 24/7 cloud operations, we
                          help ambitious organizations automate workflows and
                          thrive in the digital era.
                        </p>
                      </>
                    )}
                  </div>

                  <div className='pt-1 flex flex-wrap items-center gap-3 2xl:gap-4'>
                    <Link
                      to='/contact'
                      className='inline-flex items-center gap-2 rounded-full bg-[#091642] hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] px-6 py-3 2xl:px-7 2xl:py-3.5 text-xs sm:text-sm 2xl:text-base font-semibold text-white shadow-lg shadow-blue-950/15 transition-all duration-300'
                    >
                      <span>Start a Conversation</span>
                      <ArrowUpRight className='h-4 w-4' />
                    </Link>
                    <Link
                      to='/ERPSolutions'
                      className='inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-sky-300 px-6 py-3 2xl:px-7 2xl:py-3.5 text-xs sm:text-sm 2xl:text-base font-semibold text-[#091642] shadow-xs transition-all duration-200'
                    >
                      <span>Explore ERP Solutions</span>
                    </Link>
                  </div>

                  {/* Grounding Metrics Strip */}
                  <div className='pt-3 grid grid-cols-3 gap-2 sm:gap-3 2xl:gap-4'>
                    {[
                      { value: '2016', label: 'Founded & Growing' },
                      { value: 'ERP & AI', label: 'Enterprise Core' },
                      { value: '24/7', label: 'Cloud & SecOps' }
                    ].map((stat, idx) => (
                      <MotionDiv
                        key={stat.label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.15 + idx * 0.07 }}
                        whileHover={{ y: -3 }}
                        className='rounded-2xl bg-white/90 border border-slate-200/80 px-2.5 py-2.5 sm:px-3.5 sm:py-3 2xl:px-5 2xl:py-4 shadow-xs transition-shadow hover:shadow-md'
                      >
                        <div className='font-INB text-base sm:text-xl 2xl:text-2xl text-[#091642]'>
                          {stat.value}
                        </div>
                        <div className='text-[10px] sm:text-[11px] 2xl:text-xs font-medium text-slate-500 leading-tight'>
                          {stat.label}
                        </div>
                      </MotionDiv>
                    ))}
                  </div>
                </MotionDiv>

                {/* Right Column: Rich Multi-Image Visual Bento Collage */}
                <MotionDiv
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  style={{ y: heroImageY }}
                  className='lg:col-span-6'
                >
                  <div className='grid grid-cols-12 gap-3 2xl:gap-4'>
                    {/* Main Studio / Team Photo */}
                    <div className='col-span-12 relative h-60 sm:h-72 xl:h-80 2xl:h-96 rounded-3xl overflow-hidden border border-slate-200/90 shadow-[0_24px_55px_-18px_rgba(9,22,66,0.28)] group'>
                      <img
                        src='/website-Photo.webp'
                        alt='Pisoft Informatics Engineering Team'
                        className='w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105'
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-[#091642]/90 via-[#091642]/25 to-transparent' />

                      <div className='absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#091642] shadow-sm'>
                        <MapPin className='h-3.5 w-3.5 text-[#0EA5E9]' />
                        <span>Mohali HQ • Innovation Center</span>
                      </div>

                      <div className='absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3'>
                        <div>
                          <div className='text-[11px] font-bold uppercase tracking-wider text-sky-300'>
                            Full-Stack Engineering Studio
                          </div>
                          <div className='font-INB text-lg sm:text-xl text-white'>
                            Built for Enterprise Scale &amp; Reliability
                          </div>
                        </div>
                        <div className='hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-white'>
                          <Building2 className='h-5 w-5 text-[#00B4FF]' />
                        </div>
                      </div>
                    </div>

                    {/* Sub-Image 1: Software Engineering */}
                    <div className='col-span-6 relative h-40 sm:h-44 xl:h-48 2xl:h-56 rounded-2xl overflow-hidden border border-slate-200/90 shadow-md group'>
                      <img
                        src='/softvid.webp'
                        alt='Custom AI and Software Engineering'
                        loading='lazy'
                        className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-[#091642]/85 via-[#091642]/20 to-transparent' />
                      <div className='absolute bottom-3 left-3 right-3'>
                        <div className='inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-sky-300'>
                          <Cpu className='h-3 w-3' />
                          <span>Custom Software</span>
                        </div>
                        <div className='font-INB text-xs sm:text-sm text-white'>
                          AI &amp; Cloud Systems
                        </div>
                      </div>
                    </div>

                    {/* Sub-Image 2: Global Enterprise Reach */}
                    <div className='col-span-6 relative h-40 sm:h-44 xl:h-48 2xl:h-56 rounded-2xl overflow-hidden border border-slate-200/90 shadow-md group'>
                      <img
                        src='/services9.webp'
                        alt='Global Enterprise Solutions'
                        loading='lazy'
                        className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-[#091642]/85 via-[#091642]/20 to-transparent' />
                      <div className='absolute bottom-3 left-3 right-3'>
                        <div className='inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-violet-300'>
                          <Layers className='h-3 w-3' />
                          <span>Global Scale</span>
                        </div>
                        <div className='font-INB text-xs sm:text-sm text-white flex items-center gap-1.5'>
                          <span>Enterprise Delivery</span>
                          <ShieldCheck className='h-3.5 w-3.5 text-[#00B4FF]' />
                        </div>
                      </div>
                    </div>
                  </div>
                </MotionDiv>
              </div>
            </div>
          </section>

          {/* Lazy-load below-the-fold sections */}
          <Suspense fallback={null}>
            <Tech />
          </Suspense>

          <Suspense
            fallback={
              <div className='py-12 text-center text-sm text-slate-500'>
                Loading sections...
              </div>
            }
          >
            <WhyUs />
            <OurValues />
            <OurExpertise />
          </Suspense>

          <Suspense fallback={null}>
            <Stepp />
          </Suspense>

          {/* Vision & Mission */}
          <section className='w-full py-6 lg:py-8 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 overflow-hidden'>
            <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto flex flex-col gap-6 lg:gap-8'>
              {/* Vision */}
              <MotionDiv
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className='flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-12'
              >
                <div
                  id='our-vision'
                  className='w-full md:w-2/3 text-center md:text-left'
                >
                  <Suspense fallback={null}>
                    <BlurText
                      text='Our Vision'
                      delay={200}
                      animateBy='words'
                      direction='top'
                      className='mt-2 mb-4 font-INB text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-blue-950 justify-center md:justify-start'
                    />
                  </Suspense>

                  <div className='font-in text-sm sm:text-base lg:text-lg 2xl:text-xl text-slate-700 text-justify leading-relaxed'>
                    <div dangerouslySetInnerHTML={{ __html: content.visions }} />
                  </div>
                </div>

                <MotionDiv
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className='w-full max-w-sm md:max-w-none md:w-1/3 flex justify-center overflow-hidden rounded-2xl aspect-[6/4]'
                >
                  <img
                    src='/vision.webp'
                    loading='lazy'
                    alt='Vision'
                    style={{
                      filter: 'hue-rotate(182deg) saturate(1.2) brightness(0.95)'
                    }}
                    className='w-full h-full object-contain rounded-2xl'
                  />
                </MotionDiv>
              </MotionDiv>

              {/* Mission */}
              <MotionDiv
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className='flex flex-col md:flex-row-reverse items-center justify-between gap-8 lg:gap-12'
              >
                <div
                  id='our-mission'
                  className='w-full md:w-2/3 text-center md:text-left'
                >
                  <Suspense fallback={null}>
                    <BlurText
                      text='Our Mission'
                      delay={200}
                      animateBy='words'
                      direction='top'
                      className='mt-2 mb-4 font-INB text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-blue-950 justify-center md:justify-start'
                    />
                  </Suspense>

                  <div className='font-in text-sm sm:text-base lg:text-lg 2xl:text-xl text-slate-700 text-justify leading-relaxed'>
                    <div dangerouslySetInnerHTML={{ __html: content.missions }} />
                  </div>
                </div>

                <MotionDiv
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className='w-full max-w-sm md:max-w-none md:w-1/3 flex justify-center overflow-hidden rounded-2xl aspect-[6/4]'
                >
                  <img
                    src='/mission.webp'
                    loading='lazy'
                    alt='Mission'
                    style={{
                      filter: 'hue-rotate(228deg) saturate(1.15) brightness(0.92)'
                    }}
                    className='w-full h-full object-contain rounded-2xl'
                  />
                </MotionDiv>
              </MotionDiv>
            </div>
          </section>
        </div>
      </main>

      <footer className='relative bg-white z-10'>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </footer>
    </>
  )
}

export default About
