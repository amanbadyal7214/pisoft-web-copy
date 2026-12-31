import React, { useEffect, useState, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Smartphone,
  Apple,
  Play,
  Layers,
  Zap,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Mail,
  Sparkles,
  Lock,
  Building2,
  ChevronDown,
  Send,
  CheckCircle,
  Workflow,
  ShieldCheck,
  Cpu,
  Activity,
  Award
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { NavbarDemo } from '../components/navbar/Navbar2'
import AuthFloatingButtons from '../components/AuthFloatingButtons'
import { Example } from '../components/Corn'
import ScrollButtons from '../components/TopBottomButtons'
import SocialLinks from '../components/SocialLinks'
import { piplApiBase } from '../../baseURL'

gsap.registerPlugin(ScrollTrigger)

export default function MobileApplication() {
  const navigate = useNavigate()
  const [showAuthButtons, setShowAuthButtons] = useState(true)
  const [introComplete, setIntroComplete] = useState(false)
  const introRef = useRef(null)

  // Consultation Form State
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formError, setFormError] = useState('')
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    productionTechnologyId: '',
    timeline: 'Within 4-8 Weeks',
    message: ''
  })

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0)

  // Production Technologies API State
  const [apiTechnologies, setApiTechnologies] = useState([])
  const [technologiesLoading, setTechnologiesLoading] = useState(true)
  const [categoryOptions, setCategoryOptions] = useState([])

  const defaultCategoryOptions = useMemo(
    () => [
      { id: 'reactnative', title: 'React Native Universal App (iOS & Android)' },
      { id: 'flutter', title: 'Flutter Cross-Platform App' },
      { id: 'swift', title: 'Native Apple iOS App (Swift & SwiftUI)' },
      { id: 'kotlin', title: 'Native Google Android App (Kotlin & Jetpack)' },
      { id: 'dual', title: 'Dual Native Build (Swift iOS + Kotlin Android)' },
      { id: 'erp', title: 'Enterprise Mobile ERP & Field Workforce Solution' }
    ],
    []
  )

  useEffect(() => {
    let isMounted = true
    const fetchTechnologies = async () => {
      try {
        const response = await fetch(`${piplApiBase}/production-technologies/`)
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        if (isMounted && Array.isArray(data)) {
          const mobileTechs = data.filter(
            (item) => item.applicationTarget && item.applicationTarget.toLowerCase() === 'mobile'
          )
          if (mobileTechs.length > 0) {
            setApiTechnologies(mobileTechs)
          }
        }
      } catch (err) {
        console.error('Failed to fetch mobile production technologies:', err)
      } finally {
        if (isMounted) setTechnologiesLoading(false)
      }
    }

    const fetchCategoryDropdown = async () => {
      try {
        const response = await fetch(
          `${piplApiBase}/production-technologies/mobileDropDownList?type=Mobile`
        )
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setCategoryOptions(data)
          setFormData((prev) => ({
            ...prev,
            productionTechnologyId: String(data[0].id)
          }))
        }
      } catch (err) {
        console.error('Failed to fetch mobile category dropdown:', err)
      }
    }

    fetchTechnologies()
    fetchCategoryDropdown()
    return () => {
      isMounted = false
    }
  }, [])

  // GSAP Intro Splash
  useEffect(() => {
    if (introRef.current) {
      gsap.fromTo(
        introRef.current,
        { opacity: 1, scale: 1 },
        {
          opacity: 0,
          scale: 2.2,
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete: () => setIntroComplete(true)
        }
      )
    } else {
      setIntroComplete(true)
    }
  }, [])

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.phone) {
      setFormError('Please enter your full name, work email, and phone number.')
      return
    }
    if (!isConfirmed) {
      setFormError('Please confirm that your project details are accurate before submitting.')
      return
    }
    setFormSubmitting(true)
    setFormError('')
    try {
      const parsedTechId = Number(formData.productionTechnologyId)
      const payload = {
        fullName: formData.name,
        workEmail: formData.email,
        contactNumber: formData.phone,
        companyOrganization: formData.organization,
        productionTechnologyId:
          formData.productionTechnologyId !== '' && Number.isFinite(parsedTechId)
            ? parsedTechId
            : null,
        targetHorizon: formData.timeline,
        technicalOverview: formData.message
      }

      const response = await fetch(`${piplApiBase}/projectSpecification/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (response.ok) {
        setFormSubmitted(true)
        setIsConfirmed(false)
        setFormData({
          name: '',
          email: '',
          phone: '',
          organization: '',
          productionTechnologyId:
            categoryOptions.length > 0 ? String(categoryOptions[0].id) : '',
          timeline: 'Within 4-8 Weeks',
          message: ''
        })
      } else {
        setFormError('Could not send message automatically. Please reach our engineering leads directly at +91 82880 29916.')
      }
    } catch (err) {
      console.error(err)
      setFormError('Submission failed. Please connect with us directly via phone or email.')
    } finally {
      setFormSubmitting(false)
    }
  }

  // Default fallback 4 Core Mobile Technology Pillars Data
  const defaultMobilePillars = useMemo(() => [
    {
      id: 'reactnative',
      title: 'React Native Universal Apps',
      badge: 'React Native',
      icon: Smartphone,
      tagline: 'React Native 0.76+ • TypeScript • Expo • Reanimated',
      desc: 'We engineer universal mobile apps with fluid 60 FPS native performance, sharing 90%+ core business logic across iOS and Android while slashing ongoing maintenance overhead.',
      capabilities: [
        'React Native New Architecture (Fabric & TurboModules)',
        'TypeScript type-safe state management with Zustand & Redux',
        'Offline-first data sync with SQLite & WatermelonDB',
        'Direct hardware access: Biometrics, GPS, BLE & Camera'
      ],
      metrics: [
        { val: '60 FPS', label: 'Fluidity' },
        { val: '90%+', label: 'Code Sharing' },
        { val: '-50%', label: 'Dev Overhead' }
      ]
    },
    {
      id: 'flutter',
      title: 'Flutter Cross-Platform Apps',
      badge: 'Flutter & Dart',
      icon: Layers,
      tagline: 'Flutter 3.x • Dart • Riverpod • Impeller Engine',
      desc: 'Pixel-perfect, high-fidelity mobile applications rendered directly with Flutter’s Impeller engine, guaranteeing identical layouts and smooth 120Hz animations on iOS and Android.',
      capabilities: [
        'Custom Material 3 & Cupertino adaptive widget design',
        'Riverpod and Bloc robust reactive state architectures',
        'High-performance background tasks & push notifications',
        'Seamless native channel integration for low-level SDKs'
      ],
      metrics: [
        { val: '120 Hz', label: 'Impeller Engine' },
        { val: '1 Codebase', label: 'iOS & Android' },
        { val: '99.9%', label: 'Crash-Free' }
      ]
    },
    {
      id: 'swift',
      title: 'Native Apple iOS Development',
      badge: 'Native Swift',
      icon: Apple,
      tagline: 'Swift 6 • SwiftUI • UIKit • CoreData • StoreKit',
      desc: 'Handcrafted native Apple iOS applications engineered strictly to Apple Human Interface Guidelines with Apple Pay, FaceID, WidgetKit, and App Store optimization.',
      capabilities: [
        'SwiftUI declarative UI architecture with UIKit interoperability',
        'CoreData & SwiftData persistent offline storage',
        'Apple Pay, Face ID / Touch ID biometric authentication',
        'Apple Watch & iPad universal layout extensions'
      ],
      metrics: [
        { val: '100%', label: 'HIG Compliant' },
        { val: 'Swift 6', label: 'Memory Safe' },
        { val: 'Zero', label: 'Rejection SLA' }
      ]
    },
    {
      id: 'kotlin',
      title: 'Native Android Development',
      badge: 'Native Kotlin',
      icon: Play,
      tagline: 'Kotlin 2.x • Jetpack Compose • Coroutines • Room DB',
      desc: 'Mission-critical Android applications engineered with modern Jetpack libraries, MVVM architecture, material dynamic theming, and multi-device tablet / TV support.',
      capabilities: [
        'Jetpack Compose reactive UI with Kotlin Coroutines & Flow',
        'Room database with SQLCipher encryption at rest',
        'Google Play In-App Billing, FCM Push & Location Services',
        'Android 15 edge-to-edge support & battery optimization'
      ],
      metrics: [
        { val: '99.9%', label: 'Crash-Free Users' },
        { val: 'MVVM', label: 'Clean Code' },
        { val: 'AES-256', label: 'Encrypted DB' }
      ]
    }
  ], [])

  const resolveMobileIcon = (iconValue, title = '') => {
    const iconStr = (iconValue || '').toLowerCase()
    const titleStr = (title || '').toLowerCase()

    if (iconStr.includes('apple') || iconStr.includes('ios')) return Apple
    if (iconStr.includes('android') || iconStr.includes('play')) return Play
    if (iconStr.includes('layers') || iconStr.includes('stack')) return Layers
    if (iconStr.includes('lightning') || iconStr.includes('zap')) return Zap
    if (iconStr.includes('cpu') || iconStr.includes('chip')) return Cpu
    if (iconStr.includes('shield') || iconStr.includes('lock')) return ShieldCheck
    if (iconStr.includes('phone') || iconStr.includes('mobile') || iconStr.includes('code')) return Smartphone

    if (titleStr.includes('flutter') || titleStr.includes('dart')) return Layers
    if (titleStr.includes('ios') || titleStr.includes('swift') || titleStr.includes('apple')) return Apple
    if (titleStr.includes('android') || titleStr.includes('kotlin')) return Play
    return Smartphone
  }

  const mobilePillars = useMemo(() => {
    if (apiTechnologies.length === 0) return defaultMobilePillars

    return apiTechnologies.map((item) => {
      const titleLower = (item.title || '').toLowerCase()
      const matchedDefault = defaultMobilePillars.find((d) => {
        if (titleLower.includes('react native') && d.id === 'reactnative') return true
        if (titleLower.includes('flutter') && d.id === 'flutter') return true
        if ((titleLower.includes('ios') || titleLower.includes('swift')) && d.id === 'swift') return true
        if ((titleLower.includes('android') || titleLower.includes('kotlin')) && d.id === 'kotlin') return true
        return false
      })

      return {
        id: item.id,
        title: item.title || matchedDefault?.title || 'Mobile Technology Stack',
        badge:
          item.badge ||
          matchedDefault?.badge ||
          (item.applicationTarget ? `${item.applicationTarget} Stack` : 'Mobile Stack'),
        icon: resolveMobileIcon(item.icon, item.title),
        tagline:
          Array.isArray(item.subModules) && item.subModules.length > 0
            ? item.subModules.join(' • ')
            : matchedDefault?.tagline || '',
        desc: item.description || matchedDefault?.desc || '',
        capabilities:
          Array.isArray(item.features) && item.features.length > 0
            ? item.features
                .map((f) => (typeof f === 'string' ? f : f.description))
                .filter(Boolean)
            : matchedDefault?.capabilities || [],
        metrics:
          Array.isArray(item.metrics) && item.metrics.length > 0
            ? item.metrics.map((m) => ({
                val: m.value ?? m.val ?? '',
                label: m.label ?? ''
              }))
            : matchedDefault?.metrics || []
      }
    })
  }, [apiTechnologies, defaultMobilePillars])

  // Concise Executive Mobile FAQs
  const executiveFaqs = [
    {
      q: 'Should we choose React Native or Native iOS/Android (Swift/Kotlin) for our app?',
      a: 'If your priority is faster time-to-market and cost efficiency without sacrificing native feel, React Native is the ideal choice with 90%+ shared code between iOS and Android. If your application demands deep OS-specific widgets, low-level hardware control, or specialized Apple/Google platform APIs, dedicated native Swift (iOS) and Kotlin (Android) development provides maximum control and raw hardware performance.'
    },
    {
      q: 'Do you handle App Store and Google Play Store deployment and approval?',
      a: 'Yes, end-to-end. We manage the entire store submission lifecycle—including metadata preparation, privacy manifests, screenshot assets, app signing, TestFlight external beta review, and Google Play Console review. We guarantee 100% compliance with Apple HIG and Google Developer policies with zero rejections.'
    },
    {
      q: 'Do we receive 100% ownership of the mobile source code and developer accounts?',
      a: 'Yes, unconditionally. All source code, Git repositories, deployment configurations, certificates, keystores, and provisioning profiles are delivered directly to you. Your application is signed directly under your Apple Developer and Google Play Console accounts with zero vendor lock-in.'
    },
    {
      q: 'How do you handle OS upgrades (iOS 18+ / Android 15+) and ongoing app maintenance?',
      a: 'We provide structured post-launch SLAs covering new OS version compatibility, third-party API deprecations, crash monitoring via Firebase Crashlytics, and performance optimization so your app remains stable across every new flagship device release.'
    }
  ]

  return (
    <main className='overflow-x-hidden w-full max-w-full bg-white font-in text-slate-800 selection:bg-sky-500 selection:text-white'>
      <Helmet>
        <title>Mobile App Development Company | iOS, Android, React Native | Pisoft Mohali</title>
        <meta
          name='description'
          content='Pisoft Informatics is a premier mobile app development company building high-speed native and cross-platform mobile applications using React Native, Swift (iOS), and Kotlin (Android) in Mohali, Punjab.'
        />
        <meta
          name='keywords'
          content='mobile app development Mohali, iOS app development Punjab, Android app developers India, React Native mobile apps, Swift SwiftUI developers, Kotlin Android apps, custom mobile software engineering Pisoft Informatics'
        />
        <meta property='og:title' content='Mobile App Development Company | iOS, Android, React Native | Pisoft Informatics' />
        <meta
          property='og:description'
          content='Engineered with React Native, Swift (iOS) & Kotlin (Android). Explore Pisoft Informatics custom iOS, Android, and cross-platform mobile engineering.'
        />
        <meta property='og:url' content='https://Pisoftinformatics.com/MobileApplications' />
        <link rel='canonical' href='https://Pisoftinformatics.com/MobileApplications' />
      </Helmet>

      {/* GSAP Intro Splash */}
      {!introComplete && (
        <div
          ref={introRef}
          className='fixed inset-0 flex items-center justify-center z-[9999] bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 text-white'
        >
          <div className='text-center px-4'>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-3 border border-sky-500/30'>
              <Smartphone size={14} />
              <span>Pisoft Mobile Engineering</span>
            </div>
            <h1 className='text-4xl sm:text-5xl md:text-6xl font-INB tracking-tight text-white'>
              MOBILE APPLICATIONS
            </h1>
            <p className='text-slate-300 text-xs sm:text-sm mt-2 font-mono'>
              React Native • Swift (iOS) • Kotlin (Android)
            </p>
          </div>
        </div>
      )}

      {introComplete && (
        <>
          {/* Desktop Navbars */}
          <div className='fixed top-0 left-0 w-full pt-2 px-4 xl:px-8 z-40 hidden lg:block'>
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
            <div className='flex items-center justify-center'>
              <Navbar className='hidden lg:block' />
              <NavbarDemo />
            </div>
          </div>

          {/* Mobile Navbars */}
          <div className='fixed left-1 -top-2 z-50 lg:hidden'>
            <Navbar />
          </div>
          <div className='fixed top-4 right-4 z-50 max-w-[90%] sm:max-w-none lg:hidden'>
            <Example />
          </div>
          {showAuthButtons && (
            <div className='block lg:hidden'>
              <AuthFloatingButtons />
            </div>
          )}

          {/* Floating Utilities */}
          <div>
            <ScrollButtons />
          </div>
          <SocialLinks className='hidden lg:block' />

          {/* =========================================================================
              1. HERO: MODERN SPLIT-SCREEN MOBILE ENGINEERING SHOWCASE
                 - Crisp light canvas with subtle grid & ambient lighting
                 - Left: High-contrast typography, clear CTAs, platform pills & KPI strip
                 - Right: Sleek smartphone device frame with live app UI & floating badges
             ========================================================================= */}
          <header className='relative w-full overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/60 pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 border-b border-slate-200/80'>
            {/* Tech & AI Background Image with Soft Luminous Overlay */}
            <div className='pointer-events-none absolute inset-0 overflow-hidden z-0'>
              <img
                src='/mobile-hero-bg.jpg'
                alt='AI and mobile app development background'
                className='w-full h-full object-cover object-center opacity-100 contrast-[1.08] saturate-[1.15] scale-105'
              />
              <div className='absolute inset-0 bg-gradient-to-r from-white/65 via-white/25 to-transparent' />
              <div
                className='absolute inset-0 opacity-[0.12]'
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(24, 43, 103, 0.14) 1px, transparent 1px)',
                  backgroundSize: '28px 28px'
                }}
              />
            </div>

            <div className='relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12'>
              <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
                {/* Text Column (Desktop Right) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className='lg:col-span-6 lg:order-2 text-left'
                >
                  <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-200 shadow-2xs text-sky-700 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-5'>
                    <span className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />
                    <span>Pisoft Mobile Engineering Studio</span>
                  </div>

                  <h1 className='text-3xl sm:text-5xl xl:text-[3.5rem] font-INB text-[#182b67] leading-[1.1] tracking-tight mb-5'>
                    High-Performance{' '}
                    <span className='text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-600'>
                      iOS &amp; Android Apps
                    </span>{' '}
                    Built for Scale
                  </h1>

                  <p className='text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-7 max-w-xl'>
                    Native and cross-platform mobile apps engineered for smooth 60 FPS experiences with{' '}
                    <strong className='text-[#182b67]'>React Native</strong>,{' '}
                    <strong className='text-[#182b67]'>Flutter</strong>,{' '}
                    <strong className='text-[#182b67]'>Swift</strong> &amp;{' '}
                    <strong className='text-[#182b67]'>Kotlin</strong>.
                  </p>

                  {/* Action Buttons */}
                  <div className='flex flex-wrap items-center gap-3 mb-6'>
                    <a
                      href='#project-consultation'
                      className='px-7 py-3.5 rounded-xl bg-[#182b67] hover:bg-sky-600 text-white font-INB text-xs sm:text-sm transition-all inline-flex items-center gap-2 shadow-lg shadow-[#182b67]/20 hover:shadow-sky-500/25'
                    >
                      <span>Start Your App Project</span>
                      <ArrowRight size={16} />
                    </a>
                    <a
                      href='#tech-stacks'
                      className='px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#182b67] border border-slate-300 font-bold text-xs sm:text-sm transition-all shadow-2xs'
                    >
                      Explore Tech Stack
                    </a>
                  </div>

                  {/* Platform Badges */}
                  <div className='flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 mb-8'>
                    <span className='inline-flex items-center gap-1.5'>
                      <Apple size={14} className='text-[#182b67]' />
                      Apple App Store Ready
                    </span>
                    <span className='inline-flex items-center gap-1.5'>
                      <Play size={13} className='text-emerald-600' />
                      Google Play Ready
                    </span>
                    <span className='inline-flex items-center gap-1.5'>
                      <CheckCircle2 size={14} className='text-emerald-500' />
                      Offline-First &amp; Secure
                    </span>
                  </div>

                  {/* Compact KPI Strip */}
                  <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-slate-200'>
                    <div>
                      <div className='text-xl sm:text-2xl font-INB text-[#182b67]'>150+</div>
                      <div className='text-[11px] sm:text-xs text-slate-500'>Apps Launched</div>
                    </div>
                    <div>
                      <div className='text-xl sm:text-2xl font-INB text-[#182b67]'>100%</div>
                      <div className='text-[11px] sm:text-xs text-slate-500'>Store Approved</div>
                    </div>
                    <div>
                      <div className='text-xl sm:text-2xl font-INB text-[#182b67]'>99.9%</div>
                      <div className='text-[11px] sm:text-xs text-slate-500'>Crash-Free</div>
                    </div>
                    <div>
                      <div className='text-xl sm:text-2xl font-INB text-[#182b67]'>24/7</div>
                      <div className='text-[11px] sm:text-xs text-slate-500'>App Support</div>
                    </div>
                  </div>
                </motion.div>

                {/* Phone Showcase Column (Desktop Left) */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
                  className='lg:col-span-6 lg:order-1 relative flex items-center justify-center py-6 sm:py-10'
                >
                  {/* Layered Ambient Glow Halo & Orbit Rings */}
                  <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
                    <div className='w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-tr from-sky-400/25 via-indigo-400/20 to-cyan-300/25 blur-3xl' />
                    <div className='absolute w-[310px] h-[310px] sm:w-[400px] sm:h-[400px] rounded-full border border-sky-300/40' />
                    <div className='absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full border border-dashed border-[#182b67]/15 animate-[spin_40s_linear_infinite]' />
                  </div>

                  {/* Floating Glass Badge: Top Left */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    className='hidden sm:flex items-center gap-3 absolute top-6 left-2 xl:left-8 z-20 px-4 py-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-xl shadow-slate-900/10'
                  >
                    <div className='w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md shadow-sky-500/30'>
                      <Zap size={17} />
                    </div>
                    <div>
                      <div className='text-xs font-INB text-[#182b67] leading-none'>60 FPS Native</div>
                      <div className='text-[10px] text-slate-500 mt-1'>Ultra-Smooth UI</div>
                    </div>
                  </motion.div>

                  {/* Floating Glass Badge: Mid Right */}
                  <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                    className='hidden sm:flex items-center gap-3 absolute top-1/2 -translate-y-1/2 right-0 xl:right-4 z-20 px-4 py-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-xl shadow-slate-900/10'
                  >
                    <div className='w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-md shadow-amber-500/30'>
                      <Award size={17} />
                    </div>
                    <div>
                      <div className='text-xs font-INB text-[#182b67] leading-none'>4.9★ Rated</div>
                      <div className='text-[10px] text-slate-500 mt-1'>App Store Ready</div>
                    </div>
                  </motion.div>

                  {/* Floating Glass Badge: Bottom Left */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                    className='hidden sm:flex items-center gap-3 absolute bottom-6 left-4 xl:left-10 z-20 px-4 py-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-xl shadow-slate-900/10'
                  >
                    <div className='w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md shadow-emerald-500/30'>
                      <ShieldCheck size={17} />
                    </div>
                    <div>
                      <div className='text-xs font-INB text-[#182b67] leading-none'>Biometric Auth</div>
                      <div className='text-[10px] text-slate-500 mt-1'>FaceID &amp; Encrypted</div>
                    </div>
                  </motion.div>

                  {/* Floating Glass Badge: Bottom Right */}
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                    className='hidden md:flex items-center gap-2.5 absolute bottom-10 right-4 xl:right-10 z-20 px-3.5 py-2 rounded-full bg-[#182b67] text-white shadow-xl shadow-[#182b67]/30'
                  >
                    <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse' />
                    <span className='text-[11px] font-bold'>iOS &amp; Android Live</span>
                  </motion.div>

                  {/* 3D Smartphone Model Render */}
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                    className='relative z-10 w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] mx-auto rounded-3xl'
                  >
                    <img
                      src='/mobile-phone-model.jpg'
                      alt='3D Smartphone App Showcase'
                      className='w-full h-auto object-contain rounded-3xl mix-blend-multiply drop-shadow-[0_28px_45px_rgba(24,43,103,0.22)] select-none'
                    />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </header>

          {/* =====================================================================
              WHAT YOU GET & WHY CHOOSE PISOFT
          ===================================================================== */}
          <section className='py-8 sm:py-10 bg-white border-t border-slate-200/80'>
            <div className='w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='text-center max-w-2xl mx-auto mb-6 sm:mb-8'>
                <span className='inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-wider mb-3'>
                  What We Provide
                </span>
                <h2 className='text-2xl sm:text-3xl md:text-4xl font-INB text-[#182b67]'>
                  What You Get With Our Mobile App Development Services
                </h2>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8'>
                {[
                  {
                    num: '01',
                    title: 'Attractive App Design',
                    desc: 'Get a clean, modern, and easy-to-use mobile app interface that reflects your brand and keeps customers engaged.',
                  },
                  {
                    num: '02',
                    title: 'Works on Android & iOS',
                    desc: 'Whether your customers use an Android phone or an iPhone, your app will run smoothly with consistent performance.',
                  },
                  {
                    num: '03',
                    title: 'Fast Performance & Offline Support',
                    desc: 'We build responsive apps that load quickly and handle poor network conditions with smart caching and offline sync.',
                  },
                  {
                    num: '04',
                    title: 'Easy Admin Dashboard',
                    desc: 'Manage users, orders, offers, and app content effortlessly from a simple web dashboard without needing a developer every time.',
                  },
                  {
                    num: '05',
                    title: 'Push Notifications & Alerts',
                    desc: 'Keep customers informed and connected with instant push notifications for orders, updates, reminders, and special offers.',
                  },
                  {
                    num: '06',
                    title: 'App Security & Data Protection',
                    desc: 'Keep user data protected with secure login, OTP or biometric authentication, encrypted APIs, and regular backups.',
                  },
                  {
                    num: '07',
                    title: 'Play Store & App Store Launch',
                    desc: 'We handle store listings, signed builds, compliance checks, and publishing so your app goes live smoothly on both stores.',
                  },
                  {
                    num: '08',
                    title: 'Online Payments & Support',
                    desc: 'Accept UPI, cards, and wallet payments inside your app with dedicated post-launch updates and technical maintenance.',
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className='rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:bg-white hover:border-sky-300 hover:shadow-md transition-all'
                  >
                    <div className='text-xs font-INB text-sky-600 mb-1.5'>{item.num}.</div>
                    <h3 className='font-INB text-base text-[#182b67] mb-2'>{item.title}</h3>
                    <p className='text-xs sm:text-sm text-slate-600 leading-relaxed'>{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Why Choose Pisoft? */}
              <div className='rounded-3xl bg-[#182b67] text-white p-6 sm:p-8'>
                <h3 className='font-INB text-xl sm:text-2xl text-white mb-4'>
                  Why Choose Pisoft?
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs sm:text-sm'>
                  {[
                    {
                      title: 'Everything Under One Roof',
                      desc: 'Design, app development, store launch, and support in one place.',
                    },
                    {
                      title: 'Made for Your Business',
                      desc: 'Every mobile app is designed around your unique business goals.',
                    },
                    {
                      title: 'Smooth & Reliable',
                      desc: 'Tested across Android and iOS devices for crash-free performance.',
                    },
                    {
                      title: 'Transparent Process',
                      desc: 'Regular demos, clear milestones, and full source code ownership.',
                    },
                    {
                      title: 'Dedicated Support',
                      desc: 'Ongoing updates, OS compatibility fixes, and maintenance.',
                    },
                  ].map((item) => (
                    <div key={item.title} className='rounded-2xl bg-white/10 p-4 border border-white/15'>
                      <div className='font-INB text-white mb-1'>{item.title}</div>
                      <p className='text-sky-100/90 leading-relaxed'>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              MOBILE APP DELIVERABLES TIMELINE SECTION (COMPACT HORIZONTAL)
          ===================================================================== */}
          <section className='py-8 sm:py-10 bg-slate-50 border-t border-slate-200/80'>
            <div className='w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='text-center max-w-2xl mx-auto mb-6'>
                <span className='inline-block px-3 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[11px] font-bold uppercase tracking-wider mb-2'>
                  What We Provide
                </span>
                <h2 className='text-2xl sm:text-3xl font-INB text-[#182b67]'>
                  Everything Included in Your Mobile App
                </h2>
                <p className='text-slate-600 text-xs sm:text-sm mt-1.5'>
                  From intuitive mobile UI/UX to App Store &amp; Play Store deployment, here is our complete end-to-end app delivery timeline.
                </p>
              </div>

              <div className='relative'>
                {/* Horizontal Connector Line (Desktop) */}
                <div className='hidden lg:block absolute top-4 left-8 right-8 h-0.5 bg-sky-200' />

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4'>
                  {[
                    {
                      step: '01',
                      title: 'Native & Cross-Platform UI/UX Design',
                      desc: 'Thumb-friendly, platform-consistent Android & iOS interfaces crafted for smooth gestures and fast navigation.',
                    },
                    {
                      step: '02',
                      title: 'Offline-Ready Architecture & Fast APIs',
                      desc: 'Optimized state management, local caching, and high-speed REST/GraphQL APIs for seamless performance.',
                    },
                    {
                      step: '03',
                      title: 'Push Notifications & Real-Time Alerts',
                      desc: 'Firebase Cloud Messaging (FCM) & APNs integration for instant order updates, offers, and user engagement.',
                    },
                    {
                      step: '04',
                      title: 'Secure Auth, Payments & Role Access',
                      desc: 'Biometric/OTP login, Razorpay/UPI payment gateways, and role-based permissions for customers, staff, and admins.',
                    },
                    {
                      step: '05',
                      title: 'Play Store & App Store Deployment',
                      desc: 'Complete store listing, compliance checks, signed builds, and production release to Google Play and Apple App Store.',
                    },
                    {
                      step: '06',
                      title: 'Post-Launch Support & OS Updates',
                      desc: 'Dedicated crash monitoring, OS compatibility updates, and ongoing feature enhancements after launch.',
                    },
                  ].map((item) => (
                    <div key={item.step} className='relative flex flex-col items-start lg:items-center lg:text-center'>
                      {/* Step Badge */}
                      <div className='relative z-10 w-8 h-8 rounded-full bg-[#182b67] text-white border-4 border-sky-100 flex items-center justify-center text-[11px] font-INB shadow-xs mb-3'>
                        {item.step}
                      </div>

                      {/* Compact Card */}
                      <div className='w-full flex-1 bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-md hover:border-sky-300 transition-all'>
                        <h3 className='font-INB text-sm text-[#182b67] mb-1 leading-snug'>
                          {item.title}
                        </h3>
                        <p className='text-xs text-slate-600 leading-relaxed'>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              2. THE 4 CORE MOBILE TECHNOLOGY PILLARS (DEEP DIVE MATRIX)
             ========================================================================= */}
          <section id='mobile-stacks' className='py-5 sm:py-8 bg-gradient-to-b from-[#182b67]/5 via-slate-50/60 to-white border-b border-slate-200'>
            <div className='w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 sm:mb-6'>
                <div className='max-w-3xl'>
                  <span className='text-blue-600 font-bold uppercase tracking-wider text-xs'>
                    Core Mobile Stacks
                  </span>
                  <h2 className='text-2xl sm:text-3xl md:text-4xl font-INB text-[#182b67] mt-1'>
                    Modern, Production-Hardened Mobile Technologies We Excel In
                  </h2>
                  <p className='text-slate-600 mt-2 text-sm sm:text-base'>
                    We specialize in 4 industry-leading mobile development ecosystems: React Native, Flutter, Native Apple iOS (Swift), and Native Google Android (Kotlin). Every line of code is handwritten for fluid 60 FPS performance, offline reliability, and 100% intellectual property ownership.
                  </p>
                </div>

                <a
                  href='#project-consultation'
                  className='hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-sky-700 transition'
                >
                  <span>Request Architecture Recommendation</span>
                  <ArrowRight size={14} />
                </a>
              </div>

              {/* 4 Tech Pillars Cards Grid */}
              <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6'>
                {technologiesLoading
                  ? Array.from({ length: 4 }).map((_, idx) => (
                      <div
                        key={idx}
                        className='p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm animate-pulse flex flex-col justify-between min-h-[420px]'
                      >
                        <div>
                          <div className='flex items-center justify-between gap-2 mb-4'>
                            <div className='flex items-center gap-3'>
                              <div className='w-11 h-11 rounded-xl bg-slate-200' />
                              <div className='h-5 w-32 rounded bg-slate-200' />
                            </div>
                            <div className='h-5 w-20 rounded-full bg-slate-200' />
                          </div>
                          <div className='h-3 w-3/4 rounded bg-slate-200 mb-4' />
                          <div className='space-y-2 mb-5'>
                            <div className='h-3 w-full rounded bg-slate-200' />
                            <div className='h-3 w-5/6 rounded bg-slate-200' />
                          </div>
                          <div className='space-y-2.5 mb-5'>
                            <div className='h-3 w-full rounded bg-slate-100' />
                            <div className='h-3 w-11/12 rounded bg-slate-100' />
                            <div className='h-3 w-10/12 rounded bg-slate-100' />
                            <div className='h-3 w-9/12 rounded bg-slate-100' />
                          </div>
                        </div>
                        <div className='h-10 w-full rounded-xl bg-slate-200' />
                      </div>
                    ))
                  : mobilePillars.map((pillar) => {
                      const Icon = pillar.icon
                      return (
                        <div
                          key={pillar.id}
                          className='p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 hover:border-sky-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden'
                        >
                          {/* Top Brand Orange Accent Bar */}
                          <div className='absolute top-0 left-0 right-0 h-1.5 bg-sky-500'></div>

                          <div>
                            {/* Top Badge & Icon with Title Side-by-Side */}
                            <div className='flex items-center justify-between gap-2 mb-3 pt-1'>
                              <div className='flex items-center gap-3'>
                                <div className='w-11 h-11 rounded-xl bg-sky-100 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform'>
                                  <Icon size={22} />
                                </div>
                                <h3 className='font-INB text-base sm:text-lg text-[#182b67] leading-snug'>
                                  {pillar.title}
                                </h3>
                              </div>
                              <span className='px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-50 border border-sky-200 text-sky-700 font-mono flex-shrink-0'>
                                {pillar.badge}
                              </span>
                            </div>

                            <p className='text-blue-600/90 text-xs font-semibold mb-3'>
                              {pillar.tagline}
                            </p>

                            <p className='text-slate-600 text-xs sm:text-sm leading-relaxed mb-4'>
                              {pillar.desc}
                            </p>

                            {/* Concrete Deliverables */}
                            <div className='space-y-2 mb-4'>
                              {pillar.capabilities.map((cap, i) => (
                                <div key={i} className='flex items-start gap-2 text-xs text-slate-700'>
                                  <CheckCircle size={14} className='text-emerald-600 flex-shrink-0 mt-0.5' />
                                  <span className='leading-tight'>{cap}</span>
                                </div>
                              ))}
                            </div>

                            {/* 3 Metric Pills */}
                            <div className='grid grid-cols-3 gap-1.5 py-3 border-y border-slate-200 text-center mb-5'>
                              {pillar.metrics.map((m, idx) => (
                                <div key={idx} className='p-2 rounded-xl bg-slate-50 border border-slate-200'>
                                  <div className='font-INB text-xs text-[#182b67]'>{m.val}</div>
                                  <div className='text-[9px] text-slate-500 leading-tight mt-0.5'>{m.label}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <a
                            href='#project-consultation'
                            className='w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-blue-600 text-white font-INB text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-sky-500/20'
                          >
                            <span>Build with {pillar.badge}</span>
                            <ArrowRight size={13} className='text-white/80' />
                          </a>
                        </div>
                      )
                    })}
              </div>
            </div>
          </section>

          {/* =========================================================================
              3. ENGINEERING RIGOR & GUARANTEES (THE 4 TRUST PILLARS) - SIGNATURE BLUE BAND
             ========================================================================= */}
          <section className='py-6 sm:py-8 bg-gradient-to-br from-[#182b67] via-[#101e4a] to-[#0c1636] text-white border-y border-[#182b67]/60 relative overflow-hidden'>
            {/* Ambient corporate blue glow */}
            <div className='absolute -top-32 -left-32 w-96 h-96 bg-[#182b67]/60 rounded-full blur-3xl pointer-events-none' />
            <div className='absolute -bottom-32 -right-32 w-96 h-96 bg-[#182b67]/40 rounded-full blur-3xl pointer-events-none' />

            <div className='relative z-10 w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='max-w-4xl mb-5 sm:mb-6 text-center sm:text-left'>
                <span className='px-3.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 text-xs font-bold uppercase tracking-wider inline-block mb-3'>
                  Mobile Engineering Guarantees
                </span>
                <h2 className='text-2xl sm:text-3xl md:text-4xl font-INB text-white mt-1'>
                  Why Growing Brands Partner with Pisoft for Mobile
                </h2>
                <p className='text-blue-100/80 mt-2 text-sm sm:text-base'>
                  We eliminate vendor lock-in, store rejection anxiety, and device performance bottlenecks. You work directly with experienced mobile engineers who deliver on time.
                </p>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                <div className='p-5 sm:p-6 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/[0.12] transition-all duration-300 shadow-xl'>
                  <div className='flex items-center gap-3.5 mb-3'>
                    <div className='w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold shadow-sm flex-shrink-0'>
                      <Lock size={20} />
                    </div>
                    <h3 className='font-INB text-base sm:text-lg text-white leading-snug'>100% IP & Store Handover</h3>
                  </div>
                  <p className='text-xs sm:text-sm text-blue-100/75 leading-relaxed'>
                    Complete ownership of all Git repositories, signing certificates, keystores, and Apple & Google Play developer account transfers. Zero proprietary royalties.
                  </p>
                </div>

                <div className='p-5 sm:p-6 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/[0.12] transition-all duration-300 shadow-xl'>
                  <div className='flex items-center gap-3.5 mb-3'>
                    <div className='w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold shadow-sm flex-shrink-0'>
                      <Building2 size={20} />
                    </div>
                    <h3 className='font-INB text-base sm:text-lg text-white leading-snug'>Direct Mohali Mobile Engineers</h3>
                  </div>
                  <p className='text-xs sm:text-sm text-blue-100/75 leading-relaxed'>
                    Collaborate directly with our senior iOS, Android, and cross-platform architects in Mohali, Punjab. No account managers or outsourced intermediaries.
                  </p>
                </div>

                <div className='p-5 sm:p-6 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/[0.12] transition-all duration-300 shadow-xl'>
                  <div className='flex items-center gap-3.5 mb-3'>
                    <div className='w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold shadow-sm flex-shrink-0'>
                      <Award size={20} />
                    </div>
                    <h3 className='font-INB text-base sm:text-lg text-white leading-snug'>App Store & Play Store Guarantee</h3>
                  </div>
                  <p className='text-xs sm:text-sm text-blue-100/75 leading-relaxed'>
                    Strict adherence to Apple Human Interface Guidelines and Google Play Developer policies. We guarantee zero rejection and handle the review process until publication.
                  </p>
                </div>

                <div className='p-5 sm:p-6 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/[0.12] transition-all duration-300 shadow-xl'>
                  <div className='flex items-center gap-3.5 mb-3'>
                    <div className='w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold shadow-sm flex-shrink-0'>
                      <Workflow size={20} />
                    </div>
                    <h3 className='font-INB text-base sm:text-lg text-white leading-snug'>2-Week Sprints & TestFlight</h3>
                  </div>
                  <p className='text-xs sm:text-sm text-blue-100/75 leading-relaxed'>
                    Structured 14-day development cycles. Every sprint concludes with testable builds deployed to Apple TestFlight and Firebase App Distribution for immediate live testing.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              4. OFFICIAL CONSULTATION & RFP SUBMISSION HUB (BRAND BLUE ACCENTS)
             ========================================================================= */}
          <section id='project-consultation' className='py-6 sm:py-8 bg-gradient-to-b from-white via-[#182b67]/5 to-slate-50 border-b border-slate-200'>
            <div className='w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='text-center max-w-4xl mx-auto mb-5 sm:mb-6'>
                <span className='inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-sky-700 border border-sky-200 mb-2'>
                  Technical Discovery Call
                </span>
                <h2 className='text-2xl sm:text-3xl md:text-4xl font-INB text-[#182b67] leading-tight'>
                  Initiate Your Mobile App Project Discovery <br />
                  <span className='text-sky-500'>Direct with Software Architects in Mohali</span>
                </h2>
                <p className='text-slate-600 mt-2 text-sm sm:text-base'>
                  Submit your mobile application requirements below. We provide thorough architecture reviews, device compatibility maps, sprint horizon estimates, and an NDA-backed consultation within 24 hours.
                </p>
              </div>

              {/* Consultation Dual Cards */}
              <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full max-w-full'>
                {/* Form Card (7 Cols) */}
                <div className='lg:col-span-7 rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-md flex flex-col justify-between'>
                  <div>
                    <h3 className='text-xl sm:text-2xl font-INB text-[#182b67] mb-1'>
                      Mobile App Project Specification Form
                    </h3>
                    <p className='text-slate-600 text-xs sm:text-sm leading-relaxed mb-5'>
                      Share your target mobile app parameters to connect with our senior mobile engineering team.
                    </p>

                    {formSubmitted ? (
                      <div className='p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-center space-y-3'>
                        <div className='w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-2'>
                          <CheckCircle2 size={28} />
                        </div>
                        <h4 className='font-INB text-xl text-emerald-950'>Specifications Received</h4>
                        <p className='text-sm text-emerald-700 max-w-md mx-auto'>
                          Thank you for connecting with Pisoft Informatics. Our mobile engineering team in Mohali will review your technical specifications and contact you shortly.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleFormSubmit} className='space-y-4'>
                        {formError && (
                          <div className='p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium'>
                            {formError}
                          </div>
                        )}

                        <div className='grid sm:grid-cols-2 gap-4'>
                          <div>
                            <label className='block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5'>
                              Full Name *
                            </label>
                            <input
                              type='text'
                              name='name'
                              value={formData.name}
                              onChange={handleFormChange}
                              required
                              placeholder='e.g. Alok Verma'
                              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm outline-none transition'
                            />
                          </div>
                          <div>
                            <label className='block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5'>
                              Work Email *
                            </label>
                            <input
                              type='email'
                              name='email'
                              value={formData.email}
                              onChange={handleFormChange}
                              required
                              placeholder='alok@company.com'
                              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm outline-none transition'
                            />
                          </div>
                        </div>

                        <div className='grid sm:grid-cols-2 gap-4'>
                          <div>
                            <label className='block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5'>
                              Contact Number *
                            </label>
                            <input
                              type='tel'
                              name='phone'
                              value={formData.phone}
                              onChange={handleFormChange}
                              required
                              placeholder='+91 98765 43210'
                              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm outline-none transition'
                            />
                          </div>
                          <div>
                            <label className='block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5'>
                              Company / Organization
                            </label>
                            <input
                              type='text'
                              name='organization'
                              value={formData.organization}
                              onChange={handleFormChange}
                              placeholder='Global Ventures Inc.'
                              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm outline-none transition'
                            />
                          </div>
                        </div>

                        <div className='grid sm:grid-cols-2 gap-4'>
                          <div>
                            <label className='block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5'>
                              Mobile Architecture Category
                            </label>
                            <select
                              name='productionTechnologyId'
                              value={formData.productionTechnologyId}
                              onChange={handleFormChange}
                              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm outline-none transition bg-white'
                            >
                              {(categoryOptions.length > 0
                                ? categoryOptions
                                : defaultCategoryOptions
                              ).map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  {opt.title}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className='block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5'>
                              Target Horizon
                            </label>
                            <select
                              name='timeline'
                              value={formData.timeline}
                              onChange={handleFormChange}
                              className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm outline-none transition bg-white'
                            >
                              <option>Within 4-8 Weeks</option>
                              <option>Within 2-3 Months</option>
                              <option>Quarterly (3+ Months)</option>
                              <option>Consultation & Scoping Phase</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className='block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5'>
                            Technical Overview & Device Features
                          </label>
                          <textarea
                            name='message'
                            rows='3'
                            value={formData.message}
                            onChange={handleFormChange}
                            placeholder='Tell us about your target OS versions, required device features (GPS, camera, BLE, push notifications, offline mode), and backend API readiness...'
                            className='w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm outline-none transition resize-none'
                          ></textarea>
                        </div>

                        <label className='flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition cursor-pointer select-none'>
                          <input
                            type='checkbox'
                            checked={isConfirmed}
                            onChange={(e) => {
                              setIsConfirmed(e.target.checked)
                              if (e.target.checked && formError) setFormError('')
                            }}
                            required
                            className='mt-0.5 w-4 h-4 rounded border-slate-300 text-sky-500 accent-sky-500 focus:ring-sky-500 cursor-pointer flex-shrink-0'
                          />
                          <span className='text-xs text-slate-600 leading-relaxed'>
                            I confirm that the project details provided above are accurate and consent to Pisoft Informatics contacting me regarding this technical consultation.
                          </span>
                        </label>

                        <button
                          type='submit'
                          disabled={formSubmitting || !isConfirmed}
                          className='w-full py-3.5 px-6 rounded-xl bg-sky-500 hover:bg-blue-600 disabled:bg-sky-300 disabled:cursor-not-allowed text-white font-INB text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-sky-500/25 transition cursor-pointer flex items-center justify-center gap-2'
                        >
                          {formSubmitting ? (
                            <span>Submitting Mobile Scope...</span>
                          ) : (
                            <>
                              <Send size={15} />
                              <span>Submit Mobile Scope for Review</span>
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Direct Engineering Channel Card (5 Cols) */}
                <div className='lg:col-span-5 rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#182b67] via-[#122254] to-[#0c1636] border border-[#182b67]/60 shadow-xl shadow-[#182b67]/20 text-white flex flex-col justify-between'>
                  <div>
                    <span className='px-3 py-1 rounded-full bg-sky-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-xs'>
                      Mohali Mobile Center
                    </span>
                    <h3 className='text-xl sm:text-2xl font-INB mt-3 mb-2 text-white'>
                      Direct Mobile Engineering Hub
                    </h3>
                    <p className='text-blue-100/80 text-xs sm:text-sm leading-relaxed mb-6'>
                      Have detailed mobile architecture specifications or need an urgent technical discovery discussion? Connect directly with our mobile engineering leadership in Mohali.
                    </p>

                    <div className='space-y-4 mb-6'>
                      <div className='flex items-start gap-3.5'>
                        <div className='w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-400 flex-shrink-0'>
                          <PhoneCall size={18} />
                        </div>
                        <div>
                          <div className='text-[11px] text-blue-200/70 uppercase tracking-wider'>Direct Engineering Line</div>
                          <a href='tel:+918288029916' className='text-sm sm:text-base font-bold text-white hover:text-sky-400 transition'>
                            +91 82880 29916
                          </a>
                        </div>
                      </div>

                      <div className='flex items-start gap-3.5'>
                        <div className='w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-400 flex-shrink-0'>
                          <Mail size={18} />
                        </div>
                        <div>
                          <div className='text-[11px] text-blue-200/70 uppercase tracking-wider'>Technical Inquiries</div>
                          <a href='mailto:info@pisoftinformatics.com' className='text-sm sm:text-base font-bold text-white hover:text-sky-400 transition'>
                            info@pisoftinformatics.com
                          </a>
                        </div>
                      </div>

                      <div className='flex items-start gap-3.5'>
                        <div className='w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-400 flex-shrink-0'>
                          <Building2 size={18} />
                        </div>
                        <div>
                          <div className='text-[11px] text-blue-200/70 uppercase tracking-wider'>Development Center</div>
                          <div className='text-xs sm:text-sm text-blue-100/80 leading-snug'>
                            Pisoft Informatics Pvt. Ltd.<br />
                            F-468, Industrial Focal Point, Phase 8-B,<br />
                            S.A.S. Nagar, Mohali, Punjab, 140307, India
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='pt-4 border-t border-white/15 text-xs text-blue-200/70 flex items-center justify-between'>
                    <span>Mon - Sat: 9:30 AM to 6:30 PM IST</span>
                    <span className='text-emerald-400 font-bold'>● Mobile Engineers Available</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              5. EXECUTIVE FAQS (CONCISE & ESSENTIAL)
             ========================================================================= */}
          <section className='py-5 sm:py-8 bg-white'>
            <div className='w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start w-full'>
                {/* Left Column: Context & Support Card */}
                <div className='lg:col-span-4'>
                  <span className='text-blue-600 font-bold uppercase tracking-wider text-xs'>
                    Executive Answers
                  </span>
                  <h2 className='text-2xl sm:text-3xl md:text-4xl font-INB text-[#182b67] mt-1 mb-2'>
                    Frequently Asked Questions
                  </h2>
                  <p className='text-slate-600 text-xs sm:text-sm leading-relaxed mb-5'>
                    Straightforward answers about mobile code ownership, App Store & Google Play submission, device performance, and post-launch OS maintenance.
                  </p>

                  <div className='p-5 sm:p-6 rounded-2xl bg-sky-50/50 border border-sky-200/60'>
                    <h4 className='font-INB text-sm text-[#182b67] mb-1'>Need direct mobile clarification?</h4>
                    <p className='text-xs text-slate-500 mb-4'>Speak directly with our senior mobile software engineering team in Mohali.</p>
                    <a
                      href='tel:+918288029916'
                      className='w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-blue-600 text-white font-INB text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 mb-2.5 shadow-md shadow-sky-500/20'
                    >
                      <PhoneCall size={14} />
                      <span>+91 82880 29916</span>
                    </a>
                    <a
                      href='#project-consultation'
                      className='w-full py-2.5 px-4 rounded-xl bg-white hover:bg-sky-50 text-[#182b67] hover:text-blue-600 font-bold text-xs uppercase tracking-wider border border-sky-200 transition flex items-center justify-center gap-2'
                    >
                      <span>Submit Mobile RFP</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Accordion FAQ List */}
                <div className='lg:col-span-8 space-y-2.5'>
                  {executiveFaqs.map((faq, index) => {
                    const isOpen = openFaq === index
                    return (
                      <div
                        key={index}
                        className='rounded-xl sm:rounded-2xl border border-slate-200 overflow-hidden transition-colors hover:border-sky-400'
                      >
                        <button
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          className='w-full py-2.5 sm:py-3 px-4 sm:px-5 text-left flex items-center justify-between gap-4 bg-white hover:bg-slate-50 transition cursor-pointer'
                        >
                          <span className={`font-INB text-xs sm:text-sm md:text-[15px] ${isOpen ? 'text-blue-600' : 'text-slate-800'}`}>
                            {faq.q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`text-slate-500 flex-shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-sky-500' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className='px-4 sm:px-5 pb-4 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50'>
                            {faq.a}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <Footer />
        </>
      )}
    </main>
  )
}
