 import React, { useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Helmet } from 'react-helmet'
import Navbar from '../components/Navbar'
import { Example } from '../components/Corn'
import { NavbarDemo } from '../components/navbar/Navbar2'
import AuthFloatingButtons from '../components/AuthFloatingButtons'
import ScrollButtons from '../components/TopBottomButtons'
import SocialLinks from '../components/SocialLinks'
import Footer from '../components/Footer'
import {
  ExternalLink,
  Award,
  BookOpen,
  Clock,
  Code,
  Laptop,
  Layers,
  GraduationCap,
  RotateCcw,
  Compass,
  FileCheck,
  CheckCircle2,
  ArrowUpRight,
  Terminal,
  BadgeCheck,
  Sparkles,
  ChevronDown,
  HelpCircle,
  ShieldCheck,
  Users,
  Zap
} from 'lucide-react'
import { FaJava, FaPython, FaReact } from 'react-icons/fa'
import { SiTensorflow } from 'react-icons/si'

const MotionDiv = motion.div

const LINK = 'https://careerlief.com/tutorials'

const techTracks = [
  {
    id: 'java',
    title: 'Java Development',
    short: 'Java',
    icon: FaJava,
    tag: 'High Demand',
    stack: ['Core Java', 'Spring Boot', 'Microservices'],
    snippet: `// Level 01 -> Enterprise Java\npublic class Expert {\n  String track = "Java + Spring Boot";\n  boolean free = true;\n}`,
    desc: 'Master OOP, Core Java, Spring Boot REST APIs, and microservices architecture through guided levels.'
  },
  {
    id: 'python',
    title: 'Python Programming',
    short: 'Python',
    icon: FaPython,
    tag: 'Versatile',
    stack: ['Data Structures', 'Automation', 'APIs'],
    snippet: `# Level 01 -> Python Mastery\ntrack = "Python & Backend APIs"\ncost = 0  # 100% Free Self Learning\nprint(f"Certify in {track}")`,
    desc: 'Build strong fundamentals in Python scripting, data structures, automation, and backend services.'
  },
  {
    id: 'datascience',
    title: 'Data Science',
    short: 'Data Science',
    icon: Compass,
    tag: 'Trending',
    stack: ['Pandas', 'NumPy', 'Analytics'],
    snippet: `# Level 01 -> Data Science\nimport pandas as pd\nskills = ["Wrangling", "Modeling", "Visuals"]\nready_for_projects = True`,
    desc: 'Learn statistical modeling, data wrangling, Pandas, NumPy, and executive data visualization.'
  },
  {
    id: 'mern',
    title: 'MERN Stack',
    short: 'MERN',
    icon: FaReact,
    tag: 'Industry Standard',
    stack: ['MongoDB', 'Express', 'React & Node'],
    snippet: `// Level 01 -> Full-Stack MERN\nconst stack = ["MongoDB", "Express", "React", "Node"];\nexport const fee = "₹0 Forever";`,
    desc: 'Engineer complete full-stack web applications using MongoDB, Express.js, React, and Node.js.'
  },
  {
    id: 'web',
    title: 'Web Development',
    short: 'Web Dev',
    icon: Code,
    tag: 'Essential',
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    snippet: `<!-- Level 01 -> Modern Web -->\n<section class="responsive-ui">\n  <h1>Build Real Projects Online</h1>\n</section>`,
    desc: 'Craft responsive modern interfaces with HTML5, CSS3, Tailwind CSS, and interactive JavaScript.'
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    short: 'AI / ML',
    icon: SiTensorflow,
    tag: 'Future Tech',
    stack: ['Neural Nets', 'TensorFlow', 'Prediction'],
    snippet: `# Level 01 -> AI & ML\nmodel.fit(practice_tests, epochs="unlimited")\ncertificate = "Certified Tech Expert"`,
    desc: 'Explore neural networks, predictive models, and real-world TensorFlow machine learning workflows.'
  }
]

