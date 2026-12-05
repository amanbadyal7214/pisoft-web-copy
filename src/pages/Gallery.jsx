import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/Navbar'
import { Example } from '../components/Corn'
import { NavbarDemo } from '../components/navbar/Navbar2'
import AuthFloatingButtons from '../components/AuthFloatingButtons'
import Footer from '../components/Footer'
import BlurText from '../components/BlurText'
import ScrollButtons from '../components/TopBottomButtons'
import SocialLinks from '../components/SocialLinks'
import { baseURl } from '../../baseURL'
import { Helmet } from 'react-helmet'
import {
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  FolderHeart,
  Layers,
  Play,
  Sparkles,
  X
} from 'lucide-react'

function PhotoThumb({ src, alt, index, isFeatured, onClick }) {
  return (
    <motion.button
      type='button'
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.35) }}
      onClick={() => onClick(index)}
      className={`group relative overflow-hidden rounded-2xl bg-slate-100 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 cursor-pointer text-left ${
        isFeatured
          ? 'sm:col-span-2 sm:row-span-2 h-56 sm:h-[432px] lg:h-[464px]'
          : 'h-52 sm:h-[208px] lg:h-[224px]'
      }`}
    >
      <img
        src={src}
        alt={alt}
        width='1024'
        height='768'
        className='w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105'
        loading='lazy'
      />

      {/* Subtle vignette + hover overlay */}
      <div className='absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4'>
        <div className='flex items-center justify-between'>
          <span className='inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-1 text-xs font-INB text-blue-950 shadow-xs'>
            <Camera className='w-3.5 h-3.5 text-[#0EA5E9]' />
            #{String(index + 1).padStart(2, '0')}
          </span>
          <span className='w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-blue-950 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform'>
            <Expand className='w-4 h-4' />
          </span>
        </div>

        <div className='text-white'>
          <p className='text-xs uppercase tracking-wider text-sky-300 font-INB'>
            Click to view fullscreen
          </p>
        </div>
      </div>
    </motion.button>
  )
}

