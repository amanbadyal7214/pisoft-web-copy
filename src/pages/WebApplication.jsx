import React, { useEffect, useState, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Code2,
  Server,
  Zap,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Mail,
  Sparkles,
  Lock,
  Building2,
  ChevronDown,
  Globe,
  Send,
  CheckCircle,
  Workflow,
  ShieldCheck,
  Play,
  Layers,
  Cpu,
  Monitor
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

export default function WebApplication() {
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
      { id: 'mern', title: 'Full MERN Stack Web Platform (MongoDB, Express, React, Node)' },
      { id: 'java', title: 'Java & Spring Boot Enterprise Microservices' },
      { id: 'python', title: 'Python Web System (Django / FastAPI / Flask)' },
      { id: 'nextjs', title: 'Enterprise Web Portal & Next.js Headless CMS' },
      { id: 'saas', title: 'Custom SaaS & Multi-Tenant Cloud Platform' },
      { id: 'ecommerce', title: 'Headless E-Commerce & Marketplace Architecture' }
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
          const webTechs = data.filter(
            (item) => !item.applicationTarget || item.applicationTarget.toLowerCase() === 'web'
          )
          if (webTechs.length > 0) {
            setApiTechnologies(webTechs)
          }
        }
      } catch (err) {
        console.error('Failed to fetch production technologies:', err)
      } finally {
        if (isMounted) setTechnologiesLoading(false)
      }
    }

    const fetchCategoryDropdown = async () => {
      try {
        const response = await fetch(
          `${piplApiBase}/production-technologies/mobileDropDownList?type=Web`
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
        console.error('Failed to fetch web category dropdown:', err)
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

  // Default fallback 4 Core Technology Pillars Data (Strictly Web & Website Engineering)
  const defaultTechPillars = useMemo(() => [
    {
      id: 'mern',
      title: 'MERN Full-Stack Development',
      badge: 'Primary Web Stack',
      icon: Code2,
      tagline: 'MongoDB • Express.js • React 19 • Node.js',
      desc: 'We engineer high-performance Single Page Applications (SPAs), dynamic enterprise websites, and interactive portals using React 19 and Node.js async event loops.',
      capabilities: [
        'React 19 with Vite & modern component architecture',
        'Node.js & Express async microservices with WebSockets',
        'MongoDB Atlas clustering with replica set sharding',
        'Clean REST & GraphQL APIs with JWT session security'
      ],
      metrics: [
        { val: '< 0.6s', label: 'Load Speed' },
        { val: '100%', label: 'Type Safety' },
        { val: '10k+', label: 'Concurrent Users' }
      ]
    },
    {
      id: 'webportals',
      title: 'Next.js & Cloud Web Portals',
      badge: 'Modern Web & SaaS',
      icon: Globe,
      tagline: 'Next.js 15 • React 19 • Headless CMS • Cloud SaaS',
      desc: 'We architect lightning-fast enterprise websites, server-rendered portals, and SaaS dashboards with instant page loads, dynamic caching, and 100/100 Core Web Vitals.',
      capabilities: [
        'Server-Side Rendering (SSR) & Static Site Generation (SSG)',
        'Headless CMS, E-Commerce & custom customer self-service portals',
        'Edge caching, SEO-first architecture & automated asset minification',
        'Enterprise RBAC access control & real-time analytics dashboards'
      ],
      metrics: [
        { val: '100/100', label: 'Lighthouse SEO' },
        { val: '< 0.5s', label: 'First Load' },
        { val: '0% Lag', label: 'Edge CDN' }
      ]
    },
    {
      id: 'springboot',
      title: 'Java & Spring Boot Enterprise Web',
      badge: 'Enterprise Backend',
      icon: Server,
      tagline: 'Java 21 LTS • Spring Boot 3 • JPA / Hibernate',
      desc: 'For mission-critical banking portals, credit society web software, and complex ERP systems, our senior Java architects engineer zero-downtime web services.',
      capabilities: [
        'Spring Boot 3 cloud-native web microservices with Docker',
        'Spring Security with OAuth2, JWT & multi-tenant isolation',
        'Hibernate & Spring Data JPA for complex relational data',
        'Asynchronous Kafka / RabbitMQ event-driven messaging'
      ],
      metrics: [
        { val: '99.99%', label: 'Cloud Uptime' },
        { val: '100%', label: 'ACID Ready' },
        { val: 'SOC-2', label: 'Hardened' }
      ]
    },
    {
      id: 'python',
      title: 'Python Web Ecosystem (Django & FastAPI)',
      badge: 'Async & AI Ready',
      icon: Zap,
      tagline: 'FastAPI Async • Django MVC • Flask Microservices',
      desc: 'Harness the Python web ecosystem for blazing-fast async REST endpoints with FastAPI, enterprise admin backbones with Django, and AI-ready web platforms.',
      capabilities: [
        'FastAPI for high-throughput async web services (<5ms latency)',
        'Django for robust enterprise admin dashboards and ORM models',
        'Flask for lightweight decoupled serverless webhooks',
        'Seamless integration with AI models, analytics & automation'
      ],
      metrics: [
        { val: '< 5ms', label: 'API Latency' },
        { val: 'Async', label: 'Non-Blocking' },
        { val: 'AI Ready', label: 'ML Hooks' }
      ]
    }
  ], [])

  const resolveTechnologyIcon = (iconValue, title = '') => {
    const iconStr = (iconValue || '').toLowerCase()
    const titleStr = (title || '').toLowerCase()

    if (iconStr.includes('globe') || iconStr.includes('world')) return Globe
    if (iconStr.includes('server') || iconStr.includes('hdd') || iconStr.includes('database')) return Server
    if (iconStr.includes('lightning') || iconStr.includes('zap')) return Zap
    if (iconStr.includes('layers') || iconStr.includes('stack')) return Layers
    if (iconStr.includes('cpu') || iconStr.includes('chip')) return Cpu
    if (iconStr.includes('display') || iconStr.includes('monitor') || iconStr.includes('laptop')) return Monitor
    if (iconStr.includes('shield') || iconStr.includes('lock')) return ShieldCheck
    if (iconStr.includes('code') || iconStr.includes('braces')) return Code2

    if (titleStr.includes('next') || titleStr.includes('portal') || titleStr.includes('saas')) return Globe
    if (titleStr.includes('java') || titleStr.includes('spring')) return Server
    if (titleStr.includes('python') || titleStr.includes('django') || titleStr.includes('fastapi')) return Zap
    return Code2
  }

  const techPillars = useMemo(() => {
    if (apiTechnologies.length === 0) return defaultTechPillars

    return apiTechnologies.map((item) => {
      const titleLower = (item.title || '').toLowerCase()
      const matchedDefault = defaultTechPillars.find((d) => {
        if (titleLower.includes('mern') && d.id === 'mern') return true
        if ((titleLower.includes('next') || titleLower.includes('portal')) && d.id === 'webportals') return true
        if ((titleLower.includes('java') || titleLower.includes('spring')) && d.id === 'springboot') return true
        if ((titleLower.includes('python') || titleLower.includes('django') || titleLower.includes('fastapi')) && d.id === 'python') return true
        return false
      })

      return {
        id: item.id,
        title: item.title || matchedDefault?.title || 'Web Technology Stack',
        badge:
          item.badge ||
          matchedDefault?.badge ||
          (item.applicationTarget ? `${item.applicationTarget} Stack` : 'Core Stack'),
        icon: resolveTechnologyIcon(item.icon, item.title),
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
  }, [apiTechnologies, defaultTechPillars])

  // Concise Executive FAQs
  const executiveFaqs = [
    {
      q: 'Do we receive 100% ownership of the source code and IP?',
      a: 'Yes, unconditionally. Upon milestone completion, you receive complete ownership of all Git repositories, Docker containers, deployment configurations, database schemas, and documentation with zero recurring proprietary lock-in.'
    },
    {
      q: 'Which backend stack should we choose: MERN, Java Spring Boot, or Python?',
      a: 'If you need rapid startup prototyping, real-time collaboration, or a unified JavaScript codebase, MERN Stack is ideal. For mission-critical banking, financial accounting, and high-throughput corporate microservices, Java Spring Boot is the gold standard. For high-speed async APIs or AI-integrated platforms, Python (FastAPI/Django) offers unmatched speed and flexibility.'
    },
    {
      q: 'How do you ensure our website or web application achieves top SEO rankings and speed?',
      a: 'Every web application and website we develop is architected for 90+ Google Core Web Vitals scores. We optimize server-side rendering, asset compression, semantic schema markup, clean responsive CSS, and high-performance cloud CDN distribution so your website loads in under a second and ranks high on Google search.'
    },
    {
      q: 'What is your agile sprint cadence and how will we track development progress?',
      a: 'We operate on structured 2-week Agile sprints. Every sprint concludes with a live video demonstration of working features on a private cloud staging server. You receive direct access to our project boards and direct communication with senior software engineers in Mohali.'
    }
  ]

  return (
    <main className='overflow-x-hidden w-full max-w-full bg-white font-in text-slate-800 selection:bg-sky-500 selection:text-white'>
      <Helmet>
        <title>Custom Web Application Development | MERN, Java Spring Boot, Python, Next.js | Pisoft Mohali</title>
        <meta
          name='description'
          content='Pisoft Informatics is a premier software engineering company building high-speed websites, custom web applications, and enterprise cloud portals using MERN Stack, Java Spring Boot, Python, and Next.js in Mohali, Punjab.'
        />
        <meta
          name='keywords'
          content='custom web application development Mohali, website development company Punjab, MERN stack web development, Java Spring Boot web portals, Python Django FastAPI web solutions, enterprise web portals India, Pisoft Informatics'
        />
        <meta property='og:title' content='Custom Web Application & Website Development | MERN, Java, Python | Pisoft Informatics' />
        <meta
          property='og:description'
          content='Engineered with MERN, Java Spring Boot, Python & modern web architectures. Explore Pisoft Informatics custom web application and portal engineering.'
        />
        <meta property='og:url' content='https://Pisoftinformatics.com/WebApplications' />
        <link rel='canonical' href='https://Pisoftinformatics.com/WebApplications' />
      </Helmet>

      {/* GSAP Intro Splash */}
      {!introComplete && (
        <div
          ref={introRef}
          className='fixed inset-0 flex items-center justify-center z-[9999] bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 text-white'
        >
          <div className='text-center px-4'>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-3 border border-sky-500/30'>
              <Code2 size={14} />
              <span>Pisoft Digital Engineering</span>
            </div>
            <h1 className='text-4xl sm:text-5xl md:text-6xl font-INB tracking-tight text-white'>
              WEBSITES & WEB APPLICATIONS
            </h1>
            <p className='text-slate-300 text-xs sm:text-sm mt-2 font-mono'>
              MERN Stack • Python (Django, FastAPI) • Java Spring Boot • Next.js Web Portals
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

          {/* Floating Controls */}
          <ScrollButtons />
          <div className='hidden lg:block'>
            <SocialLinks />
          </div>

          {/* =========================================================================
              1. HERO: BRIGHT LIGHT-THEME (WHITE) WITH DEVELOPMENT BACKGROUND VIDEO
                 - Video playing in background with luminous light/white frosted overlay
                 - Deep navy / Pisoft orange typography for razor-sharp readability
                 - Clean, official, enterprise IT agency feel in light theme
                 - Navbar clearance: pt-32 sm:pt-36 lg:pt-40 xl:pt-44
             ========================================================================= */}
          <header className='relative min-h-[75vh] lg:min-h-[82vh] w-full flex items-center justify-center overflow-hidden bg-white pt-20 sm:pt-24 lg:pt-28 xl:pt-30 pb-8 sm:pb-10 border-b border-slate-200/80'>
            
            {/* Background Development Video with Luminous Translucent White Overlay */}
            <div className='absolute inset-0 w-full h-full overflow-hidden z-0'>
              <video
                autoPlay
                muted
                loop
                playsInline
                preload='auto'
                poster='/website-Photo.webp'
                className='w-full h-full object-cover object-center scale-105 opacity-100 filter contrast-[1.12] brightness-[1.02]'
              >
                {/* Official engineering video */}
                <source
                  src='https://firebasestorage.googleapis.com/v0/b/carrier-lief.firebasestorage.app/o/bannerVideo%2Fp2.mp4?alt=media&token=ef681c2f-bf7a-4f77-8ab3-ae9f1554e20e'
                  type='video/mp4'
                />
              </video>

              {/* Translucent Frosted Glass Overlay (Video is clearly visible underneath) */}
              <div className='absolute inset-0 bg-gradient-to-b from-white/30 via-white/18 to-white/35' />
              <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-100/15 via-transparent to-transparent pointer-events-none' />

              {/* Subtle Tech Hex/Grid Pattern */}
              <div
                className='absolute inset-0 opacity-10 pointer-events-none'
                style={{
                  backgroundImage: `radial-gradient(rgba(15, 23, 42, 0.2) 1px, transparent 0)`,
                  backgroundSize: '24px 24px'
                }}
              />
            </div>

            {/* Foreground Content (Translucent IT Professional Presentation) */}
            <div className='relative z-10 w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 text-center'>
              
              {/* Luminous Enterprise Badge with Live Indicator */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-sky-700 text-xs font-bold uppercase tracking-wider mb-5 border border-sky-200/90 shadow-sm'
              >
                <span className='relative flex h-2 w-2'>
                  <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75'></span>
                  <span className='relative inline-flex rounded-full h-2 w-2 bg-emerald-600'></span>
                </span>
                <span>Pisoft Digital Labs • Enterprise Software Engineering Hub</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-INB text-[#182b67] leading-[1.14] sm:leading-[1.10] tracking-tight mb-5 max-w-5xl mx-auto drop-shadow-xs'
              >
                Engineering High-Performance <br />
                <span className='text-sky-500'>
                  Custom Web Applications
                </span> <br />
                & Enterprise Websites
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className='text-white font-medium text-sm sm:text-base md:text-lg lg:text-xl font-in leading-relaxed mb-7 max-w-3xl mx-auto bg-slate-900/55 backdrop-blur-xs px-5 py-3 rounded-2xl border border-white/10 shadow-md'
              >
                Pisoft Informatics is a premier web engineering firm delivering high-speed websites, custom cloud portals, and enterprise web platforms. Handcrafted with <strong>MERN Stack</strong>, <strong>Java Spring Boot</strong>, <strong>Python (Django, FastAPI, Flask)</strong>, and <strong>Next.js</strong> in Mohali, Punjab.
              </motion.p>

              {/* Dual Action CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className='flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-9'
              >
                <a
                  href='#project-consultation'
                  className='w-full sm:w-auto px-8 py-3.5 rounded-xl bg-sky-500 hover:bg-blue-600 text-white font-INB text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-sky-500/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5'
                >
                  <span>Start Your Web Project / Quote</span>
                  <ArrowRight size={16} />
                </a>

                <a
                  href='tel:+918288029916'
                  className='w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/95 hover:bg-white text-[#182b67] border border-slate-200/90 font-bold text-xs sm:text-sm uppercase tracking-wider transition flex items-center justify-center gap-2.5 shadow-sm'
                >
                  <PhoneCall size={15} className='text-sky-500' />
                  <span>Call Architects: +91 82880 29916</span>
                </a>
              </motion.div>

              {/* Direct Trust Credentials Strip */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className='flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2.5 text-xs sm:text-sm font-semibold text-white bg-slate-900/55 backdrop-blur-xs px-5 py-2.5 rounded-2xl border border-white/10 max-w-4xl mx-auto'
              >
                <div className='flex items-center gap-2'>
                  <span className='w-2 h-2 rounded-full bg-emerald-500'></span>
                  <span>Full Source Code Ownership</span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='w-2 h-2 rounded-full bg-sky-500'></span>
                  <span>In-House Developers</span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='w-2 h-2 rounded-full bg-blue-400'></span>
                  <span>Enterprise-Grade Security</span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='w-2 h-2 rounded-full bg-indigo-400'></span>
                  <span>99.9% Uptime &amp; Fast Delivery</span>
                </div>
              </motion.div>

            </div>
          </header>

          {/* =====================================================================
              WEBSITE DELIVERABLES TIMELINE SECTION
          ===================================================================== */}
          <section className='py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80'>
            <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
              <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-16'>
                <span className='inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-wider mb-3'>
                  What We Provide
                </span>
                <h2 className='text-2xl sm:text-3xl md:text-4xl font-INB text-[#182b67]'>
                  Everything Included in Your Website
                </h2>
                <p className='text-slate-600 text-sm sm:text-base mt-2'>
                  From pixel-perfect design to post-launch support, here is our complete end-to-end website delivery timeline.
                </p>
              </div>

              <div className='relative'>
                {/* Vertical Timeline Line */}
                <div className='absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-sky-200 sm:-translate-x-1/2' />

                <div className='space-y-8 sm:space-y-10'>
                  {[
                    {
                      step: '01',
                      title: 'Custom UI/UX & Responsive Design',
                      desc: 'Mobile-first, brand-tailored layouts crafted for desktop, tablet, and smartphone screens with smooth micro-interactions.',
                    },
                    {
                      step: '02',
                      title: 'SEO-Ready Architecture & Fast Loading',
                      desc: 'Clean semantic structure, meta tags, sitemap, and Core Web Vitals optimization so your site ranks and loads fast.',
                    },
                    {
                      step: '03',
                      title: 'Admin Dashboard & Content Control',
                      desc: 'Easy-to-use admin panel to update pages, blogs, services, gallery, and banners anytime without writing code.',
                    },
                    {
                      step: '04',
                      title: 'Lead Forms, WhatsApp & CRM Integration',
                      desc: 'Smart inquiry forms, instant email/WhatsApp notifications, and direct CRM lead capture to grow your conversions.',
                    },
                    {
                      step: '05',
                      title: 'SSL Security, Cloud Hosting & Backups',
                      desc: 'HTTPS encryption, firewall protection, and automated backups to keep your business website safe and online 24/7.',
                    },
                    {
                      step: '06',
                      title: 'Post-Launch Support & Maintenance',
                      desc: 'Dedicated technical support, regular updates, and ongoing performance monitoring after your website goes live.',
                    },
                  ].map((item, idx) => {
                    const isEven = idx % 2 === 0
                    return (
                      <div
                        key={item.step}
                        className={`relative flex items-start sm:items-center ${
                          isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
                        }`}
                      >
                        {/* Timeline Node */}
                        <div className='absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#182b67] text-white border-4 border-sky-100 flex items-center justify-center text-[11px] font-INB shadow-sm z-10'>
                          {item.step}
                        </div>

                        {/* Content Card */}
                        <div
                          className={`ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                            isEven ? 'sm:pr-4' : 'sm:pl-4'
                          }`}
                        >
                          <div className='bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-sky-300 transition-all'>
                            <div className='text-[11px] font-bold uppercase tracking-wider text-sky-600 mb-1'>
                              Deliverable {item.step}
                            </div>
                            <h3 className='font-INB text-base sm:text-lg text-[#182b67] mb-1.5'>
                              {item.title}
                            </h3>
                            <p className='text-xs sm:text-sm text-slate-600 leading-relaxed'>
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              2. THE 4 CORE TECHNOLOGY PILLARS (DEEP DIVE MATRIX)
             ========================================================================= */}
          <section id='tech-stacks' className='py-5 sm:py-8 bg-gradient-to-b from-[#182b67]/5 via-slate-50/60 to-white border-b border-slate-200'>
            <div className='w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 sm:mb-6'>
                <div className='max-w-3xl'>
                  <span className='text-blue-600 font-bold uppercase tracking-wider text-xs'>
                    Core Engineering Stacks
                  </span>
                  <h2 className='text-2xl sm:text-3xl md:text-4xl font-INB text-[#182b67] mt-1'>
                    Modern, Production-Hardened Technologies We Excel In
                  </h2>
                  <p className='text-slate-600 mt-2 text-sm sm:text-base'>
                    We specialize in 4 industry-standard development ecosystems. Every line of code is handwritten for speed, clean architecture, and 100% intellectual property ownership.
                  </p>
                </div>

                <a
                  href='#project-consultation'
                  className='hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-sky-700 transition'
                >
                  <span>Request Stack Recommendation</span>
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
                  : techPillars.map((pillar) => {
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
            {/* Ambient corporate blue glow: rgb(24, 43, 103) */}
            <div className='absolute -top-32 -left-32 w-96 h-96 bg-[#182b67]/60 rounded-full blur-3xl pointer-events-none' />
            <div className='absolute -bottom-32 -right-32 w-96 h-96 bg-[#182b67]/40 rounded-full blur-3xl pointer-events-none' />

            <div className='relative z-10 w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='max-w-4xl mb-5 sm:mb-6 text-center sm:text-left'>
                <span className='px-3.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 text-xs font-bold uppercase tracking-wider inline-block mb-3'>
                  Engineering Guarantees
                </span>
                <h2 className='text-2xl sm:text-3xl md:text-4xl font-INB text-white mt-1'>
                  Why Growing Businesses Partner with Pisoft
                </h2>
                <p className='text-blue-100/80 mt-2 text-sm sm:text-base'>
                  We eliminate vendor lock-in, communication friction, and security compromises. You work directly with experienced software engineers who deliver on time.
                </p>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                <div className='p-5 sm:p-6 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/[0.12] transition-all duration-300 shadow-xl'>
                  <div className='flex items-center gap-3.5 mb-3'>
                    <div className='w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold shadow-sm flex-shrink-0'>
                      <Lock size={20} />
                    </div>
                    <h3 className='font-INB text-base sm:text-lg text-white leading-snug'>100% IP Handover</h3>
                  </div>
                  <p className='text-xs sm:text-sm text-blue-100/75 leading-relaxed'>
                    Complete ownership of all Git repositories, Docker containers, database schemas, and documentation. Zero proprietary royalties.
                  </p>
                </div>

                <div className='p-5 sm:p-6 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/[0.12] transition-all duration-300 shadow-xl'>
                  <div className='flex items-center gap-3.5 mb-3'>
                    <div className='w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold shadow-sm flex-shrink-0'>
                      <Building2 size={20} />
                    </div>
                    <h3 className='font-INB text-base sm:text-lg text-white leading-snug'>Direct Mohali Engineers</h3>
                  </div>
                  <p className='text-xs sm:text-sm text-blue-100/75 leading-relaxed'>
                    Collaborate directly with our senior full-stack developers in Mohali, Punjab. No account managers or outsourced intermediaries.
                  </p>
                </div>

                <div className='p-5 sm:p-6 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/[0.12] transition-all duration-300 shadow-xl'>
                  <div className='flex items-center gap-3.5 mb-3'>
                    <div className='w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold shadow-sm flex-shrink-0'>
                      <ShieldCheck size={20} />
                    </div>
                    <h3 className='font-INB text-base sm:text-lg text-white leading-snug'>OWASP Bank-Grade Security</h3>
                  </div>
                  <p className='text-xs sm:text-sm text-blue-100/75 leading-relaxed'>
                    Parameterized queries, CSRF defenses, JWT session tokens, and automated penetration testing before every production deployment.
                  </p>
                </div>

                <div className='p-5 sm:p-6 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/[0.12] transition-all duration-300 shadow-xl'>
                  <div className='flex items-center gap-3.5 mb-3'>
                    <div className='w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold shadow-sm flex-shrink-0'>
                      <Workflow size={20} />
                    </div>
                    <h3 className='font-INB text-base sm:text-lg text-white leading-snug'>2-Week Sprints & Staging</h3>
                  </div>
                  <p className='text-xs sm:text-sm text-blue-100/75 leading-relaxed'>
                    Structured 14-day development cycles. Every sprint concludes with working software demonstrated on private cloud staging servers.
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
                  Initiate Your Web Project Discovery <br />
                  <span className='text-sky-500'>Direct with Software Architects in Mohali</span>
                </h2>
                <p className='text-slate-600 mt-2 text-sm sm:text-base'>
                  Submit your technical requirements below. We provide thorough architecture reviews, sprint horizon estimates, and an NDA-backed consultation within 24 hours.
                </p>
              </div>

              {/* Consultation Dual Cards */}
              <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full max-w-full'>
                {/* Form Card (7 Cols) */}
                <div className='lg:col-span-7 rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-md flex flex-col justify-between'>
                  <div>
                    <h3 className='text-xl sm:text-2xl font-INB text-[#182b67] mb-1'>
                      Web Project Specification Form
                    </h3>
                    <p className='text-slate-600 text-xs sm:text-sm leading-relaxed mb-5'>
                      Share your target website or web application parameters to connect with our senior engineering team.
                    </p>

                    {formSubmitted ? (
                      <div className='p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-center space-y-3'>
                        <div className='w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-2'>
                          <CheckCircle2 size={28} />
                        </div>
                        <h4 className='font-INB text-xl text-emerald-950'>Specifications Received</h4>
                        <p className='text-sm text-emerald-700 max-w-md mx-auto'>
                          Thank you for connecting with Pisoft Informatics. Our software engineering team in Mohali will review your technical specifications and contact you shortly.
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
                              Web Project Category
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
                            Technical Overview & Functional Notes
                          </label>
                          <textarea
                            name='message'
                            rows='3'
                            value={formData.message}
                            onChange={handleFormChange}
                            placeholder='Tell us about your expected users, required integrations, third-party APIs, and deployment preferences...'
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
                            <span>Submitting Technical Scope...</span>
                          ) : (
                            <>
                              <Send size={15} />
                              <span>Submit Technical Scope for Review</span>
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
                      Mohali Software Center
                    </span>
                    <h3 className='text-xl sm:text-2xl font-INB mt-3 mb-2 text-white'>
                      Direct Software Engineering Hub
                    </h3>
                    <p className='text-blue-100/80 text-xs sm:text-sm leading-relaxed mb-6'>
                      Have detailed software architecture specifications or need an urgent technical discovery discussion? Connect directly with our engineering leadership in Mohali.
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
                    <span className='text-emerald-400 font-bold'>● Engineers Available</span>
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
                    Straightforward answers about source code ownership, performance guarantees, technology selection, and sprint delivery horizons.
                  </p>

                  <div className='p-5 sm:p-6 rounded-2xl bg-sky-50/50 border border-sky-200/60'>
                    <h4 className='font-INB text-sm text-[#182b67] mb-1'>Need direct technical clarification?</h4>
                    <p className='text-xs text-slate-500 mb-4'>Speak directly with our senior software engineering team in Mohali.</p>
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
                      <span>Submit Technical RFP</span>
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