const journeySteps = [
  {
    step: '01',
    title: 'Register Anytime, Learn Anywhere',
    desc: 'Join online at your convenience with zero regular classroom attendance required.',
    icon: Clock
  },
  {
    step: '02',
    title: 'Level-Wise Syllabus & Unlimited Practice',
    desc: 'Access topic-wise study resources and repeat practice tests as many times as you need.',
    icon: RotateCcw
  },
  {
    step: '03',
    title: 'Final Exam & Expert Certification',
    desc: 'Clear level-wise online final tests (2 attempts included) to earn your certificate and start real projects.',
    icon: Award
  }
]

const accessItems = [
  {
    text: 'Complete online study access',
    sub: '24/7 Cloud Portal',
    icon: BookOpen
  },
  {
    text: 'Topic-wise learning resources',
    sub: 'Structured Modules',
    icon: Layers
  },
  {
    text: 'Level-wise structured syllabus',
    sub: 'Beginner to Pro',
    icon: GraduationCap
  },
  {
    text: 'Unlimited practice test repetitions',
    sub: 'Zero Retake Cap',
    icon: RotateCcw
  },
  {
    text: 'Level-wise online final tests (2 attempts)',
    sub: 'Official Evaluation',
    icon: FileCheck
  },
  {
    text: 'Verified certification upon clearing tests',
    sub: 'Shareable Credential',
    icon: Award
  }
]

const programHighlights = [
  {
    icon: ShieldCheck,
    title: 'Zero Hidden Charges',
    desc: 'Both registration and all self-learning levels are completely free for students.'
  },
  {
    icon: Zap,
    title: 'Study At Your Own Speed',
    desc: 'Learn anytime from home with zero mandatory classroom schedules.'
  },
  {
    icon: Users,
    title: 'Day-One Project Readiness',
    desc: 'Certified Technology Experts start real industry projects from day one of training.'
  },
  {
    icon: Award,
    title: 'Level-Wise Certification',
    desc: 'Validate your skills with structured syllabus levels and official online final tests.'
  }
]

const trainingFaqs = [
  {
    q: 'Is there any registration fee or hidden course fee?',
    a: 'No. Registration, study resources, unlimited practice tests, and level-wise certification tests in the Free Self Learning Program are 100% free.'
  },
  {
    q: 'Do I need to attend regular classroom sessions?',
    a: 'No. You can register and join anytime from home and study completely online at your own pace.'
  },
  {
    q: 'How many times can I take the practice and final tests?',
    a: 'Practice tests have unlimited repetitions so you can master every topic. For level-wise online final tests, two chances are given to clear each level.'
  },
  {
    q: 'Which technologies are included in the free portal?',
    a: 'You can learn Java, Python, Data Science, MERN Stack, Web Development, and AI/ML along with topic-wise study resources on Careerlief.'
  },
  {
    q: 'What happens after I earn my certification?',
    a: 'Certified Technology Experts are prepared to work directly on real projects with guidance from industry experts from day one when formal training begins.'
  }
]

