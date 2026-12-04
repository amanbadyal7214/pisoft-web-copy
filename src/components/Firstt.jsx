import React, {
  useRef,
  useState,
  useEffect,
  lazy,
  Suspense,
  useCallback,
  useMemo
} from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

const Button = lazy(() => import('./Button'))
const Marquee = lazy(() => import('./Marquee'))
const Horizontal = lazy(() => import('./HorizontalScroll'))
const ScrollT = lazy(() => import('./Page'))
const Footer = lazy(() => import('./Footer'))
const Hover = lazy(() => import('./HoverCard2'))
const SwipableCardCarousel = lazy(() => import('./SwipableCardCarousel'))
const AuthFloatingButtons = lazy(() => import('./AuthFloatingButtons'))
const Testimonial = lazy(() => import('./testimonial'))

import AccordionMenu from './ServiceCard'
import { NavbarDemo } from './navbar/Navbar2'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './Navbar'
import { Example } from './Corn'
import ScrollButtons from './TopBottomButtons'
import { Helmet } from 'react-helmet'
import {
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Layers,
  ShoppingCart,
  ShieldCheck
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const fallbackLoader = (
  <div className='h-10 w-full text-center text-blue-950'>Loading...</div>
)

export default function Firstt() {
  const svgRef = useRef(null)
  const staticTextRef = useRef(null)
  const outerref = useRef(null)
  const triggerRef = useRef(null)
  const textRef = useRef(null)
  const videoRef = useRef(null)
  const [isVideoReady, setIsVideoReady] = useState(false)

  const handleVideoReady = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsVideoReady(true))
        .catch(() => {
          // Keep fallback image visible if autoplay is blocked
        })
    } else {
      setIsVideoReady(true)
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (video && video.readyState >= 3) {
      handleVideoReady()
    }
  }, [handleVideoReady])

  function useArrayRef() {
    const letterRefs = useRef([])
    const setLetterRef = useCallback(node => {
      if (node && !letterRefs.current.includes(node)) {
        letterRefs.current.push(node)
      }
    }, [])
    return [letterRefs, setLetterRef]
  }

  const [letterRef, setLetterRef] = useArrayRef()

  useGSAP(() => {
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop: value =>
        value !== undefined ? window.scrollTo(0, value) : window.scrollY,
      getBoundingClientRect: () => ({
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      }),
      pinType: document.body.style.transform ? 'transform' : 'fixed'
    })

    const isMobile = window.innerWidth < 768
    if (textRef.current) {
      textRef.current.setAttribute('y', isMobile ? '50%' : '45%')
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: outerref.current,
        start: 'top top',
        end: 'bottom+=10% top',
        pin: true,
        scrub: 0.7,
        scroller: document.body
      }
    })

    tl.fromTo(
      svgRef.current,
      { scale: 1, transformOrigin: 'center center' },
      { scale: 50, ease: 'power2.inOut' }
    )
    tl.to(staticTextRef.current, { opacity: 0, duration: 0.5 }, 0)

    gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top 80%',
        end: 'bottom 30%',
        scrub: 1,
        toggleActions: 'play none none reverse',
        scroller: document.body
      }
    })

    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  const [showAuthButtons, setShowAuthButtons] = useState(true)

  // useEffect(() => {
  //   const handleScroll = () => setShowAuthButtons(window.scrollY <= 100)
  //   window.addEventListener('scroll', handleScroll, { passive: true })
  //   return () => window.removeEventListener('scroll', handleScroll)
  // }, [])

  const introCapabilities = useMemo(
    () => [
      {
        icon: Code2,
        title: 'Custom Product Engineering',
        desc: 'End-to-end web, SaaS, and mobile software built for speed, reliability, and clean scalable architecture.'
      },
      {
        icon: Layers,
        title: 'Enterprise ERP & Automation',
        desc: 'Tailored ERP suites for Education, Finance, Healthcare, Automobile, and Tour & Travel operations.'
      },
      {
        icon: Cloud,
        title: 'Legacy Modernization & Cloud',
        desc: 'Upgrading legacy systems into resilient, cloud-native microservices and high-availability APIs.'
      },
      {
        icon: ShoppingCart,
        title: 'Data-Driven eCommerce & Portals',
        desc: 'High-conversion digital storefronts, B2B/B2C web portals, and real-time business intelligence.'
      }
    ],
    []
  )

  const introTrustItems = useMemo(
    () => [
      { label: 'Established 2016', value: 'Mohali, Punjab' },
      { label: 'Core Tech Stack', value: 'MERN • Java • Python • Next.js' },
      { label: 'Clients Served', value: '350+ Global & Indian Brands' },
      { label: 'Delivered Solutions', value: '450+ Production Projects' }
    ],
    []
  )

  return (
    <div className='w-full overflow-clip'>
      <Helmet>
        <title>Pisoft Informatics | Custom Software, ERP, and IT Solutions</title>
        <meta
          name="description"
          content="Pisoft Informatics offers custom software, web & mobile app development, ERP solutions, and expert IT services. See how we are loading your business for growth."
        />
        <meta
          name="keywords"
          content="custom software development, ERP services, web development, mobile app development, IT services, business automation, tech solutions, Pisoft Informatics, services, loading, pisoft, software, solutions, erp, informatics, how"
        />
      </Helmet>

      <div
        ref={outerref}
        className='relative min-h-screen w-full flex justify-center overflow-hidden'
      >
        <div className='relative w-full h-screen overflow-hidden'>
          {/* Background Development Video with Luminous Translucent White Overlay */}
          <div className='absolute inset-0 w-full h-full overflow-hidden z-[-1] bg-white'>
            <img
              src='/website-Photo.webp'
              alt='Pisoft Informatics engineering team background'
              fetchPriority='high'
              decoding='async'
              className={`absolute inset-0 w-full h-full object-cover object-center scale-105 filter contrast-[1.12] brightness-[1.02] transition-opacity duration-500 ${
                isVideoReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            />
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload='auto'
              poster='/website-Photo.webp'
              onCanPlay={handleVideoReady}
              onPlaying={() => setIsVideoReady(true)}
              onError={() => setIsVideoReady(false)}
              className={`absolute inset-0 w-full h-full object-cover object-center scale-105 filter contrast-[1.12] brightness-[1.02] transition-opacity duration-500 ${
                isVideoReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Official engineering video */}
              <source
                src='https://firebasestorage.googleapis.com/v0/b/carrier-lief.firebasestorage.app/o/bannerVideo%2Fp2.mp4?alt=media&token=ef681c2f-bf7a-4f77-8ab3-ae9f1554e20e'
                type='video/mp4'
              />
            </video>

            {/* Translucent Frosted Glass Overlay (Video is clearly visible underneath) */}
            <div className='absolute inset-0 bg-gradient-to-b from-white/30 via-white/18 to-white/35 pointer-events-none' />
            <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-100/20 via-violet-100/10 to-transparent pointer-events-none' />

            {/* Subtle Tech Hex/Grid Pattern */}
            <div
              className='absolute inset-0 opacity-10 pointer-events-none'
              style={{
                backgroundImage: `radial-gradient(rgba(15, 23, 42, 0.2) 1px, transparent 0)`,
                backgroundSize: '24px 24px'
              }}
            />
          </div>

          {/* SVG Mask Text */}
          <svg className='relative w-screen max-w-screen h-full'>
            <defs>
              <linearGradient
                id='gradientFill'
                x1='0%'
                y1='0%'
                x2='100%'
                y2='0%'
              >
                <stop offset='0%' stopColor='#ffedd5' />
                <stop offset='50%' stopColor='#ffedd5' />
                <stop offset='100%' stopColor='#e0f2fe' />
              </linearGradient>
              <mask id='textmask'>
                <rect width='100vw' height='100%' fill='white' />
                <text
                  ref={textRef}
                  className='font-bebas select-none'
                  x='50%'
                  y='38%'
                  dominantBaseline='middle'
                  textAnchor='middle'
                  fill='black'
                  style={{ fontSize: '30vw' }}
                >
                  PISOFT
                </text>
              </mask>
            </defs>
            <rect
              ref={svgRef}
              width='100vw'
              height='100vh'
              fill='white'
              mask='url(#textmask)'
            />
          </svg>

          <div
            ref={staticTextRef}
            className='absolute bottom-15 left-4 sm:bottom-6 sm:left-6 md:bottom-9 md:left-8 p-2 sm:p-4 text-black z-10 max-w-[90%]'
          >
            <div className='font-in font-bold leading-snug text-[9vw] sm:text-[7vw] md:text-[5.5vw] lg:text-[4vw] flex flex-wrap'>
              <span className='bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] bg-clip-text text-transparent mr-2'>
                Engineering
              </span>
              Excellence in
            </div>
            <div className='font-in font-bold leading-snug text-[8vw] sm:text-[6vw] md:text-[5vw] lg:text-[3.5vw] flex flex-wrap'>
              Every Line of <span className='ml-1'>Code...</span>
            </div>
          </div>
        </div>
      </div>

      {/* Introduction Section */}
      <section className='relative w-full bg-gradient-to-b from-white via-slate-50/70 to-white py-4 sm:py-5 lg:py-6 overflow-hidden border-t border-slate-100'>
        {/* Subtle Ambient Background & Tech Grid */}
        <div
          className='absolute inset-0 opacity-[0.06] pointer-events-none'
          style={{
            backgroundImage: 'radial-gradient(#182b67 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />
        <div className='absolute -top-24 -right-24 w-96 h-96 rounded-full bg-violet-100/50 blur-3xl pointer-events-none' />
        <div className='absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-sky-100/50 blur-3xl pointer-events-none' />

        <div className='relative z-10 w-full max-w-[1850px] mx-auto px-5 sm:px-8 md:px-10 lg:px-14'>
          {/* Enterprise Section Header */}
          <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-slate-200/80'>
            <div className='max-w-4xl'>
              <div className='inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-700 text-xs font-bold uppercase tracking-widest mb-4 shadow-2xs'>
                <span className='relative flex h-2 w-2'>
                  <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0EA5E9] opacity-75' />
                  <span className='relative inline-flex rounded-full h-2 w-2 bg-[#0EA5E9]' />
                </span>
                <span>Pisoft Informatics • Enterprise IT &amp; Software Engineering</span>
              </div>

              <h1 className='font-INB text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-[#091642] leading-[1.06] tracking-tight'>
                Turning Code into{' '}
                <span className='bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] bg-clip-text text-transparent block sm:inline'>
                  Enterprise Impact.
                </span>
              </h1>
            </div>

            <div className='grid grid-cols-3 gap-3 sm:gap-5 bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-sm lg:min-w-[380px]'>
              <div className='text-center lg:text-left'>
                <div className='font-INB text-2xl sm:text-3xl text-[#091642]'>350+</div>
                <div className='text-[11px] sm:text-xs font-semibold text-slate-600 mt-0.5'>Clients Served</div>
              </div>
              <div className='text-center lg:text-left border-x border-slate-200 px-2 sm:px-4'>
                <div className='font-INB text-2xl sm:text-3xl bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] bg-clip-text text-transparent'>450+</div>
                <div className='text-[11px] sm:text-xs font-semibold text-slate-600 mt-0.5'>Projects Delivered</div>
              </div>
              <div className='text-center lg:text-left'>
                <div className='font-INB text-2xl sm:text-3xl text-[#091642]'>50+</div>
                <div className='text-[11px] sm:text-xs font-semibold text-slate-600 mt-0.5'>Ongoing Builds</div>
              </div>
            </div>
          </div>

          {/* Main 2-Column Content */}
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center pt-3 lg:pt-4'>
            {/* Left: Rich Editorial Narrative & Capability Matrix */}
            <div className='lg:col-span-7 space-y-4'>
              <div className='space-y-4 font-in text-base sm:text-lg text-slate-700 leading-relaxed text-justify'>
                <p>
                  <strong className='text-blue-950 font-semibold'>
                    Pisoft Informatics
                  </strong>{' '}
                  is a leading custom software development and enterprise IT solutions
                  company founded in <strong className='text-blue-950'>2016</strong> in{' '}
                  <strong className='text-blue-950'>Mohali, Punjab</strong>. We partner
                  with ambitious startups, educational institutions, and large-scale
                  enterprises to architect high-performance digital products, modernize
                  legacy infrastructure, and build data-driven eCommerce ecosystems.
                </p>
                <p>
                  From full-stack web platforms and native/cross-platform mobile
                  applications to mission-critical ERP implementations and cloud-based
                  software services, our engineering teams combine{' '}
                  <strong className='text-blue-950'>
                    MERN Stack, Java Spring Boot, Python, and Next.js
                  </strong>{' '}
                  to deliver secure, scalable technology built for measurable business
                  growth.
                </p>
              </div>

              {/* 2x2 Capabilities Grid */}
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1'>
                {introCapabilities.map((item) => (
                  <div
                    key={item.title}
                    className='group rounded-2xl bg-white border border-slate-200/90 p-4 shadow-2xs hover:shadow-md hover:border-sky-300 transition-all duration-300'
                  >
                    <div className='flex items-start gap-3.5'>
                      <div className='shrink-0 w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#0EA5E9] group-hover:bg-gradient-to-br group-hover:from-[#00B4FF] group-hover:to-[#8B2CF5] group-hover:text-white transition-colors'>
                        <item.icon className='w-5 h-5' />
                      </div>
                      <div>
                        <h3 className='font-INB text-base sm:text-lg text-[#091642] leading-snug'>
                          {item.title}
                        </h3>
                        <p className='font-in text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed'>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action & Verification Strip */}
              <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pt-3'>
                <Suspense fallback={fallbackLoader}>
                  <Button />
                </Suspense>
                <div className='flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-600'>
                  <span className='inline-flex items-center gap-1.5'>
                    <CheckCircle2 className='w-4 h-4 text-[#0EA5E9] shrink-0' />
                    Scalable Cloud Architecture
                  </span>
                  <span className='inline-flex items-center gap-1.5'>
                    <ShieldCheck className='w-4 h-4 text-[#8B2CF5] shrink-0' />
                    Dedicated Engineering Support
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Framed Leadership & Strategic Showcase */}
            <div className='lg:col-span-5'>
              <div className='relative rounded-3xl bg-gradient-to-br from-white via-sky-50/50 to-violet-50/50 border border-slate-200/90 p-5 sm:p-7 shadow-lg'>
                <div className='flex items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-200/80'>
                  <div className='flex items-center gap-2.5'>
                    <div className='w-9 h-9 rounded-xl bg-[#091642] text-white flex items-center justify-center'>
                      <Building2 className='w-4 h-4' />
                    </div>
                    <div>
                      <div className='font-INB text-sm sm:text-base text-[#091642] leading-tight'>
                        Leadership &amp; Partnerships
                      </div>
                      <div className='text-xs text-slate-500 font-in'>
                        Industry &amp; University Collaborations
                      </div>
                    </div>
                  </div>
                  <span className='px-3 py-1 rounded-full bg-white border border-sky-200 text-[11px] font-semibold text-[#0EA5E9] shadow-2xs shrink-0'>
                    Hover / Tap Card
                  </span>
                </div>

                <Suspense fallback={fallbackLoader}>
                  <Hover />
                </Suspense>

                <div className='mt-5 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
                  <p className='font-in text-xs sm:text-sm text-slate-600 leading-snug'>
                    Building long-term technology partnerships across India and global markets.
                  </p>
                  <div className='flex flex-wrap gap-1.5 shrink-0'>
                    <span className='px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-blue-950'>
                      ERP
                    </span>
                    <span className='px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-blue-950'>
                      Web & App
                    </span>
                    <span className='px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-blue-950'>
                      Cloud
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Enterprise Credentials Bar */}
          <div className='mt-4 lg:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-[#091642] text-white rounded-2xl p-4 shadow-md'>
            {introTrustItems.map(({ label, value }) => (
              <div
                key={label}
                className='flex flex-col justify-center sm:border-l sm:first:border-l-0 border-white/15 sm:pl-5 sm:first:pl-0'
              >
                <span className='text-[11px] uppercase tracking-widest text-sky-300 font-semibold'>
                  {label}
                </span>
                <span className='font-INB text-sm sm:text-base text-white mt-1'>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Navbars */}
      <div className='fixed left-1 -top-2 z-50 lg:hidden'>
        <Navbar />
      </div>
      <div className='fixed top-4 right-4 z-50 lg:hidden'>
        <Example />
      </div>
      {showAuthButtons && (
        <div className='block lg:hidden'>
          <Suspense fallback={fallbackLoader}>
            <AuthFloatingButtons />
          </Suspense>
        </div>
      )}

      <ScrollButtons />

      {/* Desktop Navbar */}
      <div className='fixed top-0 left-0 w-full pt-2 px-4 xl:px-8 z-50 hidden lg:block'>
        <AnimatePresence>
          {showAuthButtons && (
            <motion.div
              initial={{ opacity: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, y: -30, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <AuthFloatingButtons />
            </motion.div>
          )}
        </AnimatePresence>

        <div className='flex items-center justify-between gap-4 max-w-[1650px] mx-auto'>
          <Navbar />
          <NavbarDemo />
        </div>
      </div>

      {/* Capabilities & Featured Portfolio */}
      <section className='mt-0'>
        <Suspense fallback={fallbackLoader}>
          <Horizontal />
        </Suspense>

        <Suspense fallback={fallbackLoader}>
          <ScrollT />
        </Suspense>
      </section>

      {/* Marquee */}
      <div className='pt-1'>
        <div className='text-sky-600'>
          <span className='block text-center mt-1 ml-0 xl:ml-230 text-lg font-medium'>
            Many More...
          </span>
        </div>
        <div className='text-center font-INB pt-1 text-md md:text-2xl text-[#091642]'>
          A Few of our Projects
        </div>
        <Suspense fallback={fallbackLoader}>
          <Marquee />
        </Suspense>
      </div>

      {/* Testimonials */}
      <div className='mt-2'>
        <Suspense fallback={fallbackLoader}>
          <Testimonial />
        </Suspense>
      </div>

      {/* Latest Insights */}
      <section className='max-w-[2500px] mx-auto overflow-hidden px-4 sm:px-8 mt-4 sm:mt-5'>
        <Suspense fallback={fallbackLoader}>
          <SwipableCardCarousel />
        </Suspense>
      </section>

      {/* FAQs and Accordion */}
      <div className='mt-3'>
        <AccordionMenu />
      </div>

      {/* Footer */}
      <Suspense fallback={fallbackLoader}>
        <Footer />
      </Suspense>
    </div>
  )
}
