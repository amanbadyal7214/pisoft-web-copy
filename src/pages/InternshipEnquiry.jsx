'use client'

import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { NavbarDemo } from '../components/navbar/Navbar2'
import Footer from '../components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { baseURl2 } from '../../baseURL'
import { Helmet } from 'react-helmet'
import {
  User,
  GraduationCap,
  Book,
  X,
  Receipt,
  PartyPopper,
  MessageSquare,
  CreditCard,
  CheckCircle2,
  Search,
  Clock,
  Zap,
  FileText,
  Upload,
  Sparkles,
  Award,
  Briefcase,
  ArrowRight,
  PhoneCall
} from 'lucide-react'
import ReactConfetti from 'react-confetti'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AuthFloatingButtons from '../components/AuthFloatingButtons'
import ScrollButtons from '../components/TopBottomButtons'
import { Example } from '../components/Corn'
import SocialLinks from '../components/SocialLinks'
import axios from 'axios'

const LazyGlobeAnimation = () => (
  <DotLottieReact
    src='https://lottie.host/2bd4e954-5589-4825-b595-4eb163cd9573/d8VremIkIq.lottie'
    loop
    autoplay
    style={{ width: '100%', height: '100%' }}
  />
)

export default function InternshipEnquiry() {
  const [pageLoading, setPageLoading] = useState(true)
  const [animationLoaded, setanimationLoaded] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [coupon, setCoupon] = useState('')
  const [isCouponApplied, setIsCouponApplied] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })

  // --- TIMER STATE ---
  const [timeLeft, setTimeLeft] = useState(600) // 10 Minutes countdown

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNo: '',
    university: '',
    className: '',
    semester: '',
    category: '',
    technology: '',
    courseId: '',
    cv: null
  })

  const [categories, setCategories] = useState([])
  const [technologies, setTechnologies] = useState([])
  const [courses, setCourses] = useState([])
  const [universities, setUniversities] = useState([])
  const [classes, setClasses] = useState([])
  const [semesters, setSemesters] = useState([])

  const [displayCourseFee, setDisplayCourseFee] = useState(0)
  const [registrationFee, setRegistrationFee] = useState(2000)
  const [userPayableAmount, setUserPayableAmount] = useState(2000)

  const loadRazorpay = () => {
    return new Promise(resolve => {
      if (window.Razorpay) {
        resolve(true)
        return
      }
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  // Timer logic
  useEffect(() => {
    let timer
    if (isModalOpen && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000)
    }
    return () => clearInterval(timer)
  }, [isModalOpen, timeLeft])

  const formatTime = seconds => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const totalAmount = displayCourseFee + registrationFee
  const discountedTotal = isCouponApplied
    ? Math.max(0, totalAmount - 2000)
    : totalAmount
  const remainingOfficeBalance = Math.max(0, discountedTotal - userPayableAmount)

  const getDynamicCoupon = () => {
    const baseName = formData.name.replace(/\s/g, '').toUpperCase()
    const prefix = baseName.substring(0, 4).padEnd(4, 'X')
    return `${prefix}2034`
  }

  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', handleResize)
    handleResize()
    const t1 = setTimeout(() => setPageLoading(false), 600)
    const t2 = setTimeout(() => setanimationLoaded(true), 900)

    fetch(`${baseURl2}/technology-categories/technologies/modes/OFFLINE`)
      .then(res => res.json())
      .then(data => setCategories(Array.isArray(data) ? data : []))
      .catch(() => {})
    fetch(`${baseURl2}/getAllCollegeUniversities`)
      .then(res => res.json())
      .then(data => setUniversities(Array.isArray(data) ? data : []))
      .catch(() => {})
    fetch(`${baseURl2}/getAllSemesters`)
      .then(res => res.json())
      .then(data => setSemesters(Array.isArray(data) ? data : []))
      .catch(() => {})

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  useEffect(() => {
    if (formData.university) {
      fetch(`${baseURl2}/getAllClassesByCollege/${formData.university}`)
        .then(res => res.json())
        .then(data => setClasses(Array.isArray(data) ? data : []))
        .catch(() => {})
    }
  }, [formData.university])

  useEffect(() => {
    if (formData.category) {
      fetch(
        `${baseURl2}/technologies/technology-categories/${formData.category}/modes/OFFLINE`
      )
        .then(res => res.json())
        .then(data => setTechnologies(Array.isArray(data) ? data : []))
        .catch(() => {})
    }
  }, [formData.category])

  useEffect(() => {
    if (formData.technology) {
      fetch(`${baseURl2}/courses/technologies/${formData.technology}`)
        .then(res => res.json())
        .then(data => setCourses(Array.isArray(data) ? data : []))
        .catch(() => {})
    }
  }, [formData.technology])

  useEffect(() => {
    if (formData.courseId) {
      fetch(`${baseURl2}/getCourseDetails/${formData.courseId}`)
        .then(res => res.json())
        .then(data => {
          const backendFee = Number(data.fee) || 0
          const backendRegFee = Number(data.registrationFee) || 0
          setDisplayCourseFee(backendFee + 2000)
          setRegistrationFee(backendRegFee)
          setUserPayableAmount(2000)
        })
        .catch(() => {})
    }
  }, [formData.courseId])

  const handleChange = e => {
    const { name, value, files } = e.target
    if (name === 'mobileNo') {
      const val = value.replace(/\D/g, '').slice(0, 10)
      setFormData(f => ({ ...f, [name]: val }))
    } else if (name === 'cv' && files) {
      const file = files[0]
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error('File size exceeds 5MB. Please upload a smaller file.')
          return
        }
        setFormData(f => ({ ...f, cv: file }))
      }
    } else {
      setFormData(f => ({ ...f, [name]: value }))
    }
  }

  const handleAmountChange = e => {
    const val = Number(e.target.value)
    setUserPayableAmount(val)
    toast.dismiss()
    if (val < 2000) {
      toast.info('Min. ₹2000 is required', {
        autoClose: 2000,
        position: 'top-right'
      })
    } else if (val > discountedTotal) {
      toast.error(`Amount cannot exceed Total Fee (₹${discountedTotal})`, {
        autoClose: 2000,
        position: 'top-right'
      })
    }
  }

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === getDynamicCoupon()) {
      setIsCouponApplied(true)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 5000)
      toast.success('Scholarship Applied Successfully!')
    } else {
      toast.error('Invalid Scholarship Code')
    }
  }

  const handleEnquirySubmit = async () => {
    const univName =
      universities.find(u => String(u.id) === String(formData.university))
        ?.name || ''
    const classNameStr =
      classes.find(c => String(c.id) === String(formData.className))?.name || ''
    const semName =
      semesters.find(s => String(s.id) === String(formData.semester))?.name ||
      null

    const payload = {
      name: formData.name,
      email: formData.email,
      contact: formData.mobileNo,
      university: univName,
      className: classNameStr,
      semester: semName,
      categoryCode: 1,
      courseId: Number(formData.courseId),
      registrationAmount: userPayableAmount,
      pendingOfficeAmount: remainingOfficeBalance,
      couponApplied: isCouponApplied ? getDynamicCoupon() : 'NONE'
    }

    const tid = toast.loading('Processing Enquiry...')
    try {
      let res
      if (formData.cv) {
        const multipartData = new FormData()
        multipartData.append(
          'application',
          new Blob([JSON.stringify(payload)], { type: 'application/json' })
        )
        multipartData.append('file', formData.cv)
        multipartData.append('resume', formData.cv)
        multipartData.append('cv', formData.cv)
        Object.keys(payload).forEach(key => {
          if (payload[key] !== null && payload[key] !== undefined) {
            multipartData.append(key, payload[key])
          }
        })

        res = await fetch(`${baseURl2}/course-applications`, {
          method: 'POST',
          body: multipartData
        })

        if (res.status === 415) {
          res = await fetch(`${baseURl2}/course-applications`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          })
        }
      } else {
        res = await fetch(`${baseURl2}/course-applications`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
      }

      if (res.ok) {
        toast.update(tid, {
          render: 'Enquiry Sent! Our team will contact you.',
          type: 'success',
          isLoading: false,
          autoClose: 3000
        })
        setIsModalOpen(false)
      } else {
        throw new Error()
      }
    } catch {
      toast.update(tid, {
        render: 'Submission failed. Please try again.',
        type: 'error',
        isLoading: false,
        autoClose: 3000
      })
    }
  }

  const handleSyllabusNavigation = () => {
    const selectedTech = technologies.find(t => t.id == formData.technology)
    const techNameForURL = selectedTech
      ? selectedTech.technologyName.replace(/\s+/g, '-')
      : 'course'
    window.open(
      `/Alltechnologies/${formData.technology}/${techNameForURL}`,
      '_blank'
    )
  }

  const handlePaymentSubmit = async () => {
    if (userPayableAmount < 2000) {
      toast.error('Min. ₹2000 required')
      return
    }
    const isScriptLoaded = await loadRazorpay()
    if (!isScriptLoaded) {
      toast.error('Razorpay SDK failed to load.')
      return
    }
    const tid = toast.loading('Initializing secure payment...')
    try {
      const orderRes = await fetch(`${baseURl2}/course-payment/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: userPayableAmount })
      })
      if (!orderRes.ok) throw new Error('Order creation failed')
      const orderData = await orderRes.json()

      const options = {
        key: 'rzp_live_S6Un70FJsheMtR',
        amount: orderData?.amount,
        currency: 'INR',
        name: 'Pisoft Informatics',
        description: 'Internship Registration',
        order_id: orderData.id,
        prefill: {
          name: formData.name.replace(/[^\x00-\x7F]/g, ''),
          email: formData.email,
          contact: formData.mobileNo
        },
        theme: { color: '#002147' },
        handler: async function (response) {
          const verifyTid = toast.loading(
            'Verifying payment and generating receipt...'
          )
          try {
            const verifyPayload = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            }
            const verifyRes = await fetch(`${baseURl2}/course-payment/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(verifyPayload)
            })
            if (!verifyRes.ok) {
              const errorData = await verifyRes.json()
              throw new Error(
                errorData.message || 'Payment verification failed'
              )
            }

            const leadPayload = {
              collegeId: Number(formData.university),
              classId: Number(formData.className),
              courseId: Number(formData.courseId),
              semesterId: Number(formData.semester),
              technologyId: Number(formData.technology),
              firstName: formData.name,
              mobileNo: formData.mobileNo,
              emailID: formData.email
            }
            const leadRes = await axios.post(
              `${baseURl2}/saveStudentLead/${response.razorpay_payment_id}`,
              leadPayload,
              { responseType: 'blob' }
            )

            const blob = new Blob([leadRes.data], { type: 'application/pdf' })
            const downloadUrl = window.URL.createObjectURL(blob)
            const link = document.createElement('a')
            link.href = downloadUrl
            link.download = `Receipt_${response.razorpay_payment_id}.pdf`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            window.URL.revokeObjectURL(downloadUrl)

            toast.update(verifyTid, {
              render: 'Enrollment Successful! Receipt Downloaded.',
              type: 'success',
              isLoading: false,
              autoClose: 5000
            })
            setIsModalOpen(false)
            setShowConfetti(true)
          } catch (err) {
            toast.update(verifyTid, {
              render: err.message || 'Error finalizing enrollment.',
              type: 'error',
              isLoading: false
            })
          }
        },
        modal: { ondismiss: () => toast.info('Payment cancelled') }
      }
      const rzp = new window.Razorpay(options)
      rzp.on('payment.failed', async function (response) {
        try {
          await fetch(`${baseURl2}/course/payment-failed`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              reason: response.error.description,
              code: response.error.code,
              payment_id: response.error.metadata.payment_id,
              order_id: response.error.metadata.order_id,
              amount: userPayableAmount
            })
          })
        } catch {}
        toast.error(`Payment Failed: ${response.error.description}`)
      })
      rzp.open()
      toast.dismiss(tid)
    } catch {
      toast.update(tid, {
        render: 'Unable to start payment.',
        type: 'error',
        isLoading: false,
        autoClose: 2000
      })
    }
  }

  const inputClass =
    'w-full rounded-xl bg-slate-50/90 border border-slate-200/90 px-3.5 py-2.5 text-sm sm:text-base font-in text-blue-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition'

  const selectedTechObj = technologies.find(
    t => String(t.id) === String(formData.technology)
  )

  return (
    <div className='w-full font-in overflow-x-clip relative bg-gradient-to-b from-slate-50 via-white to-sky-50/40 text-blue-950'>
      <ToastContainer theme='colored' position='top-right' />
      <Helmet>
        <title>Internship Enquiry | Pisoft Informatics</title>
      </Helmet>

      {showConfetti && (
        <div className='fixed inset-0 z-[200] pointer-events-none'>
          <ReactConfetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={600}
            gravity={0.2}
          />
        </div>
      )}

      {pageLoading && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center bg-white'>
          <DotLottieReact
            src='https://lottie.host/4ce43db8-2aa2-4617-96f0-aad2bb51dc7b/0FITZztajf.lottie'
            loop
            autoplay
            className='h-30 w-30'
          />
        </div>
      )}

      <SocialLinks className='hidden lg:block' />

      {/* Navigation */}
      <div className='w-full'>
        <div className='fixed top-0 left-0 w-full pt-2 px-4 xl:px-8 z-50 hidden lg:block'>
          <motion.div
            initial={{ opacity: 1, y: 0, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -30, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AuthFloatingButtons />
          </motion.div>
          <div className='flex items-center justify-center lg:justify-end xl:justify-center py-2'>
            <Navbar className='hidden lg:block' />
            <NavbarDemo />
          </div>
        </div>
        <div className='fixed left-1 -top-2 z-50 lg:hidden'>
          <Navbar />
        </div>
        <div className='fixed top-4 right-4 z-50 lg:hidden'>
          <Example />
        </div>
        <div className='block lg:hidden'>
          <AuthFloatingButtons />
        </div>
        <ScrollButtons />
      </div>

      {/* Editorial Hero Header */}
      <section className='relative pt-24 sm:pt-28 lg:pt-32 pb-6 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
        <div className='pointer-events-none absolute inset-x-0 top-0 h-[300px] overflow-hidden -z-0'>
          <div className='absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-sky-200/35 blur-3xl' />
          <div className='absolute top-6 right-1/4 w-72 h-72 rounded-full bg-indigo-200/25 blur-3xl' />
        </div>

        <div className='relative z-10 max-w-[1600px] 2xl:max-w-[1760px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-5 xl:gap-8 items-end'>
          <div className='xl:col-span-6'>
            <div className='inline-flex items-center gap-2 rounded-full bg-sky-100/90 border border-sky-200 px-3.5 py-1 text-xs font-INB text-sky-700 mb-2.5'>
              <Sparkles className='w-3.5 h-3.5 text-[#0EA5E9]' />
              6-MONTH INDUSTRY INTERNSHIP • MOHALI
            </div>
            <h1 className='font-INB text-3xl sm:text-4xl lg:text-[2.7rem] text-blue-950 leading-[1.12]'>
              Apply For <span className='text-[#0EA5E9]'>Internship</span>
            </h1>
            <p className='mt-2 text-sm sm:text-base font-in text-slate-600 leading-relaxed max-w-2xl'>
              Complete your enrollment details below to unlock your scholarship
              code, view fee summary, and reserve your training slot.
            </p>
          </div>

          <div className='xl:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3'>
            <div className='rounded-2xl bg-white/95 border border-slate-200/90 p-3.5 shadow-2xs flex items-center gap-3'>
              <span className='w-9 h-9 rounded-xl bg-sky-50 text-[#0EA5E9] flex items-center justify-center shrink-0'>
                <Briefcase size={18} />
              </span>
              <div>
                <p className='text-xs font-INB text-blue-950'>Live Projects</p>
                <p className='text-[11px] text-slate-500'>Production apps</p>
              </div>
            </div>
            <div className='rounded-2xl bg-white/95 border border-slate-200/90 p-3.5 shadow-2xs flex items-center gap-3'>
              <span className='w-9 h-9 rounded-xl bg-sky-50 text-[#0EA5E9] flex items-center justify-center shrink-0'>
                <Award size={18} />
              </span>
              <div>
                <p className='text-xs font-INB text-blue-950'>
                  ₹2,000 Scholarship
                </p>
                <p className='text-[11px] text-slate-500'>Instant unlock</p>
              </div>
            </div>
            <div className='rounded-2xl bg-white/95 border border-slate-200/90 p-3.5 shadow-2xs flex items-center gap-3'>
              <span className='w-9 h-9 rounded-xl bg-sky-50 text-[#0EA5E9] flex items-center justify-center shrink-0'>
                <CheckCircle2 size={18} />
              </span>
              <div>
                <p className='text-xs font-INB text-blue-950'>Placement Path</p>
                <p className='text-[11px] text-slate-500'>Stipend eligible</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 12-Column Application Stage */}
      <section className='relative z-10 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 pb-12'>
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start'>
          {/* Left 7 Columns: Modern Enrollment Form */}
          <div className='lg:col-span-7'>
            <form
              onSubmit={e => {
                e.preventDefault()
                setIsModalOpen(true)
              }}
              className='space-y-6 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200/90 p-5 sm:p-7 lg:p-8'
            >
              {/* 01 Personal Details */}
              <div>
                <h3 className='flex items-center gap-2 text-blue-950 font-INB text-sm uppercase mb-4 tracking-wider'>
                  <span className='w-7 h-7 rounded-lg bg-sky-100 text-[#0EA5E9] flex items-center justify-center'>
                    <User size={15} />
                  </span>
                  01 • Personal Details
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  <div>
                    <label className='text-xs font-INB text-slate-600 mb-1 block'>
                      Full Name <span className='text-red-500'>*</span>
                    </label>
                    <input
                      type='text'
                      name='name'
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder='Enter your full name'
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className='text-xs font-INB text-slate-600 mb-1 block'>
                      Email Address <span className='text-red-500'>*</span>
                    </label>
                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder='you@example.com'
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className='text-xs font-INB text-slate-600 mb-1 block'>
                      10-Digit Mobile No <span className='text-red-500'>*</span>
                    </label>
                    <input
                      type='tel'
                      name='mobileNo'
                      value={formData.mobileNo}
                      onChange={handleChange}
                      required
                      placeholder='9876543210'
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className='text-xs font-INB text-slate-600 mb-1 block'>
                      College / University{' '}
                      <span className='text-red-500'>*</span>
                    </label>
                    <select
                      name='university'
                      value={formData.university}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value=''>Select University</option>
                      {universities.map(u => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* 02 Academic Info */}
              <div className='pt-2 border-t border-slate-100'>
                <h3 className='flex items-center gap-2 text-blue-950 font-INB text-sm uppercase mb-4 tracking-wider'>
                  <span className='w-7 h-7 rounded-lg bg-sky-100 text-[#0EA5E9] flex items-center justify-center'>
                    <GraduationCap size={15} />
                  </span>
                  02 • Academic Info
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  <div>
                    <label className='text-xs font-INB text-slate-600 mb-1 block'>
                      Class / Degree <span className='text-red-500'>*</span>
                    </label>
                    <select
                      name='className'
                      value={formData.className}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      disabled={!formData.university}
                    >
                      <option value=''>Select Class</option>
                      {classes.map(cl => (
                        <option key={cl.id} value={cl.id}>
                          {cl.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className='text-xs font-INB text-slate-600 mb-1 block'>
                      Semester
                    </label>
                    <select
                      name='semester'
                      value={formData.semester}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value=''>Select Semester</option>
                      {semesters.map(s => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* 03 Course Selection */}
              <div className='pt-2 border-t border-slate-100'>
                <h3 className='flex items-center gap-2 text-blue-950 font-INB text-sm uppercase mb-4 tracking-wider'>
                  <span className='w-7 h-7 rounded-lg bg-sky-100 text-[#0EA5E9] flex items-center justify-center'>
                    <Book size={15} />
                  </span>
                  03 • Course Selection
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  <div>
                    <label className='text-xs font-INB text-slate-600 mb-1 block'>
                      Category <span className='text-red-500'>*</span>
                    </label>
                    <select
                      name='category'
                      value={formData.category}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value=''>Select Category</option>
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className='text-xs font-INB text-slate-600 mb-1 block'>
                      Technology <span className='text-red-500'>*</span>
                    </label>
                    <select
                      name='technology'
                      value={formData.technology}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value=''>Select Technology</option>
                      {technologies.map(t => (
                        <option key={t.id} value={t.id}>
                          {t.technologyName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className='mt-4'>
                  <label className='text-xs font-INB text-slate-600 mb-1 block'>
                    Course Duration <span className='text-red-500'>*</span>
                  </label>
                  <select
                    name='courseId'
                    value={formData.courseId}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value=''>Select Specific Course Duration</option>
                    {courses.map(c => (
                      <option key={c.courseId} value={c.courseId}>
                        {c.courseName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 04 CV Upload */}
              <div className='pt-2 border-t border-slate-100'>
                <div className='flex flex-wrap items-center justify-between gap-2 mb-3'>
                  <h3 className='flex items-center gap-2 text-blue-950 font-INB text-sm uppercase tracking-wider'>
                    <span className='w-7 h-7 rounded-lg bg-sky-100 text-[#0EA5E9] flex items-center justify-center'>
                      <FileText size={15} />
                    </span>
                    04 • Upload CV / Resume
                  </h3>
                  <span className='text-[11px] font-semibold text-slate-400'>
                    Optional • PDF, DOC, DOCX up to 5MB
                  </span>
                </div>

                {!formData.cv ? (
                  <label className='flex flex-col sm:flex-row items-center justify-center gap-3 p-4 border-2 border-dashed border-slate-200 hover:border-sky-400 rounded-2xl cursor-pointer bg-slate-50/70 hover:bg-sky-50/40 transition-all group'>
                    <div className='w-10 h-10 rounded-xl bg-sky-100 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform'>
                      <Upload size={18} />
                    </div>
                    <div className='text-center sm:text-left'>
                      <p className='text-xs sm:text-sm font-INB text-slate-700 group-hover:text-blue-600 transition-colors'>
                        Click to browse or drag &amp; drop your CV
                      </p>
                      <p className='text-[11px] text-slate-400 mt-0.5'>
                        Supported formats: PDF, DOC, DOCX
                      </p>
                    </div>
                    <input
                      type='file'
                      name='cv'
                      id='cv'
                      accept='.pdf,.doc,.docx'
                      onChange={handleChange}
                      className='hidden'
                    />
                  </label>
                ) : (
                  <div className='flex items-center justify-between p-3.5 bg-sky-50/80 border border-sky-200 rounded-2xl'>
                    <div className='flex items-center gap-3 min-w-0'>
                      <div className='w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center flex-shrink-0'>
                        <FileText size={18} />
                      </div>
                      <div className='min-w-0'>
                        <p className='text-xs sm:text-sm font-INB text-slate-800 truncate'>
                          {formData.cv.name}
                        </p>
                        <p className='text-[11px] text-slate-500 font-medium'>
                          {(formData.cv.size / (1024 * 1024)).toFixed(2)} MB •
                          Attached
                        </p>
                      </div>
                    </div>
                    <button
                      type='button'
                      onClick={() => setFormData(f => ({ ...f, cv: null }))}
                      className='p-1.5 hover:bg-sky-200/60 text-slate-500 hover:text-red-500 rounded-lg transition-colors flex-shrink-0 ml-2 cursor-pointer'
                      title='Remove file'
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type='submit'
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#0EA5E9] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-INB py-3.5 px-8 rounded-xl transition-all shadow-lg shadow-sky-500/25 cursor-pointer text-sm sm:text-base'
              >
                PROCEED TO SUMMARY
                <ArrowRight size={18} />
              </motion.button>
            </form>
          </div>

          {/* Right 5 Columns: Filled Sticky Showcase Sidebar */}
          <div className='lg:col-span-5 space-y-5 lg:sticky lg:top-28'>
            {/* Midnight-Navy Live Fee & Animation Card */}
            <div className='rounded-3xl bg-gradient-to-br from-[#060d26] via-[#0a1742] to-[#0f2560] border border-slate-800 shadow-2xl overflow-hidden text-white p-5 sm:p-6'>
              <div className='flex items-center justify-between gap-3 mb-3'>
                <span className='inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-INB text-sky-300'>
                  <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse' />
                  LIVE ENROLLMENT PREVIEW
                </span>
                <span className='text-xs font-INB text-sky-200'>
                  85% Seats Filled
                </span>
              </div>

              <div className='h-48 sm:h-52 w-full flex items-center justify-center'>
                {animationLoaded && <LazyGlobeAnimation />}
              </div>

              <div className='mt-3 rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 p-4 space-y-2.5'>
                <div className='flex items-center justify-between text-xs sm:text-sm'>
                  <span className='text-slate-300'>Selected Track</span>
                  <span className='font-INB text-white'>
                    {selectedTechObj?.technologyName || 'Choose a technology'}
                  </span>
                </div>
                <div className='flex items-center justify-between text-xs sm:text-sm'>
                  <span className='text-slate-300'>Min. Seat Booking</span>
                  <span className='font-INB text-sky-300'>₹2,000</span>
                </div>
                <div className='flex items-center justify-between text-xs sm:text-sm'>
                  <span className='text-slate-300'>Scholarship Offer</span>
                  <span className='font-INB text-emerald-400'>
                    Save ₹2,000 in Summary
                  </span>
                </div>
                {formData.technology && (
                  <button
                    type='button'
                    onClick={handleSyllabusNavigation}
                    className='w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-white/12 hover:bg-[#0EA5E9] text-white py-2 text-xs font-INB transition cursor-pointer'
                  >
                    <Search size={14} />
                    Preview {selectedTechObj?.technologyName} Syllabus
                  </button>
                )}
              </div>
            </div>

            {/* Program Highlights & Support Card */}
            <div className='rounded-3xl bg-white border border-slate-200/90 shadow-lg shadow-slate-200/40 p-5 sm:p-6 space-y-4'>
              <h3 className='text-lg font-INB text-blue-950'>
                Why Train With Pisoft?
              </h3>
              <ul className='space-y-3 text-sm text-slate-700'>
                <li className='flex items-start gap-2.5'>
                  <CheckCircle2 className='w-4 h-4 text-[#0EA5E9] mt-0.5 shrink-0' />
                  <span>
                    Hands-on training with real-time industrial project modules
                  </span>
                </li>
                <li className='flex items-start gap-2.5'>
                  <CheckCircle2 className='w-4 h-4 text-[#0EA5E9] mt-0.5 shrink-0' />
                  <span>
                    Verified 6-month completion &amp; specialization certificate
                  </span>
                </li>
                <li className='flex items-start gap-2.5'>
                  <CheckCircle2 className='w-4 h-4 text-[#0EA5E9] mt-0.5 shrink-0' />
                  <span>
                    Direct placement preparation, mock interviews &amp; code
                    reviews
                  </span>
                </li>
              </ul>

              <div className='pt-3 border-t border-slate-100 flex items-center justify-between gap-3'>
                <div>
                  <p className='text-xs font-INB text-slate-400 uppercase'>
                    Admission Helpline
                  </p>
                  <p className='text-sm font-INB text-blue-950'>
                    +91 8288029916
                  </p>
                </div>
                <a
                  href='tel:8288029916'
                  className='inline-flex items-center gap-2 rounded-xl bg-sky-50 hover:bg-[#0EA5E9] text-[#0EA5E9] hover:text-white border border-sky-200 px-3.5 py-2 text-xs font-INB transition'
                >
                  <PhoneCall size={14} />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUMMARY MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className='fixed inset-0 z-[110] flex items-center justify-center p-4'>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className='absolute inset-0 bg-[#002147]/80 backdrop-blur-md'
            />

            <motion.div
              initial={{ scale: 0.94, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 16, opacity: 0 }}
              className='relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-gray-100 max-h-[92vh] overflow-y-auto'
            >
              <div className='bg-[#002147] p-4 sm:p-5 text-white flex justify-between items-center'>
                <h2 className='font-INB text-base sm:text-lg flex items-center gap-2'>
                  <Receipt size={18} className='text-sky-400' /> Order Summary
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className='p-1.5 hover:bg-white/10 rounded-full transition-colors cursor-pointer'
                >
                  <X size={18} className='text-gray-300' />
                </button>
              </div>

              <div className='p-5 sm:p-6'>
                {/* --- SCHOLARSHIP SECTION --- */}
                {!isCouponApplied ? (
                  <div className='mb-5 p-4 bg-gradient-to-br from-sky-50 to-white border-2 border-sky-400 border-dashed rounded-2xl relative overflow-hidden'>
                    <div className='flex items-center justify-between mb-3'>
                      <div className='flex items-center gap-2'>
                        <span className='relative flex h-3 w-3'>
                          <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75'></span>
                          <span className='relative inline-flex rounded-full h-3 w-3 bg-sky-500'></span>
                        </span>
                        <p className='text-xs font-INB text-sky-800 uppercase tracking-tight'>
                          Exclusive Scholarship
                        </p>
                      </div>
                      <div className='bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full'>
                        SAVE ₹2,000
                      </div>
                    </div>

                    <div className='bg-white border border-sky-200 rounded-xl p-3 shadow-xs mb-3'>
                      <p className='text-[10px] text-gray-600 mb-1 font-INB'>
                        USE CODE:
                      </p>
                      <div className='flex items-center justify-between'>
                        <span className='text-xl font-INB text-[#002147] tracking-widest'>
                          {getDynamicCoupon()}
                        </span>
                        <button
                          type='button'
                          onClick={() => setCoupon(getDynamicCoupon())}
                          className='text-[11px] bg-sky-100 hover:bg-sky-200 text-sky-700 px-2.5 py-1 rounded-lg font-INB cursor-pointer transition'
                        >
                          TAP TO FILL
                        </button>
                      </div>
                    </div>

                    <div className='flex gap-2'>
                      <input
                        type='text'
                        placeholder='Enter Code'
                        value={coupon}
                        onChange={e => setCoupon(e.target.value)}
                        className='flex-1 border-2 border-sky-200 rounded-xl px-3 py-2 outline-none focus:border-sky-500 text-sm uppercase font-INB'
                      />
                      <button
                        type='button'
                        onClick={handleApplyCoupon}
                        className='bg-[#002147] text-white px-4 py-2 rounded-xl font-INB text-xs hover:bg-black transition-all active:scale-95 cursor-pointer'
                      >
                        APPLY
                      </button>
                    </div>

                    <div className='mt-3 flex items-center justify-center gap-2 text-red-600 bg-red-50 py-1.5 rounded-lg border border-red-100'>
                      <Clock size={12} className='animate-pulse' />
                      <p className='text-[11px] font-bold uppercase'>
                        Valid for:{' '}
                        <span className='text-xs'>{formatTime(timeLeft)}</span>{' '}
                        mins only!
                      </p>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className='mb-4 p-4 bg-emerald-600 rounded-2xl flex items-center justify-between text-white shadow-lg'
                  >
                    <div className='flex items-center gap-3'>
                      <div className='bg-white/20 p-2 rounded-full'>
                        <PartyPopper size={20} />
                      </div>
                      <div>
                        <p className='text-[10px] font-bold opacity-85 uppercase'>
                          Scholarship Applied
                        </p>
                        <p className='text-sm font-INB'>YOU SAVED ₹2,000!</p>
                      </div>
                    </div>
                    <CheckCircle2 size={24} />
                  </motion.div>
                )}

                {/* Scarcity Progress Bar */}
                <div className='mb-4'>
                  <div className='flex justify-between items-center mb-1'>
                    <p className='text-[11px] font-INB text-gray-700 uppercase flex items-center gap-1'>
                      <Zap size={11} className='text-sky-500' /> Registration
                      Status
                    </p>
                    <p className='text-[11px] font-INB text-blue-600'>
                      85% Full
                    </p>
                  </div>
                  <div className='h-1.5 w-full bg-gray-100 rounded-full overflow-hidden'>
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: '85%' }}
                      className='h-full bg-gradient-to-r from-sky-400 to-blue-600'
                    />
                  </div>
                </div>

                <div className='space-y-2 text-sm border-b border-dashed border-gray-200 pb-3 mb-3'>
                  <div className='flex justify-between text-gray-700'>
                    <span>Registration Fee</span>
                    <span className='font-INB'>₹{registrationFee}</span>
                  </div>
                  <div className='flex justify-between text-gray-700'>
                    <span>Course Fee</span>
                    <span className='font-INB'>₹{displayCourseFee}</span>
                  </div>
                  {isCouponApplied && (
                    <div className='flex justify-between text-emerald-600 font-INB'>
                      <span>Scholarship Discount</span>
                      <span>- ₹2,000</span>
                    </div>
                  )}
                  {formData.cv && (
                    <div className='flex justify-between text-gray-700 pt-1 border-t border-dashed border-gray-100'>
                      <span className='flex items-center gap-1 text-slate-500'>
                        <FileText size={13} /> Attached CV
                      </span>
                      <span className='font-INB text-slate-700 truncate max-w-[160px]'>
                        {formData.cv.name}
                      </span>
                    </div>
                  )}
                  <div className='flex justify-between pt-2 text-[#002147] font-INB text-lg'>
                    <span>Net Total</span>
                    <span>₹{discountedTotal}</span>
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-2xl border transition-all duration-300 ${
                    userPayableAmount < 1 || userPayableAmount > discountedTotal
                      ? 'bg-red-50 border-red-200'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className='flex justify-between items-center mb-3'>
                    <span className='text-xs font-INB text-slate-500 uppercase'>
                      Custom Pay:
                    </span>
                    <div className='relative'>
                      <span className='absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs'>
                        ₹
                      </span>
                      <input
                        type='number'
                        value={userPayableAmount}
                        onChange={handleAmountChange}
                        className={`w-28 pl-6 pr-2 py-1.5 border-2 rounded-xl font-INB text-sm outline-none bg-white ${
                          userPayableAmount < 1 ||
                          userPayableAmount > discountedTotal
                            ? 'border-red-500 text-red-600'
                            : 'border-sky-400 text-blue-600'
                        }`}
                      />
                    </div>
                  </div>
                  <div className='grid grid-cols-2 gap-2'>
                    <div className='p-2 bg-white rounded-xl border border-slate-100 text-center'>
                      <p className='text-[11px] uppercase text-slate-400'>
                        Pay Now
                      </p>
                      <p
                        className={`text-sm font-INB ${
                          userPayableAmount < 1
                            ? 'text-red-500'
                            : 'text-emerald-600'
                        }`}
                      >
                        ₹{userPayableAmount}
                      </p>
                    </div>
                    <div className='p-2 bg-white rounded-xl border border-slate-100 text-center'>
                      <p className='text-[11px] uppercase text-slate-400'>
                        Remaining
                      </p>
                      <p className='text-sm font-INB text-red-500'>
                        ₹{remainingOfficeBalance}
                      </p>
                    </div>
                  </div>
                </div>

                <div className='flex flex-col gap-2.5 mt-5'>
                  <button
                    type='button'
                    disabled={
                      userPayableAmount < 1 ||
                      userPayableAmount > discountedTotal
                    }
                    onClick={handlePaymentSubmit}
                    className={`text-white py-3.5 rounded-xl font-INB text-sm flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer ${
                      userPayableAmount < 1 ||
                      userPayableAmount > discountedTotal
                        ? 'bg-gray-400'
                        : 'bg-[#002147] hover:bg-black shadow-lg shadow-blue-100'
                    }`}
                  >
                    PAY ₹{userPayableAmount} <CreditCard size={15} />
                  </button>
                  <div className='grid grid-cols-2 gap-2'>
                    <button
                      type='button'
                      onClick={handleEnquirySubmit}
                      className='text-[#002147] border border-[#002147]/20 py-2.5 rounded-xl font-INB text-xs hover:bg-slate-50 flex items-center justify-center gap-1.5 cursor-pointer'
                    >
                      <MessageSquare size={13} /> ENQUIRE ONLY
                    </button>
                    <button
                      type='button'
                      onClick={handleSyllabusNavigation}
                      className='text-blue-600 border border-sky-200 py-2.5 rounded-xl font-INB text-xs hover:bg-sky-50 flex items-center justify-center gap-1.5 cursor-pointer'
                    >
                      <Search size={13} /> SYLLABUS
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  )
}
