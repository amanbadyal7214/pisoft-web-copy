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
              1. HERO: MODERN SPLIT-SCREEN WEB ENGINEERING SHOWCASE
                 - Crisp light canvas with subtle grid & ambient lighting
                 - Left: High-contrast typography, clear CTAs & KPI strip
                 - Right: Interactive-style browser mockup with floating performance badges
             ========================================================================= */}
          <header className='relative w-full overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/60 pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 border-b border-slate-200/80'>
            {/* Tech & AI Background Image with Soft Luminous Overlay */}
            <div className='pointer-events-none absolute inset-0 overflow-hidden z-0'>
              <img
                src='/web-hero-bg.jpg'
                alt='AI and web development background'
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
                {/* Left Column: Copy, CTAs & Metrics */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className='lg:col-span-6 text-left'
                >
                  <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-200 shadow-2xs text-sky-700 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-5'>
                    <span className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />
                    <span>Pisoft Web Engineering Studio</span>
                  </div>

                  <h1 className='text-3xl sm:text-5xl xl:text-[3.5rem] font-INB text-[#182b67] leading-[1.1] tracking-tight mb-5'>
                    Custom Websites &amp;{' '}
                    <span className='text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-600'>
                      Web Applications
                    </span>{' '}
                    Built for Growth
                  </h1>

                  <p className='text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-7 max-w-xl'>
                    High-speed business websites, custom cloud portals, and enterprise SaaS platforms engineered with{' '}
                    <strong className='text-[#182b67]'>MERN</strong>,{' '}
                    <strong className='text-[#182b67]'>Spring Boot</strong>,{' '}
                    <strong className='text-[#182b67]'>Next.js</strong> &amp;{' '}
                    <strong className='text-[#182b67]'>Python</strong>.
                  </p>

                  {/* Action Buttons */}
                  <div className='flex flex-wrap items-center gap-3 mb-6'>
                    <a
                      href='#project-consultation'
                      className='px-7 py-3.5 rounded-xl bg-[#182b67] hover:bg-sky-600 text-white font-INB text-xs sm:text-sm transition-all inline-flex items-center gap-2 shadow-lg shadow-[#182b67]/20 hover:shadow-sky-500/25'
                    >
                      <span>Start Your Project</span>
                      <ArrowRight size={16} />
                    </a>
                    <a
                      href='#tech-stacks'
                      className='px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#182b67] border border-slate-300 font-bold text-xs sm:text-sm transition-all shadow-2xs'
                    >
                      Explore Tech Stack
                    </a>
                  </div>

                  {/* Quick Trust Signals */}
                  <div className='flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 mb-8'>
                    <span className='inline-flex items-center gap-1.5'>
                      <CheckCircle2 size={14} className='text-emerald-500' />
                      Free Architecture Review
                    </span>
                    <span className='inline-flex items-center gap-1.5'>
                      <CheckCircle2 size={14} className='text-emerald-500' />
                      100% Source Code Ownership
                    </span>
                    <span className='inline-flex items-center gap-1.5'>
                      <CheckCircle2 size={14} className='text-emerald-500' />
                      SEO &amp; Mobile Ready
                    </span>
                  </div>

                  {/* Compact KPI Strip */}
                  <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-slate-200'>
                    <div>
                      <div className='text-xl sm:text-2xl font-INB text-[#182b67]'>450+</div>
                      <div className='text-[11px] sm:text-xs text-slate-500'>Websites Built</div>
                    </div>
                    <div>
                      <div className='text-xl sm:text-2xl font-INB text-[#182b67]'>99.9%</div>
                      <div className='text-[11px] sm:text-xs text-slate-500'>Cloud Uptime</div>
                    </div>
                    <div>
                      <div className='text-xl sm:text-2xl font-INB text-[#182b67]'>&lt; 0.6s</div>
                      <div className='text-[11px] sm:text-xs text-slate-500'>Avg Load Speed</div>
                    </div>
                    <div>
                      <div className='text-xl sm:text-2xl font-INB text-[#182b67]'>24/7</div>
                      <div className='text-[11px] sm:text-xs text-slate-500'>Tech Support</div>
                    </div>
                  </div>
                </motion.div>

                {/* Right Column: Sleek Browser Mockup Showcase */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
                  className='lg:col-span-6 relative'
                >
                  {/* Floating Badge: Top Right */}
                  <div className='hidden sm:flex items-center gap-2.5 absolute -top-4 -right-2 z-20 px-4 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-lg'>
                    <div className='w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center'>
                      <Zap size={16} />
                    </div>
                    <div>
                      <div className='text-xs font-INB text-[#182b67] leading-none'>100/100</div>
                      <div className='text-[10px] text-slate-500 mt-0.5'>Core Web Vitals</div>
                    </div>
                  </div>

                  {/* Floating Badge: Bottom Left */}
                  <div className='hidden sm:flex items-center gap-2.5 absolute -bottom-4 -left-3 z-20 px-4 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-lg'>
                    <div className='w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center'>
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <div className='text-xs font-INB text-[#182b67] leading-none'>SSL &amp; SOC-2</div>
                      <div className='text-[10px] text-slate-500 mt-0.5'>Enterprise Security</div>
                    </div>
                  </div>

                  {/* Browser Window Frame */}
                  <div className='rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-slate-900/10 overflow-hidden'>
                    {/* Browser Top Chrome */}
                    <div className='flex items-center gap-3 px-4 py-3 bg-slate-100/90 border-b border-slate-200'>
                      <div className='flex items-center gap-1.5'>
                        <span className='w-2.5 h-2.5 rounded-full bg-rose-400' />
                        <span className='w-2.5 h-2.5 rounded-full bg-amber-400' />
                        <span className='w-2.5 h-2.5 rounded-full bg-emerald-400' />
                      </div>
                      <div className='flex-1 flex items-center justify-center gap-1.5 px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] text-slate-500'>
                        <Lock size={11} className='text-emerald-500' />
                        <span className='truncate'>app.yourbusiness.com/dashboard</span>
                      </div>
                      <Monitor size={14} className='text-slate-400 hidden sm:block' />
                    </div>

                    {/* Dashboard Preview Body */}
                    <div className='p-5 sm:p-6 bg-gradient-to-b from-slate-50/70 to-white'>
                      {/* Top Header Row */}
                      <div className='flex items-center justify-between mb-5'>
                        <div>
                          <div className='text-sm font-INB text-[#182b67]'>Platform Overview</div>
                          <div className='text-[11px] text-slate-500'>Real-time web performance &amp; traffic</div>
                        </div>
                        <span className='px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200'>
                          ● Live
                        </span>
                      </div>

                      {/* Mini Metric Cards */}
                      <div className='grid grid-cols-3 gap-3 mb-5'>
                        <div className='p-3 rounded-xl bg-white border border-slate-200/80 shadow-2xs'>
                          <div className='text-[10px] text-slate-500'>Active Users</div>
                          <div className='text-base sm:text-lg font-INB text-[#182b67] mt-0.5'>12,480</div>
                          <div className='text-[10px] text-emerald-600 font-semibold mt-0.5'>+28.4% ↑</div>
                        </div>
                        <div className='p-3 rounded-xl bg-white border border-slate-200/80 shadow-2xs'>
                          <div className='text-[10px] text-slate-500'>API Latency</div>
                          <div className='text-base sm:text-lg font-INB text-[#182b67] mt-0.5'>4.2ms</div>
                          <div className='text-[10px] text-sky-600 font-semibold mt-0.5'>Edge Cached</div>
                        </div>
                        <div className='p-3 rounded-xl bg-white border border-slate-200/80 shadow-2xs'>
                          <div className='text-[10px] text-slate-500'>SEO Score</div>
                          <div className='text-base sm:text-lg font-INB text-[#182b67] mt-0.5'>99/100</div>
                          <div className='text-[10px] text-emerald-600 font-semibold mt-0.5'>Optimal</div>
                        </div>
                      </div>

                      {/* Visual Bar Chart Card */}
                      <div className='p-4 rounded-xl bg-white border border-slate-200/80 mb-5'>
                        <div className='flex items-center justify-between mb-3'>
                          <span className='text-xs font-bold text-[#182b67]'>Monthly Conversions</span>
                          <span className='text-[10px] text-slate-400'>Last 7 months</span>
                        </div>
                        <div className='flex items-end justify-between gap-2 h-24'>
                          {[38, 52, 46, 68, 74, 88, 96].map((h, i) => (
                            <div key={i} className='flex-1 flex flex-col items-center gap-1'>
                              <div
                                className={`w-full rounded-t-md transition-all ${i === 6
                                  ? 'bg-gradient-to-t from-[#182b67] to-sky-500'
                                  : 'bg-sky-100 hover:bg-sky-200'
                                  }`}
                                style={{ height: `${h}%` }}
                              />
                              <span className='text-[9px] text-slate-400'>
                                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack Pill Footer */}
                      <div className='flex flex-wrap items-center gap-2'>
                        {['React 19', 'Next.js 15', 'Node.js', 'Spring Boot', 'FastAPI'].map((tech) => (
                          <span
                            key={tech}
                            className='px-2.5 py-1 rounded-lg bg-slate-100 text-[#182b67] text-[10px] font-semibold border border-slate-200/70'
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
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
                  What You Get With Our Website Development Services
                </h2>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8'>
                {[
                  {
                    num: '01',
                    title: 'Attractive Website Design',
                    desc: 'Get a beautiful and professional website that represents your business, builds trust, and creates a great first impression.',
                  },
                  {
                    num: '02',
                    title: 'Works on Every Device',
                    desc: 'Whether your customers visit from a mobile phone, tablet, or computer, your website will look great and work smoothly on every screen.',
                  },
                  {
                    num: '03',
                    title: 'Fast Website & Google Visibility',
                    desc: 'We build websites that load quickly and follow Google-friendly practices, helping potential customers discover your business online.',
                  },
                  {
                    num: '04',
                    title: 'Easy Website Management',
                    desc: 'Want to change a photo, update a service, or add a new offer? Manage your website content easily without needing a developer every time.',
                  },
                  {
                    num: '05',
                    title: 'Connect With More Customers',
                    desc: 'Make it easy for customers to contact you through contact forms, phone calls, email, and WhatsApp. Receive inquiries and stay connected with potential customers.',
                  },
                  {
                    num: '06',
                    title: 'Website Security & Data Protection',
                    desc: 'Keep your website protected with SSL security, regular backups, and reliable hosting solutions to help keep your business online.',
                  },
                  {
                    num: '07',
                    title: 'Technical Support Whenever You Need',
                    desc: 'Need help after your website goes live? Our team is here to help with website updates, technical issues, and maintenance.',
                  },
                  {
                    num: '08',
                    title: 'Online Business & Shopping Features',
                    desc: 'Want to sell products online? We can develop an online store where customers can browse products, place orders, and make payments.',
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
                      desc: 'Design, development, hosting, and support in one place.',
                    },
                    {
                      title: 'Made for Your Business',
                      desc: 'Every website is designed according to your business needs.',
                    },
                    {
                      title: 'Easy to Use',
                      desc: 'Simple website management without unnecessary complications.',
                    },
                    {
                      title: 'Room to Grow',
                      desc: 'Add new features and services as your business grows.',
                    },
                    {
                      title: 'Reliable Support',
                      desc: 'Get assistance whenever you need technical help.',
                    },
                  ].map((item) => (
                    <div key={item.title} className='rounded-2xl bg-white/10 border border-white/15 p-4'>
                      <div className='font-INB text-sky-300 mb-1'>{item.title}</div>
                      <p className='text-blue-100/85 text-xs leading-relaxed'>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              OUR WEBSITE DEVELOPMENT PROCESS (COMPACT HORIZONTAL TIMELINE)
          ===================================================================== */}
          <section className='py-8 sm:py-10 bg-slate-50 border-t border-slate-200/80'>
            <div className='w-full max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12'>
              <div className='text-center max-w-2xl mx-auto mb-6'>
                <span className='inline-block px-3 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[11px] font-bold uppercase tracking-wider mb-2'>
                  Step-by-Step
                </span>
                <h2 className='text-2xl sm:text-3xl font-INB text-[#182b67]'>
                  Our Website Development Process
                </h2>
              </div>

              <div className='relative'>
                {/* Horizontal Connector Line (Desktop) */}
                <div className='hidden lg:block absolute top-4 left-8 right-8 h-0.5 bg-sky-200' />

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4'>
                  {[
                    {
                      step: '01',
                      title: 'Understanding Your Business',
                      desc: 'We first understand your business, your goals, and what you want your website to achieve.',
                    },
                    {
                      step: '02',
                      title: 'Designing Your Website',
                      desc: 'We create a design that matches your brand and gives your customers a great experience.',
                    },
                    {
                      step: '03',
                      title: 'Building Your Website',
                      desc: 'Our developers turn the approved design into a fully working website with the features you need.',
                    },
                    {
                      step: '04',
                      title: 'Testing Everything',
                      desc: 'We check the website on different devices and browsers to make sure everything works properly.',
                    },
                    {
                      step: '05',
                      title: 'Launching Your Website',
                      desc: 'Once everything is ready, we make your website live so customers can visit it from anywhere.',
                    },
                    {
                      step: '06',
                      title: 'Support After Launch',
                      desc: 'We continue to help you with maintenance, updates, and technical support.',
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

              {/* Ready to Take Your Business Online? CTA */}
              <div className='mt-6 rounded-2xl bg-gradient-to-r from-[#182b67] to-[#101e4a] text-white p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4'>
                <div>
                  <h3 className='font-INB text-xl sm:text-2xl text-white'>
                    Ready to Take Your Business Online?
                  </h3>
                  <p className='text-blue-100/85 text-xs sm:text-sm mt-1.5 max-w-2xl'>
                    Your business deserves a strong online presence. Let Pisoft help you build a website that attracts customers, builds trust, and supports your business growth.
                  </p>
                  <p className='text-sky-300 font-INB text-xs sm:text-sm mt-2'>
                    Let&apos;s Build Something Great Together!
                  </p>
                </div>
                <a
                  href='#project-consultation'
                  className='w-full md:w-auto px-6 py-3 rounded-xl bg-sky-500 hover:bg-blue-600 text-white font-INB text-xs uppercase tracking-wider shadow-lg transition text-center shrink-0'
                >
                  Get Started
                </a>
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
                            className={`text-slate-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-sky-500' : ''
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