export default function Gallery() {
  const [galleryData, setGalleryData] = useState({})
  const [loading, setLoading] = useState(true)
  const [selectedYear, setSelectedYear] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [photosByDate, setPhotosByDate] = useState([])
  const [modalIndex, setModalIndex] = useState(null)
  const [modalInfo, setModalInfo] = useState({ title: '', description: '' })

  // Fetch & organize gallery data, and auto-select the newest album so page opens rich with photos
  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await fetch(`${baseURl}/gallery`)
        const arr = await res.json()
        const grouped = {}

        if (Array.isArray(arr)) {
          arr.forEach(item => {
            const yr = item.financialYear?.name
            const ev = item.eventType?.leadGeneratedFrom
            const date = item.name
            const photo = `${baseURl}/gallery-resources/galleries/${item.id}`
            const desc = item.description || item.eventType?.description || ''

            if (!yr || !ev || !date) return

            grouped[yr] = grouped[yr] || {}
            grouped[yr][ev] = grouped[yr][ev] || {}
            grouped[yr][ev][date] = grouped[yr][ev][date] || {
              photos: [],
              description: desc
            }
            grouped[yr][ev][date].photos.push(photo)
          })
        }

        const sortedYears = Object.keys(grouped).sort((a, b) =>
          b.localeCompare(a, undefined, { numeric: true })
        )
        const sortedData = sortedYears.reduce((acc, yr) => {
          acc[yr] = grouped[yr]
          return acc
        }, {})

        if (!active) return
        setGalleryData(sortedData)

        // Auto-select latest year -> first event -> first album date
        if (sortedYears.length > 0) {
          const firstYr = sortedYears[0]
          const events = Object.keys(sortedData[firstYr] || {})
          setSelectedYear(firstYr)
          if (events.length > 0) {
            const firstEv = events[0]
            setSelectedEvent(firstEv)
            const dates = Object.entries(sortedData[firstYr][firstEv] || {})
            if (dates.length > 0) {
              const [firstDt, firstPayload] = dates[0]
              setSelectedDate(firstDt)
              setPhotosByDate(firstPayload?.photos || [])
              setModalInfo({
                title: firstDt,
                description: firstPayload?.description || ''
              })
            }
          }
        }
      } catch (error) {
        console.error('Error fetching gallery data:', error)
      } finally {
        if (active) setLoading(false)
      }
    })()

    return () => {
      active = false
    }
  }, [])

  // Aggregate live archive metrics
  const stats = useMemo(() => {
    const years = Object.keys(galleryData)
    let eventCount = 0
    let photoCount = 0
    years.forEach(yr => {
      const evs = Object.values(galleryData[yr] || {})
      eventCount += evs.length
      evs.forEach(datesObj => {
        Object.values(datesObj || {}).forEach(d => {
          photoCount += d.photos?.length || 0
        })
      })
    })
    return {
      yearsCount: years.length,
      eventCount,
      photoCount
    }
  }, [galleryData])

  const handleSelectYear = yr => {
    setSelectedYear(yr)
    const events = Object.keys(galleryData[yr] || {})
    if (events.length > 0) {
      const firstEv = events[0]
      setSelectedEvent(firstEv)
      const dates = Object.entries(galleryData[yr][firstEv] || {})
      if (dates.length > 0) {
        const [dt, payload] = dates[0]
        setSelectedDate(dt)
        setPhotosByDate(payload?.photos || [])
        setModalInfo({ title: dt, description: payload?.description || '' })
        return
      }
    }
    setSelectedEvent(null)
    setSelectedDate(null)
    setPhotosByDate([])
    setModalInfo({ title: '', description: '' })
  }

  const handleSelectEvent = ev => {
    setSelectedEvent(ev)
    const dates = Object.entries(galleryData[selectedYear]?.[ev] || {})
    if (dates.length > 0) {
      const [dt, payload] = dates[0]
      setSelectedDate(dt)
      setPhotosByDate(payload?.photos || [])
      setModalInfo({ title: dt, description: payload?.description || '' })
    } else {
      setSelectedDate(null)
      setPhotosByDate([])
      setModalInfo({ title: '', description: '' })
    }
  }

  const handleNextPhoto = useCallback(() => {
    setModalIndex(prev =>
      prev === null || photosByDate.length === 0
        ? null
        : (prev + 1) % photosByDate.length
    )
  }, [photosByDate.length])

  const handlePrevPhoto = useCallback(() => {
    setModalIndex(prev =>
      prev === null || photosByDate.length === 0
        ? null
        : (prev - 1 + photosByDate.length) % photosByDate.length
    )
  }, [photosByDate.length])

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (modalIndex === null) return
    const onKeyDown = e => {
      if (e.key === 'Escape') setModalIndex(null)
      if (e.key === 'ArrowRight') handleNextPhoto()
      if (e.key === 'ArrowLeft') handlePrevPhoto()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modalIndex, handleNextPhoto, handlePrevPhoto])

  const currentModalPhoto =
    modalIndex !== null && photosByDate[modalIndex]
      ? photosByDate[modalIndex]
      : null

  return (
    <div className='w-full overflow-x-clip bg-gradient-to-b from-slate-50 via-white to-sky-50/40 text-blue-950'>
      <Helmet>
        <title>Photo Gallery - Memorable Moments | Pisoft Informatics</title>
        <meta
          name='description'
          content="Browse Pisoft Informatics' photo gallery featuring memorable moments, company events, team activities, and milestones organized by year and event type. Relive our journey through vivid images and detailed event descriptions."
        />
        <meta
          name='keywords'
          content='photo gallery, company events photos, memorable moments, event photos by year, Pisoft Informatics gallery, corporate event pictures, team activities photos, company milestones photos'
        />
        <meta
          property='og:url'
          content='https://Pisoftinformatics.com/OurGallery'
        />
        <link
          rel='canonical'
          href='https://Pisoftinformatics.com/OurGallery'
        />
      </Helmet>

      <SocialLinks className='hidden lg:block' />

      {/* === Top Bar === */}
      <div className='fixed top-0 left-0 w-full pt-2 px-4 xl:px-8 z-50 hidden lg:block'>
        <motion.div
          initial={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: -30, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AuthFloatingButtons />
        </motion.div>

        <div className='flex items-center justify-end lg:justify-end xl:justify-center px-2 py-1'>
          <Navbar className='hidden lg:block' />
          <NavbarDemo />
        </div>
      </div>

      <div className='fixed left-1 -top-2 z-50000 lg:hidden'>
        <Navbar />
      </div>
      <div className='fixed top-4 right-4 z-50 max-w-[90%] sm:max-w-none lg:hidden'>
        <Example />
      </div>
      <div className='block lg:hidden'>
        <AuthFloatingButtons />
      </div>

      <div>
        <ScrollButtons />
      </div>

      {/* === Editorial Hero Spotlight === */}
      <section className='relative pt-24 sm:pt-28 lg:pt-32 xl:pt-36 pb-5 lg:pb-6 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20'>
        {/* Soft background ambient blobs */}
        <div className='pointer-events-none absolute inset-x-0 top-0 h-[360px] overflow-hidden -z-0'>
          <div className='absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-sky-200/35 blur-3xl' />
          <div className='absolute top-8 right-1/5 w-72 h-72 rounded-full bg-indigo-200/30 blur-3xl' />
        </div>

        <div className='relative z-10 max-w-[1600px] 2xl:max-w-[1760px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-10 items-center'>
          {/* Left Hero Copy + Live Stats */}
          <div className='lg:col-span-6 text-left space-y-3.5'>
            <div className='inline-flex items-center gap-2 rounded-full bg-sky-100/90 border border-sky-200 px-3.5 py-1 text-xs font-INB text-sky-700'>
              <Sparkles className='w-3.5 h-3.5 text-[#0EA5E9]' />
              LIFE AT PISOFT • VISUAL ARCHIVE
            </div>

            <h1 className='font-INB text-3xl sm:text-4xl lg:text-5xl text-blue-950 leading-[1.12]'>
              <BlurText
                text='Some Memorable Moments'
                delay={140}
                animateBy='words'
                direction='top'
                className='text-left'
              />
            </h1>

            <p className='font-in text-sm sm:text-base xl:text-lg text-slate-600 leading-relaxed max-w-xl'>
              Relive our celebrations, tech workshops, industrial visits, and
              team milestones—curated year by year into an interactive visual
              chronicle.
            </p>

            {/* Live Archive Counters */}
            <div className='grid grid-cols-3 gap-2.5 pt-1 max-w-md'>
              <div className='rounded-xl bg-white/90 border border-slate-200/80 p-3 shadow-2xs'>
                <div className='flex items-center gap-1.5 text-[11px] font-INB text-slate-500 uppercase tracking-wider'>
                  <Calendar className='w-3.5 h-3.5 text-[#0EA5E9]' />
                  Years
                </div>
                <div className='mt-0.5 text-xl sm:text-2xl font-INB text-blue-950'>
                  {stats.yearsCount || '—'}
                </div>
              </div>

              <div className='rounded-xl bg-white/90 border border-slate-200/80 p-3 shadow-2xs'>
                <div className='flex items-center gap-1.5 text-[11px] font-INB text-slate-500 uppercase tracking-wider'>
                  <Layers className='w-3.5 h-3.5 text-[#0EA5E9]' />
                  Categories
                </div>
                <div className='mt-0.5 text-xl sm:text-2xl font-INB text-blue-950'>
                  {stats.eventCount || '—'}
                </div>
              </div>

              <div className='rounded-xl bg-white/90 border border-slate-200/80 p-3 shadow-2xs'>
                <div className='flex items-center gap-1.5 text-[11px] font-INB text-slate-500 uppercase tracking-wider'>
                  <Camera className='w-3.5 h-3.5 text-[#0EA5E9]' />
                  Moments
                </div>
                <div className='mt-0.5 text-xl sm:text-2xl font-INB text-[#0EA5E9]'>
                  {stats.photoCount || '—'}
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Featured Showcase */}
          <div className='lg:col-span-6'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className='relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl shadow-sky-900/10 bg-slate-900 group h-56 sm:h-68 lg:h-76 xl:h-80'
            >
              <img
                src='/scroll7.webp'
                alt='Pisoft Informatics Memorable Moments'
                className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent' />

              {/* Floating Bottom Caption Bar */}
              <div className='absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-wrap items-end justify-between gap-3'>
                <div className='text-left'>
                  <span className='inline-flex items-center gap-1.5 rounded-full bg-[#0EA5E9] px-2.5 py-0.5 text-[11px] font-INB text-white mb-1.5'>
                    <FolderHeart className='w-3 h-3' />
                    Featured Showcase
                  </span>
                  <h2 className='text-base sm:text-xl font-INB text-white'>
                    Culture, Innovation &amp; Teamwork
                  </h2>
                </div>

                {photosByDate.length > 0 && (
                  <button
                    type='button'
                    onClick={() => setModalIndex(0)}
                    className='inline-flex items-center gap-1.5 rounded-full bg-white text-blue-950 hover:bg-sky-50 px-3.5 py-1.5 text-xs sm:text-sm font-INB shadow-lg transition cursor-pointer'
                  >
                    <Play className='w-3.5 h-3.5 fill-current text-[#0EA5E9]' />
                    Launch Slideshow
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === Interactive Archive Explorer === */}
      <section className='px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 pb-10 lg:pb-12'>
        <div className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto'>
          {/* Compact Filter Dock */}
          <div className='rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-md shadow-slate-200/40 p-4 sm:p-5 mb-5'>
            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-slate-100'>
              <div className='text-left flex flex-wrap items-baseline gap-x-3 gap-y-1'>
                <h2 className='text-lg sm:text-xl font-INB text-blue-950'>
                  Journey Through the Years
                </h2>
                <span className='text-xs sm:text-sm font-in text-slate-500'>
                  Filter by year, event &amp; album
                </span>
              </div>
              {selectedYear && selectedEvent && selectedDate && (
                <div className='inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-slate-100 px-3 py-1 text-xs font-INB text-blue-950'>
                  <span className='w-2 h-2 rounded-full bg-[#0EA5E9]' />
                  {selectedYear} / {selectedEvent} / {selectedDate}
                </div>
              )}
            </div>

            <div className='pt-3.5 grid grid-cols-1 lg:grid-cols-12 gap-4'>
              {/* Step 1: Year Selector */}
              <div className='lg:col-span-3'>
                <div className='text-left text-[11px] font-INB uppercase tracking-wider text-slate-400 mb-2'>
                  01 • Year
                </div>
                <div className='flex flex-wrap gap-2'>
                  {Object.keys(galleryData).map(yr => {
                    const isActive = selectedYear === yr
                    return (
                      <motion.button
                        key={yr}
                        type='button'
                        onClick={() => handleSelectYear(yr)}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-INB transition-all cursor-pointer ${
                          isActive
                            ? 'bg-blue-950 text-white shadow-sm'
                            : 'bg-slate-100 text-blue-950 hover:bg-sky-50 border border-slate-200'
                        }`}
                      >
                        {yr}
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              {/* Step 2: Event Selector */}
              {selectedYear && (
                <div className='lg:col-span-4'>
                  <div className='text-left text-[11px] font-INB uppercase tracking-wider text-slate-400 mb-2'>
                    02 • Event Type
                  </div>
                  <div className='flex flex-wrap gap-2'>
                    {Object.keys(galleryData[selectedYear] || {}).map(ev => {
                      const isActive = selectedEvent === ev
                      return (
                        <motion.button
                          key={ev}
                          type='button'
                          onClick={() => handleSelectEvent(ev)}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-INB transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#0EA5E9] text-white shadow-sm'
                              : 'bg-white text-blue-950 border border-slate-200 hover:border-sky-300 hover:bg-sky-50/70'
                          }`}
                        >
                          {ev}
                        </motion.button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Album / Date Selector */}
              {selectedYear && selectedEvent && (
                <div className='lg:col-span-5'>
                  <div className='text-left text-[11px] font-INB uppercase tracking-wider text-slate-400 mb-2'>
                    03 • Album
                  </div>
                  <div className='flex flex-wrap gap-2'>
                    {Object.entries(
                      galleryData[selectedYear]?.[selectedEvent] || {}
                    ).map(([dt, { photos, description }]) => {
                      const isActive = selectedDate === dt
                      return (
                        <motion.button
                          key={dt}
                          type='button'
                          onClick={() => {
                            setSelectedDate(dt)
                            setPhotosByDate(photos || [])
                            setModalInfo({
                              title: dt,
                              description: description || ''
                            })
                          }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-INB transition-all cursor-pointer ${
                            isActive
                              ? 'bg-slate-900 text-white shadow-sm'
                              : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-950/30 hover:bg-white'
                          }`}
                        >
                          <span>{dt}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : 'bg-slate-200/80 text-slate-700'
                            }`}
                          >
                            {photos.length}
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* === Album Stage === */}
          {loading ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className={`rounded-2xl bg-slate-200/70 animate-pulse ${
                    i === 0 ? 'sm:col-span-2 sm:row-span-2 h-[432px]' : 'h-52'
                  }`}
                />
              ))}
            </div>
          ) : selectedDate && photosByDate.length > 0 ? (
            <div className='rounded-3xl bg-white border border-slate-200/90 shadow-lg shadow-slate-200/40 overflow-hidden'>
              {/* Album Header Banner */}
              <div className='p-5 sm:p-6 bg-gradient-to-r from-[#091642] via-[#0d2260] to-[#0f3460] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
                <div className='text-left max-w-3xl'>
                  <div className='flex flex-wrap items-center gap-2 mb-1.5'>
                    <span className='rounded-full bg-sky-400/20 border border-sky-300/30 px-2.5 py-0.5 text-xs font-INB text-sky-200'>
                      {selectedYear}
                    </span>
                    <span className='rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-INB text-slate-200'>
                      {selectedEvent}
                    </span>
                    <span className='rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-INB text-slate-200'>
                      {photosByDate.length} Photos
                    </span>
                  </div>
                  <h3 className='text-xl sm:text-2xl font-INB text-white'>
                    {modalInfo?.title || selectedDate}
                  </h3>
                  <p className='mt-1 text-sm font-in text-slate-200/90 leading-relaxed'>
                    {modalInfo?.description ||
                      'Capturing memorable moments and milestones at Pisoft Informatics.'}
                  </p>
                </div>

                <button
                  type='button'
                  onClick={() => setModalIndex(0)}
                  className='inline-flex items-center gap-2 self-start lg:self-center rounded-xl bg-[#0EA5E9] hover:bg-sky-400 text-white px-4 py-2.5 text-sm font-INB shadow-lg transition cursor-pointer shrink-0'
                >
                  <Play className='w-4 h-4 fill-current' />
                  Open Cinema View
                </button>
              </div>

              {/* Bento Photo Grid */}
              <div className='p-4 sm:p-5 lg:p-6'>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 lg:gap-4'>
                  {photosByDate.map((src, idx) => (
                    <PhotoThumb
                      key={`${selectedDate}-${idx}`}
                      src={src}
                      alt={`${modalInfo?.title || 'Gallery'} - Photo ${idx + 1}`}
                      index={idx}
                      isFeatured={idx === 0 && photosByDate.length >= 4}
                      onClick={clickedIdx => setModalIndex(clickedIdx)}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className='rounded-3xl bg-white border border-slate-200 p-12 text-center shadow-sm'>
              <Camera className='w-10 h-10 text-slate-400 mx-auto mb-3' />
              <p className='font-INB text-lg text-blue-950'>
                No gallery albums found yet
              </p>
              <p className='font-in text-sm text-slate-500 mt-1'>
                Select a year and event above once albums are available.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* === Cinema Lightbox Modal === */}
      <AnimatePresence>
        {currentModalPhoto && (
          <motion.div
            className='fixed inset-0 bg-slate-950/92 backdrop-blur-xl z-50 flex flex-col justify-between p-4 sm:p-6 lg:p-8'
            onClick={() => setModalIndex(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Top Bar */}
            <div
              className='max-w-7xl w-full mx-auto flex items-center justify-between text-white'
              onClick={e => e.stopPropagation()}
            >
              <div className='text-left'>
                <p className='text-xs uppercase tracking-wider text-sky-400 font-INB'>
                  {selectedYear} • {selectedEvent}
                </p>
                <h4 className='text-base sm:text-xl font-INB'>
                  {modalInfo?.title || selectedDate}{' '}
                  <span className='text-slate-400 font-in text-sm ml-2'>
                    ({modalIndex + 1} / {photosByDate.length})
                  </span>
                </h4>
              </div>

              <button
                type='button'
                onClick={() => setModalIndex(null)}
                className='w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer'
                aria-label='Close lightbox'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            {/* Center Image Stage */}
            <div
              className='relative flex-1 flex items-center justify-center max-w-7xl w-full mx-auto my-4'
              onClick={e => e.stopPropagation()}
            >
              {photosByDate.length > 1 && (
                <button
                  type='button'
                  onClick={handlePrevPhoto}
                  className='absolute left-1 sm:left-3 z-10 w-11 h-11 rounded-full bg-slate-900/75 hover:bg-[#0EA5E9] text-white border border-white/15 flex items-center justify-center transition cursor-pointer shadow-lg'
                  aria-label='Previous photo'
                >
                  <ChevronLeft className='w-6 h-6' />
                </button>
              )}

              <motion.img
                key={currentModalPhoto}
                src={currentModalPhoto}
                alt={`${modalInfo?.title || 'Gallery'} ${modalIndex + 1}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className='max-h-[68vh] sm:max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/10'
              />

              {photosByDate.length > 1 && (
                <button
                  type='button'
                  onClick={handleNextPhoto}
                  className='absolute right-1 sm:right-3 z-10 w-11 h-11 rounded-full bg-slate-900/75 hover:bg-[#0EA5E9] text-white border border-white/15 flex items-center justify-center transition cursor-pointer shadow-lg'
                  aria-label='Next photo'
                >
                  <ChevronRight className='w-6 h-6' />
                </button>
              )}
            </div>

            {/* Bottom Thumbnail Filmstrip */}
            {photosByDate.length > 1 && (
              <div
                className='max-w-5xl w-full mx-auto flex items-center gap-2.5 overflow-x-auto pb-1 justify-start sm:justify-center'
                onClick={e => e.stopPropagation()}
              >
                {photosByDate.map((thumbSrc, idx) => (
                  <button
                    key={idx}
                    type='button'
                    onClick={() => setModalIndex(idx)}
                    className={`relative shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden border-2 transition cursor-pointer ${
                      modalIndex === idx
                        ? 'border-[#0EA5E9] scale-105 opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={thumbSrc}
                      alt={`Thumbnail ${idx + 1}`}
                      className='w-full h-full object-cover'
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  )
}