export default function FreeTraining() {
  const [showAuthButtons] = useState(true)
  const [activeIdx, setActiveIdx] = useState(0)
  const [activeLevel, setActiveLevel] = useState(1)
  const [openFaq, setOpenFaq] = useState(0)

  const { scrollYProgress: page } = useScroll()
  const bar = useSpring(page, { stiffness: 120, damping: 25 })

  const activeTrack = techTracks[activeIdx]
  const ActiveIcon = activeTrack.icon

  return (
    <main className='relative w-full overflow-x-hidden bg-white text-slate-800 selection:bg-[#0EA5E9] selection:text-white'>
      <Helmet>
        <title>
          Free Training Program | Be Certified Technology Expert | Pisoft
          Informatics
        </title>
        <meta
          name='description'
          content='Be Certified Technology Expert. Build your own real projects online. Join the Free Self Learning Program from Pisoft Informatics. No registration fee, no course fee.'
        />
        <meta
          name='keywords'
          content='free training, free self learning program, pisoft informatics, certified technology expert, Java, Python, Data Science, MERN Stack, Web Development, AI ML'
        />
        <meta
          property='og:title'
          content='Be Certified Technology Expert - Pisoft Informatics'
        />
        <meta
          property='og:description'
          content='No Registration Fee, No Course Fee. Join our Free Self Learning Program.'
        />
        <meta
          property='og:url'
          content='https://pisoftinformatics.com/FreeTraining'
        />
        <link
          rel='canonical'
          href='https://pisoftinformatics.com/FreeTraining'
        />
      </Helmet>

      {/* Top Scroll Progress Bar */}
      <MotionDiv
        style={{ scaleX: bar }}
        className='fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-[#00B4FF] via-[#2563EB] to-[#8B2CF5] pointer-events-none'
      />

      <SocialLinks className='hidden lg:block' />

      {/* Desktop Header */}
      <div className='fixed top-0 left-0 z-50 hidden w-full lg:block pt-2 px-4 xl:px-8'>
        <AnimatePresence>
          {showAuthButtons && (
            <MotionDiv
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.3 }}
            >
              <AuthFloatingButtons />
            </MotionDiv>
          )}
        </AnimatePresence>
        <div className='flex items-center justify-center py-2'>
          <Navbar className='hidden lg:block' />
          <NavbarDemo />
        </div>
      </div>

      {/* Mobile Header */}
      <div className='fixed -top-2 left-1 z-50 lg:hidden'>
        <Navbar />
      </div>
      <div className='fixed right-4 top-4 z-50 max-w-[90%] sm:max-w-none lg:hidden'>
        <Example />
      </div>
      {showAuthButtons && (
        <div className='block lg:hidden'>
          <AuthFloatingButtons />
        </div>
      )}
      <ScrollButtons />

      {/* 1. LIGHT STUDIO HERO WITH LIVE IDE & CERTIFICATE PREVIEWER */}
      <section className='relative pt-24 pb-8 sm:pt-28 sm:pb-9 lg:pt-36 lg:pb-10 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 bg-gradient-to-b from-[#eff6ff] via-white to-slate-50/40 border-b border-slate-200/70 overflow-hidden'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-35'
        />
        <div className='pointer-events-none absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-[#00B4FF]/15 blur-3xl' />
        <div className='pointer-events-none absolute bottom-0 left-1/6 h-72 w-72 rounded-full bg-[#8B2CF5]/10 blur-3xl' />

        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto relative z-10'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center'>
            {/* Left Editorial Narrative */}
            <MotionDiv
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className='lg:col-span-6 space-y-5'
            >
              <div className='inline-flex items-center gap-2 rounded-full bg-white border border-sky-200 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0EA5E9] shadow-xs'>
                <GraduationCap className='h-4 w-4' />
                <span>Free Self-Learning Portal • Careerlief</span>
              </div>

              <h1 className='font-INB text-3xl sm:text-5xl lg:text-[3.3rem] 2xl:text-6xl text-[#091642] leading-[1.08] tracking-tight'>
                Learn Free. Certify.{' '}
                <span className='bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] bg-clip-text text-transparent'>
                  Build Real Projects.
                </span>
              </h1>

              <p className='font-in text-sm sm:text-base xl:text-[17px] text-slate-600 leading-relaxed max-w-xl'>
                Become a{' '}
                <strong className='text-[#091642]'>
                  Certified Technology Expert
                </strong>{' '}
                before your formal training starts. Master Java, Python, Data
                Science, MERN Stack, Web Development, or AI/ML at your own pace
                from home.
              </p>

              {/* 3-Promise Badges */}
              <div className='flex flex-wrap gap-2'>
                {[
                  '₹0 Registration Fee',
                  '₹0 Course Fee',
                  '100% Online & Self-Paced'
                ].map((badge) => (
                  <span
                    key={badge}
                    className='inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-semibold text-emerald-700'
                  >
                    <CheckCircle2 className='h-3.5 w-3.5' />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>

              <div className='pt-1 flex flex-wrap items-center gap-3'>
                <a
                  href={LINK}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 rounded-full bg-[#091642] hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-950/15 transition-all duration-300'
                >
                  <span>Join Free Self Learning Program</span>
                  <ArrowUpRight className='h-4 w-4' />
                </a>
                <a
                  href='#curriculum'
                  className='inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-sky-300 px-6 py-3 text-xs sm:text-sm font-semibold text-[#091642] shadow-xs transition-colors'
                >
                  <span>Browse 6 Tracks</span>
                </a>
              </div>
            </MotionDiv>

            {/* Right: Interactive Live Code & Certificate Studio Window */}
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className='lg:col-span-6 relative'
            >
              <div className='rounded-3xl bg-[#091642] text-white border border-blue-900/60 shadow-[0_28px_70px_-18px_rgba(9,22,66,0.45)] overflow-hidden'>
                {/* Studio Top Bar */}
                <div className='px-4 py-3 bg-[#060f2e] border-b border-white/10 flex items-center justify-between gap-2'>
                  <div className='flex items-center gap-1.5'>
                    <span className='h-2.5 w-2.5 rounded-full bg-rose-400' />
                    <span className='h-2.5 w-2.5 rounded-full bg-amber-400' />
                    <span className='h-2.5 w-2.5 rounded-full bg-emerald-400' />
                    <span className='ml-2 text-[11px] font-mono text-slate-400 truncate'>
                      careerlief.com/learn/{activeTrack.id}
                    </span>
                  </div>
                  <span className='inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300'>
                    <Terminal className='h-3 w-3' />
                    <span>SELF-PACED</span>
                  </span>
                </div>

                {/* Track Selector Strip */}
                <div className='px-4 pt-3 pb-2 flex flex-wrap gap-1.5 border-b border-white/10'>
                  {techTracks.map((t, idx) => {
                    const Icon = t.icon
                    const isActive = idx === activeIdx
                    return (
                      <button
                        key={t.id}
                        type='button'
                        onClick={() => setActiveIdx(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${isActive
                          ? 'bg-gradient-to-r from-[#00B4FF] to-[#8B2CF5] text-white shadow-sm'
                          : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12]'
                          }`}
                      >
                        <Icon className='h-3.5 w-3.5' />
                        <span>{t.short}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Code Preview + Level Bar */}
                <div className='p-5 space-y-4'>
                  <AnimatePresence mode='wait'>
                    <MotionDiv
                      key={activeTrack.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className='space-y-4'
                    >
                      <div className='flex items-center justify-between gap-3'>
                        <div className='flex items-center gap-3'>
                          <div className='h-10 w-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#00B4FF]'>
                            <ActiveIcon className='h-5 w-5' />
                          </div>
                          <div>
                            <div className='font-INB text-base sm:text-lg text-white'>
                              {activeTrack.title}
                            </div>
                            <div className='text-xs text-sky-300'>
                              {activeTrack.tag}
                            </div>
                          </div>
                        </div>
                        <a
                          href={LINK}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='inline-flex items-center gap-1 rounded-full bg-white text-[#091642] hover:bg-[#00B4FF] hover:text-white px-3.5 py-1.5 text-xs font-semibold transition-colors'
                        >
                          <span>Start</span>
                          <ExternalLink className='h-3 w-3' />
                        </a>
                      </div>

                      {/* Code Window */}
                      <pre className='rounded-2xl bg-[#050c24] border border-white/10 p-4 font-mono text-xs sm:text-[13px] text-sky-200 overflow-x-auto leading-relaxed'>
                        <code>{activeTrack.snippet}</code>
                      </pre>
                    </MotionDiv>
                  </AnimatePresence>

                  {/* Interactive Level Progression Bar */}
                  <div className='rounded-2xl bg-white/[0.05] border border-white/10 p-3.5'>
                    <div className='flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2'>
                      <span>Certification Path</span>
                      <span className='text-[#00B4FF]'>
                        {activeLevel === 1
                          ? 'Study Resources'
                          : activeLevel === 2
                            ? 'Unlimited Practice'
                            : 'Final Test -> Certificate'}
                      </span>
                    </div>
                    <div className='grid grid-cols-3 gap-2'>
                      {[
                        { lvl: 1, label: '01 Learn' },
                        { lvl: 2, label: '02 Practice' },
                        { lvl: 3, label: '03 Certify' }
                      ].map((item) => (
                        <button
                          key={item.lvl}
                          type='button'
                          onClick={() => setActiveLevel(item.lvl)}
                          className={`rounded-xl py-2 text-xs font-semibold transition-all cursor-pointer ${activeLevel === item.lvl
                            ? 'bg-[#00B4FF] text-[#091642] font-bold shadow-sm'
                            : 'bg-white/10 text-slate-300 hover:bg-white/15'
                            }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Verified Certificate Pill */}
              <div className='mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:-right-3 rounded-2xl bg-white border border-sky-200 px-4 py-2.5 shadow-xl flex items-center gap-2.5'>
                <div className='h-9 w-9 rounded-xl bg-sky-50 text-[#0EA5E9] flex items-center justify-center'>
                  <BadgeCheck className='h-5 w-5' />
                </div>
                <div>
                  <div className='font-INB text-xs text-[#091642]'>
                    Certified Technology Expert
                  </div>
                  <div className='text-[11px] text-slate-500'>
                    Verified Level-Wise Certification
                  </div>
                </div>
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* 2. LIGHT-BLUE LEARNING JOURNEY + PORTAL ACCESS BOARD */}
      <section className='w-full py-4 lg:py-5 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-100/90 via-blue-50 to-indigo-100/80 border border-sky-200/90 p-4 sm:p-5 lg:p-6 shadow-[0_24px_60px_-20px_rgba(14,165,233,0.18)]'>
          <div className='pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#00B4FF]/15 blur-3xl' />
          <div className='pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#8B2CF5]/10 blur-3xl' />

          <div className='relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-4 items-stretch'>
            {/* Left: Connected 3-Stage Vertical Spine */}
            <div className='lg:col-span-5 relative flex flex-col justify-between gap-2'>
              <div
                aria-hidden='true'
                className='hidden sm:block absolute left-[25px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-[#00B4FF] via-[#2563EB] to-[#8B2CF5]'
              />
              {journeySteps.map((s, idx) => {
                const Icon = s.icon
                return (
                  <MotionDiv
                    key={s.step}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    whileHover={{ x: 4 }}
                    className='relative z-10 flex items-start gap-3.5 rounded-2xl bg-white/95 border border-sky-200/80 hover:border-[#00B4FF] hover:shadow-md p-4 transition-all'
                  >
                    <div className='h-10 w-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#8B2CF5] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(0,180,255,0.3)]'>
                      <Icon className='h-4 w-4' />
                    </div>
                    <div className='min-w-0'>
                      <div className='text-[10px] font-bold uppercase tracking-wider text-[#0EA5E9]'>
                        Step {s.step}
                      </div>
                      <h2 className='font-INB text-base text-[#091642]'>
                        {s.title}
                      </h2>
                      <p className='font-in text-xs text-slate-600 mt-0.5 leading-relaxed'>
                        {s.desc}
                      </p>
                    </div>
                  </MotionDiv>
                )
              })}
            </div>

            {/* Right: Included With Registration Matrix */}
            <div className='lg:col-span-7 rounded-2xl bg-white/95 border border-sky-200/80 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm'>
              <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2'>
                <div>
                  <span className='text-[11px] font-bold uppercase tracking-wider text-[#0EA5E9]'>
                    Included Free With Registration
                  </span>
                  <h2 className='font-INB text-xl sm:text-2xl text-[#091642]'>
                    After Registration You Get Access To:
                  </h2>
                </div>
                <span className='inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-semibold text-[#091642] w-fit'>
                  <Laptop className='h-3.5 w-3.5 text-[#0EA5E9]' />
                  <span>No Classroom Needed</span>
                </span>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                {accessItems.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <MotionDiv
                      key={item.text}
                      whileHover={{ y: -2 }}
                      className='rounded-xl bg-sky-50/60 border border-sky-200/70 hover:border-[#00B4FF] hover:bg-white hover:shadow-sm p-3 flex items-center gap-3 transition-all'
                    >
                      <div className='h-9 w-9 rounded-lg bg-[#091642] text-[#00B4FF] flex items-center justify-center shrink-0'>
                        <Icon className='h-4 w-4' />
                      </div>
                      <div className='min-w-0'>
                        <div className='text-[10px] font-bold uppercase tracking-wider text-[#0EA5E9]'>
                          {String(idx + 1).padStart(2, '0')} • {item.sub}
                        </div>
                        <div className='font-in text-xs sm:text-[13px] font-semibold text-[#091642] leading-snug'>
                          {item.text}
                        </div>
                      </div>
                    </MotionDiv>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK MIDNIGHT NAVY GLOWING TRACK CARDS */}
      <section
        id='curriculum'
        className='w-full py-4 lg:py-5 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'
      >
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto'>
          <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4'>
            <div>
              <div className='inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-2'>
                <Sparkles className='h-3.5 w-3.5' />
                <span>Available Free Tracks</span>
              </div>
              <h2 className='font-INB text-2xl sm:text-3xl lg:text-4xl text-[#091642]'>
                Choose Your Technology Stack
              </h2>
            </div>
            <p className='text-xs sm:text-sm text-slate-600 max-w-md'>
              Certified Technology Experts work on real industry projects from
              day one when formal training starts.
            </p>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5'>
            {techTracks.map((track, idx) => {
              const Icon = track.icon

              return (
                <MotionDiv
                  key={track.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.06, 0.3),
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={{ y: -4 }}
                  className='group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#060f2e] via-[#091642] to-[#170e3b] text-white border border-blue-900/70 hover:border-[#00B4FF]/70 shadow-[0_20px_50px_-18px_rgba(9,22,66,0.5)] hover:shadow-[0_24px_60px_-15px_rgba(0,180,255,0.28)] p-5 sm:p-6 transition-[border-color,box-shadow] duration-300 will-change-transform flex flex-col justify-between gap-4'
                >
                  {/* Top Glowing Gradient Line */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${track.accent}`}
                  />

                  {/* Subtle Corner Glow */}
                  <div className='pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#00B4FF]/10 blur-2xl group-hover:bg-[#00B4FF]/20 transition-colors' />

                  {/* Watermark Icon */}
                  <Icon
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 text-white opacity-[0.04] transition-transform duration-500 group-hover:scale-110'
                  />

                  <div className='relative z-10 space-y-3 pt-1'>
                    <div className='flex items-center justify-between gap-3'>
                      <div className='h-11 w-11 rounded-2xl bg-white/10 border border-white/15 text-[#00B4FF] flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(0,180,255,0.2)]'>
                        <Icon className='h-5 w-5' />
                      </div>

                      <div className='flex items-center gap-2'>
                        <span className='rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300'>
                          {track.tag}
                        </span>
                        <span className='font-INB text-lg text-white/20'>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className='font-INB text-lg sm:text-xl text-white'>
                        {track.title}
                      </h3>
                      <p className='font-in text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed'>
                        {track.desc}
                      </p>
                    </div>

                    <div className='flex flex-wrap gap-1.5'>
                      {track.stack.map((st) => (
                        <span
                          key={st}
                          className='rounded-lg bg-white/10 border border-white/10 px-2.5 py-1 text-[11px] font-medium text-sky-200'
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className='relative z-10 pt-3 border-t border-white/10 flex items-center justify-between'>
                    <a
                      href={LINK}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center gap-1.5 rounded-full bg-white text-[#091642] hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] hover:text-white px-4 py-1.5 text-xs font-semibold transition-all duration-300'
                    >
                      <span>Enroll Free</span>
                      <ArrowUpRight className='h-3.5 w-3.5' />
                    </a>
                    <span className='text-[11px] font-bold text-emerald-300'>
                      ₹0 • Levels 1–3
                    </span>
                  </div>
                </MotionDiv>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY LEARN WITH PISOFT + VISUAL SHOWCASE */}
      <section className='w-full py-4 lg:py-5 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto rounded-3xl bg-slate-50/90 border border-slate-200/85 p-4 sm:p-5'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 items-center'>
            {/* Left: Real Student Collaboration Photo */}
            <MotionDiv
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className='lg:col-span-5 relative h-60 sm:h-68 lg:h-72 rounded-2xl overflow-hidden border border-slate-200 shadow-sm group will-change-transform'
            >
              <img
                src='/website-Photo.webp'
                alt='Students collaborating on real IT projects at Pisoft'
                loading='lazy'
                className='w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-[#091642]/90 via-[#091642]/20 to-transparent' />
              <div className='absolute bottom-4 left-4 right-4 text-white'>
                <span className='inline-block rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300 mb-1.5'>
                  Student Advantage
                </span>
                <h2 className='font-INB text-xl sm:text-2xl text-white leading-snug'>
                  Why Students Choose Pisoft Free Training
                </h2>
              </div>
            </MotionDiv>

            {/* Right: 2x2 Compact Highlight Cards */}
            <div className='lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
              {programHighlights.map((item, idx) => {
                const Icon = item.icon
                return (
                  <MotionDiv
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(idx * 0.06, 0.24),
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    whileHover={{ y: -3 }}
                    className='rounded-2xl bg-white border border-slate-200/85 hover:border-sky-300 p-4 shadow-2xs hover:shadow-md transition-[border-color,box-shadow] duration-300 will-change-transform flex flex-col justify-start gap-2'
                  >
                    <div className='flex items-center justify-between gap-2'>
                      <div className='flex items-center gap-2.5'>
                        <div className='h-9 w-9 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#8B2CF5] text-white flex items-center justify-center shrink-0 shadow-xs'>
                          <Icon className='h-4 w-4' />
                        </div>
                        <h3 className='font-INB text-sm sm:text-base text-[#091642]'>
                          {item.title}
                        </h3>
                      </div>
                      <span className='font-INB text-xs text-slate-300'>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className='font-in text-xs sm:text-sm text-slate-600 leading-relaxed'>
                      {item.desc}
                    </p>
                  </MotionDiv>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. STUDENT FAQS + CERTIFICATE PREVIEW */}
      <section className='w-full py-4 lg:py-5 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto rounded-3xl bg-sky-50/75 border border-sky-200/80 p-4 sm:p-6'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch'>
            <div className='lg:col-span-4 flex flex-col justify-between gap-4'>
              <div className='space-y-2.5'>
                <span className='inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0EA5E9]'>
                  <HelpCircle className='h-3.5 w-3.5' />
                  <span>Common Questions</span>
                </span>
                <h2 className='font-INB text-2xl sm:text-3xl text-[#091642]'>
                  Free Training Program FAQs
                </h2>
                <p className='font-in text-xs sm:text-sm text-slate-600 leading-relaxed'>
                  Quick answers about registration, unlimited practice tests,
                  final attempts, and certification on Careerlief.
                </p>
              </div>

              <div className='rounded-2xl bg-white border border-sky-200/80 p-3 shadow-xs'>
                <img
                  src='/certificate.webp'
                  alt='Pisoft Verified Technology Expert Certificate'
                  loading='lazy'
                  className='w-full h-40 object-contain rounded-xl'
                />
                <div className='text-center text-[11px] font-semibold text-[#091642] mt-1.5'>
                  Official Level-Wise Certification
                </div>
              </div>
            </div>

            <div className='lg:col-span-8 space-y-2'>
              {trainingFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={faq.q}
                    className='rounded-2xl bg-white border border-sky-200/80 overflow-hidden shadow-2xs'
                  >
                    <button
                      type='button'
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className='w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer'
                    >
                      <span className='font-INB text-sm sm:text-base text-[#091642]'>
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#0EA5E9] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <MotionDiv
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className='overflow-hidden'
                        >
                          <div className='px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100'>
                            {faq.a}
                          </div>
                        </MotionDiv>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLOSING CONVERSION BANNER */}
      <section className='px-4 py-8 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#091642] via-[#122460] to-[#1d1148] p-6 sm:p-8 text-white shadow-xl'
        >
          <div className='flex items-center gap-3'>
            <div className='h-11 w-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#00B4FF] shrink-0'>
              <CheckCircle2 className='h-6 w-6' />
            </div>
            <div>
              <div className='font-INB text-lg sm:text-xl text-white'>
                No Registration Fee, No Course Fee.
              </div>
              <div className='text-xs sm:text-sm text-slate-300'>
                Join our Free Self Learning Program on Careerlief and earn your
                certification.
              </div>
            </div>
          </div>

          <a
            href={LINK}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 rounded-full bg-white text-[#091642] hover:bg-gradient-to-r hover:from-[#00B4FF] hover:to-[#8B2CF5] hover:text-white px-6 py-3 font-INB text-xs sm:text-sm shadow-md transition-all duration-300 shrink-0'
          >
            <span>Join our Free Self Learning Program</span>
            <ExternalLink className='h-4 w-4' />
          </a>
        </MotionDiv>
      </section>

      <Footer />
    </main>
  )
}
