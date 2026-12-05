import React, { useState, useEffect, useRef } from 'react'
import {
  FiMail,
  FiPhone,
  FiUser,
  FiMessageSquare,
  FiTag,
  FiSend,
  FiCheckCircle,
  FiAlertCircle
} from 'react-icons/fi'
import { baseURl } from '../../../baseURL'
import ReCAPTCHA from 'react-google-recaptcha'

const QUICK_TOPICS = [
  'ERP Solutions',
  'Web & Mobile App',
  'Internship / Training',
  'Digital Marketing'
]

function Form() {
  const recaptchaRef = useRef(null)
  const [recaptchaToken, setRecaptchaToken] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null) // { type: 'success' | 'error', text: string }

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
    mobileNo: ''
  })

  const [contactNo1, setContactNo1] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const response = await fetch(`${baseURl}/aboutUs`)
        if (!response.ok) throw new Error('Network response was not ok')
        const data = await response.json()
        setContactNo1(data.contactNo1 || '')
        setEmail(data.email || '')
      } catch (err) {
        console.error('Failed to fetch about us data:', err)
      }
    }
    fetchAboutData()
  }, [])

  const handleRecaptchaChange = token => {
    setRecaptchaToken(token)
  }

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus(null)
    setSubmitting(true)

    const fullName = `${formData.firstName} ${formData.lastName}`.trim()

    const payload = {
      contact: {
        name: fullName,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        mobileNo: formData.mobileNo
      },
      recaptchaToken: recaptchaToken
    }

    try {
      const response = await fetch(`${baseURl}/saveContactUs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        throw new Error('Failed to send form')
      }

      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent. Our team will reach out shortly.'
      })
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: '',
        mobileNo: ''
      })
      setRecaptchaToken(null)
      if (recaptchaRef.current) {
        recaptchaRef.current.reset()
      }
    } catch (err) {
      console.error(err)
      setStatus({
        type: 'error',
        text: 'Could not submit your inquiry right now. Please verify reCAPTCHA and try again.'
      })
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full rounded-xl bg-slate-50/90 border border-slate-200/90 pl-10 pr-3.5 py-2.5 text-sm sm:text-base font-in text-blue-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition'

  return (
    <div className='rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-5 sm:p-7 lg:p-8'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100'>
        <div>
          <span className='inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-0.5 text-xs font-INB text-sky-700 mb-2'>
            DIRECT INQUIRY
          </span>
          <h2 className='text-2xl sm:text-3xl font-INB text-blue-950'>
            Get in Touch <span className='text-[#0EA5E9]'>with Us</span>
          </h2>
          <p className='text-sm text-slate-500 font-in mt-1'>
            Share your requirements and our specialists will get back within 24
            hours.
          </p>
        </div>

        {(email || contactNo1) && (
          <div className='flex flex-col gap-1.5 text-xs sm:text-sm text-slate-600 font-in'>
            {email && (
              <a
                href={`mailto:${email}`}
                className='inline-flex items-center gap-2 hover:text-[#0EA5E9] transition'
              >
                <FiMail className='text-[#0EA5E9]' />
                {email}
              </a>
            )}
            {contactNo1 && (
              <a
                href={`tel:${contactNo1}`}
                className='inline-flex items-center gap-2 hover:text-[#0EA5E9] transition'
              >
                <FiPhone className='text-[#0EA5E9]' />
                {contactNo1}
              </a>
            )}
          </div>
        )}
      </div>

      {/* Quick Topic Chips */}
      <div className='pt-4 pb-2'>
        <p className='text-xs font-INB uppercase tracking-wider text-slate-400 mb-2'>
          Quick Select Topic
        </p>
        <div className='flex flex-wrap gap-2'>
          {QUICK_TOPICS.map(topic => {
            const active = formData.subject === topic
            return (
              <button
                key={topic}
                type='button'
                onClick={() =>
                  setFormData(prev => ({
                    ...prev,
                    subject: topic
                  }))
                }
                className={`px-3 py-1.5 rounded-full text-xs font-INB transition cursor-pointer ${
                  active
                    ? 'bg-blue-950 text-white shadow-xs'
                    : 'bg-slate-100 text-blue-950 hover:bg-sky-50 border border-slate-200/80'
                }`}
              >
                {topic}
              </button>
            )
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className='mt-4 space-y-4'>
        {/* First and Last Name */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div>
            <label
              htmlFor='firstName'
              className='font-INB text-xs sm:text-sm text-blue-950 mb-1.5 block'
            >
              First Name <span className='text-red-500'>*</span>
            </label>
            <div className='relative'>
              <FiUser className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400' />
              <input
                id='firstName'
                type='text'
                name='firstName'
                placeholder='John'
                value={formData.firstName}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor='lastName'
              className='font-INB text-xs sm:text-sm text-blue-950 mb-1.5 block'
            >
              Last Name <span className='text-red-500'>*</span>
            </label>
            <div className='relative'>
              <FiUser className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400' />
              <input
                id='lastName'
                type='text'
                name='lastName'
                placeholder='Doe'
                value={formData.lastName}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Email and Contact Number */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div>
            <label
              htmlFor='email'
              className='font-INB text-xs sm:text-sm text-blue-950 mb-1.5 block'
            >
              Email Address <span className='text-red-500'>*</span>
            </label>
            <div className='relative'>
              <FiMail className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400' />
              <input
                id='email'
                type='email'
                name='email'
                placeholder='you@company.com'
                value={formData.email}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor='mobileNo'
              className='font-INB text-xs sm:text-sm text-blue-950 mb-1.5 block'
            >
              Contact Number <span className='text-red-500'>*</span>
            </label>
            <div className='relative'>
              <FiPhone className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400' />
              <input
                id='mobileNo'
                type='tel'
                name='mobileNo'
                placeholder='+91 98765 43210'
                value={formData.mobileNo}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor='subject'
            className='font-INB text-xs sm:text-sm text-blue-950 mb-1.5 block'
          >
            Subject <span className='text-red-500'>*</span>
          </label>
          <div className='relative'>
            <FiTag className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400' />
            <input
              id='subject'
              type='text'
              name='subject'
              placeholder='How can we help you?'
              value={formData.subject}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor='message'
            className='font-INB text-xs sm:text-sm text-blue-950 mb-1.5 block'
          >
            Message <span className='text-red-500'>*</span>
          </label>
          <div className='relative'>
            <FiMessageSquare className='absolute left-3.5 top-3.5 text-slate-400' />
            <textarea
              id='message'
              name='message'
              rows='4'
              placeholder='Tell us about your project, timeline, or question...'
              value={formData.message}
              onChange={handleChange}
              required
              className='w-full rounded-xl bg-slate-50/90 border border-slate-200/90 pl-10 pr-3.5 py-2.5 text-sm sm:text-base font-in text-blue-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition resize-none'
            />
          </div>
        </div>

        {/* Status Banner */}
        {status && (
          <div
            className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm font-in border ${
              status.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            {status.type === 'success' ? (
              <FiCheckCircle className='w-4 h-4 mt-0.5 shrink-0 text-emerald-600' />
            ) : (
              <FiAlertCircle className='w-4 h-4 mt-0.5 shrink-0 text-rose-600' />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <div className='pt-1 overflow-x-auto'>
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey='6Le5HMgrAAAAADHeshTHDFlC0TjGYlI_YI9bXL4L'
            onChange={handleRecaptchaChange}
          />
        </div>

        <button
          type='submit'
          disabled={submitting}
          className='w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#0EA5E9] to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-60 text-white font-INB tracking-wide py-3 px-7 rounded-xl shadow-md shadow-sky-500/20 hover:shadow-lg transition-all cursor-pointer text-sm sm:text-base'
        >
          <FiSend className='w-4 h-4' />
          {submitting ? 'Sending Message...' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}

export default Form
