import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthFloatingButtons from '../components/AuthFloatingButtons';
import Navbar from '../components/Navbar';
import { Example } from '../components/Corn';
import { AnimatePresence, motion } from 'framer-motion';
import Footer from '../components/Footer';
import { NavbarDemo } from '../components/navbar/Navbar2';
import ScrollButtons from '../components/TopBottomButtons';
import SocialLinks from '../components/SocialLinks';
import { baseURl } from '../../baseURL';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { FaUser, FaCalendarAlt, FaClock, FaSearch, FaArrowRight } from 'react-icons/fa';
import { FaAngleRight, FaAngleDown } from 'react-icons/fa6';
import { Helmet } from 'react-helmet';

function Blogs() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCat, setActiveCat] = useState(null);
  const [selectedFilterCat, setSelectedFilterCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryPage, setCategoryPage] = useState(0);
  const categoriesPerPage = 7;

  const API_URL = `${baseURl}/blogs`;

  // Function to create a URL-friendly slug
  const createSlug = (name) => {
    return name
      ?.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
  };

  // Handler to navigate to the dedicated blog page
  const handleBlogClick = (blog) => {
    const technologySlug = createSlug(blog.blogTechnology?.technologyName || 'uncategorized');
    const blogId = blog.id;
    navigate(`/blogs/${technologySlug}/${blogId}`);
  };

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('Failed to fetch blogs');
        setBlogs(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, [API_URL]);

  const latestBlogs = useMemo(
    () =>
      blogs
        .slice()
        .sort((a, b) => new Date(b.blogDate) - new Date(a.blogDate))
        .slice(0, 3),
    [blogs]
  );

  const trendingBlogs = useMemo(
    () =>
      blogs
        .slice()
        .sort(
          (a, b) => (b.blogComments?.length || 0) - (a.blogComments?.length || 0)
        )
        .slice(0, 5),
    [blogs]
  );

  const todayHighlights = useMemo(() => {
    const shuffled = [...blogs].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 6);
  }, [blogs]);

  const recentTwo = useMemo(
    () =>
      blogs
        .slice()
        .sort((a, b) => new Date(b.blogDate) - new Date(a.blogDate))
        .slice(0, 2),
    [blogs]
  );

  const categories = useMemo(
    () => [
      ...new Set(
        blogs.map((b) => b.blogTechnology?.technologyName || 'Uncategorized')
      ),
    ],
    [blogs]
  );

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogs.filter((b) => {
      const cat = b.blogTechnology?.technologyName || 'Uncategorized';
      const matchesCat =
        selectedFilterCat === 'All' || cat === selectedFilterCat;
      const matchesQuery =
        !q ||
        b.name?.toLowerCase().includes(q) ||
        b.authorName?.toLowerCase().includes(q) ||
        cat.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [blogs, selectedFilterCat, searchQuery]);

  const isFiltering = selectedFilterCat !== 'All' || searchQuery.trim() !== '';

  const paginatedCategories = categories.slice(
    categoryPage * categoriesPerPage,
    (categoryPage + 1) * categoriesPerPage
  );

  if (loading)
    return (
      <div className='fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-95'>
        <DotLottieReact
          src='https://lottie.host/4ce43db8-2aa2-4617-96f0-aad2bb51dc7b/0FITZztajf.lottie'
          loop
          autoplay
          className='h-20 w-20'
        />
      </div>
    );
  if (error) return <p className='p-8 text-center text-red-600'>{error}</p>;

  return (
    <>
      <Helmet>
        <title>Tech Blogs | Software, AI, ERP, and IT Insights by Pisoft Informatics</title>
        <meta
          name="description"
          content="Read Pisoft Informatics' expert tech blogs on software development, AI, cybersecurity, and ERP solutions. Get key services and insights into how we are loading the future of IT."
        />
        <meta
          name="keywords"
          content="AI/ML blog, software development blogs, audio redaction, data compliance, IT security, AI in software, tech innovation, IT consulting insights, cloud computing, latest technology trends, services, loading, pisoft, software, solutions, erp, informatics, how"
        />
        <meta property="og:url" content="https://Pisoftinformatics.com/Blogs" />
        <link rel="canonical" href="https://Pisoftinformatics.com/Blogs" />
      </Helmet>

      <main className='w-full overflow-x-clip text-blue-950 font-IN bg-gradient-to-b from-slate-50/70 via-white to-slate-50/60'>
        {/* Social + Nav components */}
        <SocialLinks className='hidden lg:block' />
        <div className='fixed top-0 left-0 w-full pt-2 px-4 xl:px-8 z-50 hidden lg:block'>
          <motion.div
            initial={{ opacity: 1, y: 0, x: 0 }}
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
        <div className='fixed top-4 right-4 z-50 max-w-[90%] sm:max-w-none lg:hidden'>
          <Example />
        </div>
        <div className='block lg:hidden'>
          <AuthFloatingButtons />
        </div>
        <ScrollButtons />

        {/* Banner */}
        <section className='relative lg:mt-35 w-full h-[250px] md:h-[300px] lg:h-[55vh] overflow-hidden'>
          <img
            src='/BlogBanner.webp'
            alt='Descriptive title of the blog post'
            width="1400"
            height="787"
            className='w-full h-full object-cover'
            loading="lazy"
          />
          <div className='absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center px-4'>
            <div className='text-3xl md:text-5xl font-INB text-white mb-2'>
              <h1>Our Blogs</h1>
            </div>
            <p className='text-white text-sm md:text-lg lg:text-xl max-w-xl font-in'>
              Explore news, insights, and technical guides on audio redaction and
              compliance.
            </p>
          </div>
        </section>

        {/* === SEARCH & CATEGORY FILTER BAR === */}
        <section className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 pt-8 pb-2'>
          <div className='rounded-2xl bg-white border border-slate-200/90 shadow-sm p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
            <div className='relative w-full lg:max-w-md'>
              <FaSearch className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm' />
              <input
                type='text'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search articles by title, topic, or author...'
                className='w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#0EA5E9] focus:bg-white focus:outline-none text-sm sm:text-base font-in text-blue-950 transition'
              />
            </div>

            <div className='flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0'>
              {['All', ...categories].map((cat) => {
                const active = selectedFilterCat === cat;
                return (
                  <button
                    key={cat}
                    type='button'
                    onClick={() => setSelectedFilterCat(cat)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-INB transition cursor-pointer ${
                      active
                        ? 'bg-blue-950 text-white shadow-sm'
                        : 'bg-slate-100 text-blue-950 hover:bg-sky-50 border border-slate-200/80'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {isFiltering ? (
          <section className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 py-8 lg:py-10'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-2xl md:text-3xl font-INB text-blue-950'>
                {selectedFilterCat === 'All' ? 'Search Results' : selectedFilterCat}{' '}
                <span className='text-base font-in text-slate-500 ml-1'>
                  ({filteredBlogs.length} {filteredBlogs.length === 1 ? 'article' : 'articles'})
                </span>
              </h2>
              <button
                type='button'
                onClick={() => {
                  setSelectedFilterCat('All');
                  setSearchQuery('');
                }}
                className='text-sm font-INB text-[#0EA5E9] hover:underline cursor-pointer'
              >
                Clear filters
              </button>
            </div>

            {filteredBlogs.length === 0 ? (
              <div className='rounded-2xl bg-white border border-slate-200 p-10 text-center'>
                <p className='font-INB text-lg text-blue-950'>No matching articles found</p>
                <p className='font-in text-sm text-slate-500 mt-1'>
                  Try a different keyword or select another category.
                </p>
              </div>
            ) : (
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
                {filteredBlogs.map((post) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className='group flex flex-col bg-white border border-slate-200/90 hover:border-sky-300 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer'
                    onClick={() => handleBlogClick(post)}
                  >
                    <div className='h-44 w-full overflow-hidden bg-slate-100'>
                      <img
                        src={`data:${post.imageType};base64,${post.blogPhoto}`}
                        alt={post.name}
                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                        loading='lazy'
                      />
                    </div>
                    <div className='p-4 flex-1 flex flex-col justify-between gap-3'>
                      <div>
                        <span className='inline-block rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[11px] font-INB text-sky-700 mb-2'>
                          {post.blogTechnology?.technologyName || 'Uncategorized'}
                        </span>
                        <h3 className='font-INB text-base sm:text-lg text-blue-950 line-clamp-2 group-hover:text-[#0EA5E9] transition-colors'>
                          {post.name}
                        </h3>
                      </div>
                      <div className='text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100'>
                        <span className='flex items-center gap-1.5'>
                          <FaUser className='text-[#0EA5E9]' /> {post.authorName}
                        </span>
                        <span className='flex items-center gap-1.5'>
                          <FaCalendarAlt className='text-[#0EA5E9]' /> {post.blogDate}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* === FEATURED POSTS + TRENDING === */}
            <section className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10'>
              {/* Featured Posts */}
              <div className='lg:col-span-8'>
                <div className='flex items-center justify-between mb-5'>
                  <h2 className='text-2xl md:text-3xl font-INB text-blue-950 border-b-2 border-[#0EA5E9] pb-1'>
                    Featured Blogs
                  </h2>
                </div>

                {/* Main Featured Post */}
                {latestBlogs.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className='group flex flex-col md:flex-row gap-5 mb-6 bg-white border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-xl p-4 sm:p-5 rounded-2xl cursor-pointer transition-all duration-300'
                    onClick={() => handleBlogClick(latestBlogs[0])}
                  >
                    <div className='w-full md:w-1/2 h-56 sm:h-64 md:h-auto min-h-[220px] rounded-xl overflow-hidden bg-slate-100 shrink-0'>
                      <img
                        src={`data:${latestBlogs[0].imageType};base64,${latestBlogs[0].blogPhoto}`}
                        alt={latestBlogs[0].name}
                        width='600'
                        height='400'
                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                        loading='eager'
                      />
                    </div>
                    <div className='flex flex-col justify-between gap-4 py-1'>
                      <div>
                        <span className='inline-flex items-center rounded-full bg-sky-50 border border-sky-200 px-3 py-0.5 text-xs font-INB text-sky-700 mb-2.5'>
                          {latestBlogs[0].blogTechnology?.technologyName || 'Featured'}
                        </span>
                        <h3 className='text-xl sm:text-2xl font-INB text-blue-950 mb-2.5 group-hover:text-[#0EA5E9] transition-colors'>
                          {latestBlogs[0].name}
                        </h3>
                        <p className='text-slate-600 text-sm sm:text-base font-in leading-relaxed mb-4'>
                          {latestBlogs[0].content
                            ?.replace(/<[^>]+>/g, '')
                            .slice(0, 140)}
                          ...
                        </p>
                        <div className='text-xs sm:text-sm text-slate-600 flex items-center gap-4 flex-wrap'>
                          <span className='flex items-center gap-1.5'>
                            <FaUser className='text-[#0EA5E9]' /> {latestBlogs[0].authorName}
                          </span>
                          <span className='flex items-center gap-1.5'>
                            <FaCalendarAlt className='text-[#0EA5E9]' /> {latestBlogs[0].blogDate}
                          </span>
                          <span className='flex items-center gap-1.5'>
                            <FaClock className='text-[#0EA5E9]' /> 6 min read
                          </span>
                        </div>
                      </div>
                      <button
                        type='button'
                        className='inline-flex items-center gap-2 bg-blue-950 text-white py-2.5 px-4 rounded-xl hover:bg-[#0EA5E9] transition-colors text-sm font-INB w-fit cursor-pointer'
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBlogClick(latestBlogs[0]);
                        }}
                      >
                        Read Article
                        <FaArrowRight className='text-xs' />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Other Featured Posts */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                  {latestBlogs.slice(1).map((post, index) => (
                    <motion.div
                      key={post.id || index}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.08 }}
                      className='group flex flex-col sm:flex-row gap-4 bg-white border border-slate-200/90 hover:border-sky-300 shadow-xs hover:shadow-lg rounded-2xl p-4 transition-all duration-300 cursor-pointer'
                      onClick={() => handleBlogClick(post)}
                    >
                      <div className='w-full sm:w-28 h-40 sm:h-28 rounded-xl overflow-hidden bg-slate-100 shrink-0'>
                        <img
                          src={`data:${post.imageType};base64,${post.blogPhoto}`}
                          alt={post.name}
                          width='120'
                          height='120'
                          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                          loading='lazy'
                        />
                      </div>
                      <div className='flex flex-col justify-between gap-2 flex-1'>
                        <div>
                          <span className='inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-INB text-blue-950 mb-1.5'>
                            {post.blogTechnology?.technologyName || 'Tech'}
                          </span>
                          <h4 className='font-INB text-base sm:text-lg text-blue-950 leading-snug group-hover:text-[#0EA5E9] transition-colors line-clamp-2'>
                            {post.name}
                          </h4>
                          <div className='text-xs text-slate-500 flex items-center gap-3 mt-2 flex-wrap'>
                            <span className='flex items-center gap-1'>
                              <FaUser className='text-[#0EA5E9]' /> {post.authorName}
                            </span>
                            <span className='flex items-center gap-1'>
                              <FaCalendarAlt className='text-[#0EA5E9]' /> {post.blogDate}
                            </span>
                          </div>
                        </div>
                        <button
                          type='button'
                          className='inline-flex items-center gap-1.5 text-xs font-INB text-[#0EA5E9] hover:text-blue-950 transition-colors w-fit cursor-pointer'
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBlogClick(post);
                          }}
                        >
                          Read More <FaArrowRight className='text-[10px]' />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Trending Posts Sidebar */}
              <div className='lg:col-span-4'>
                <div className='flex items-center justify-between mb-5'>
                  <h2 className='text-2xl md:text-3xl font-INB text-blue-950 border-b-2 border-[#0EA5E9] pb-1'>
                    Trending
                  </h2>
                </div>
                <ol className='divide-y divide-slate-100 bg-white border border-slate-200/90 shadow-sm rounded-2xl p-4 sm:p-5'>
                  {trendingBlogs.map((blog, index) => (
                    <li
                      key={blog.id || index}
                      onClick={() => handleBlogClick(blog)}
                      className='group flex gap-4 items-start py-3.5 first:pt-1 last:pb-1 cursor-pointer'
                    >
                      <span className='flex-shrink-0 w-9 h-9 rounded-xl bg-sky-50 border border-sky-200/80 text-sm font-INB text-[#0EA5E9] flex items-center justify-center group-hover:bg-blue-950 group-hover:text-white group-hover:border-blue-950 transition-colors'>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className='min-w-0'>
                        <p className='font-INB text-sm sm:text-base text-blue-950 group-hover:text-[#0EA5E9] transition-colors leading-snug line-clamp-2'>
                          {blog.name}
                        </p>
                        <p className='text-xs text-slate-500 mt-1'>
                          {blog.authorName} •{' '}
                          <span className='text-sky-700 font-in'>
                            {blog.blogTechnology?.technologyName || 'Uncategorized'}
                          </span>{' '}
                          • {blog.blogDate}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* === EDITORIAL SPOTLIGHT + TODAY'S HIGHLIGHTS === */}
            <section className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 py-6 lg:py-8'>
              {/* Horizontal Featured Tip Card */}
              <div className='rounded-3xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-7 lg:p-8 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center'>
                <div className='lg:col-span-5 h-60 sm:h-72 lg:h-80 rounded-2xl overflow-hidden bg-slate-100'>
                  <img
                    src='/BlogBanner2.webp'
                    alt='Descriptive featured tip image'
                    width='774'
                    height='516'
                    className='w-full h-full object-cover'
                    loading='lazy'
                  />
                </div>
                <div className='lg:col-span-7 space-y-3'>
                  <span className='inline-flex items-center rounded-full bg-sky-100/90 border border-sky-200 px-3 py-1 text-xs font-INB text-sky-700'>
                    EDITOR&apos;S PICK • WRITING GUIDE
                  </span>
                  <h3 className='text-xl sm:text-2xl lg:text-3xl font-INB text-blue-950 leading-snug'>
                    Your Blog Posts are Boring: 3 Tips for Making Your Writing More Interesting
                  </h3>
                  <div className='space-y-2.5 text-sm sm:text-base text-slate-700 font-in leading-relaxed'>
                    <p>
                      <strong className='font-INB text-blue-950'>1) Hook early:</strong> Start strong with a hook that grabs attention immediately—skip the slow intros and get straight to the point.
                    </p>
                    <p>
                      <strong className='font-INB text-blue-950'>2) Tell stories:</strong> Telling stories is a powerful way to connect; readers remember narratives far more than dry facts.
                    </p>
                    <p>
                      <strong className='font-INB text-blue-950'>3) Make it scannable:</strong> Use short paragraphs, bullet points, bold callouts, and visuals like charts or GIFs to keep readers engaged.
                    </p>
                  </div>
                  <p className='text-xs sm:text-sm font-INB text-slate-500 pt-1'>
                    Priyanka Sharma • August 28, 2025 • 2 min read
                  </p>
                </div>
              </div>

              {/* Today's Highlights */}
              <div className='flex items-center justify-between mb-5'>
                <h2 className='text-2xl md:text-3xl font-INB text-blue-950 border-b-2 border-[#0EA5E9] pb-1'>
                  Today&apos;s Highlights
                </h2>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {todayHighlights.map((post, idx) => (
                  <motion.div
                    key={post.id || idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className='group flex gap-4 bg-white border border-slate-200/90 hover:border-sky-300 shadow-xs hover:shadow-lg rounded-2xl p-4 cursor-pointer transition-all duration-300'
                    onClick={() => handleBlogClick(post)}
                  >
                    <div className='w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0'>
                      <img
                        src={`data:${post.imageType};base64,${post.blogPhoto}`}
                        alt={post.name}
                        width='96'
                        height='96'
                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                        loading='lazy'
                      />
                    </div>
                    <div className='flex flex-col justify-between min-w-0'>
                      <div>
                        <span className='inline-block text-[11px] font-INB text-[#0EA5E9] uppercase tracking-wider mb-1'>
                          {post.blogTechnology?.technologyName || 'Uncategorized'}
                        </span>
                        <h4 className='font-INB text-base text-blue-950 leading-snug group-hover:text-[#0EA5E9] transition-colors line-clamp-2'>
                          {post.name}
                        </h4>
                      </div>
                      <div className='text-xs text-slate-500 flex items-center gap-3 mt-2 flex-wrap'>
                        <span className='flex items-center gap-1'>
                          <FaUser className='text-[#0EA5E9]' /> {post.authorName}
                        </span>
                        <span className='flex items-center gap-1'>
                          <FaCalendarAlt className='text-[#0EA5E9]' /> {post.blogDate}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* === MOST RECENT POSTS + CATEGORIES === */}
            <section className='max-w-[1600px] 2xl:max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10'>
              {/* Left: Most Recent Posts */}
              <div className='lg:col-span-8'>
                <h2 className='text-2xl md:text-3xl font-INB text-blue-950 mb-5 border-b-2 border-[#0EA5E9] inline-block pb-1'>
                  Most Recent Posts
                </h2>
                <div className='space-y-5'>
                  {recentTwo.map((post, i) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                      className='group flex flex-col sm:flex-row gap-5 cursor-pointer bg-white border border-slate-200/90 hover:border-sky-300 shadow-xs hover:shadow-lg p-4 sm:p-5 rounded-2xl transition-all duration-300'
                      onClick={() => handleBlogClick(post)}
                    >
                      <div className='flex-1 flex flex-col justify-between gap-3'>
                        <div>
                          <span className='inline-block rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-xs font-INB text-sky-700 uppercase mb-2'>
                            {post.blogTechnology?.technologyName || 'Uncategorized'}
                          </span>
                          <h3 className='text-lg sm:text-xl font-INB text-blue-950 mb-1.5 group-hover:text-[#0EA5E9] transition-colors'>
                            {post.name}
                          </h3>
                          <p className='text-sm sm:text-base text-slate-600 font-in leading-relaxed'>
                            {post.content?.replace(/<[^>]+>/g, '').slice(0, 120)}...
                          </p>
                        </div>
                        <div className='text-xs sm:text-sm text-slate-500 flex items-center gap-4 flex-wrap'>
                          <span className='flex items-center gap-1.5'>
                            <FaUser className='text-[#0EA5E9]' /> {post.authorName}
                          </span>
                          <span className='flex items-center gap-1.5'>
                            <FaCalendarAlt className='text-[#0EA5E9]' /> {post.blogDate}
                          </span>
                          <span className='flex items-center gap-1.5'>
                            <FaClock className='text-[#0EA5E9]' /> 6 min read
                          </span>
                        </div>
                      </div>
                      <div className='w-full sm:w-48 h-44 sm:h-36 rounded-xl overflow-hidden bg-slate-100 shrink-0'>
                        <img
                          src={`data:${post.imageType};base64,${post.blogPhoto}`}
                          alt={post.name}
                          width='192'
                          height='144'
                          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                          loading='lazy'
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right: Categories Accordion */}
              <div className='lg:col-span-4'>
                <h2 className='text-2xl md:text-3xl font-INB text-blue-950 mb-5 border-b-2 border-[#0EA5E9] inline-block pb-1'>
                  Categories
                </h2>

                <div className='bg-white border border-slate-200/90 shadow-sm rounded-2xl p-4 sm:p-5'>
                  <ul className='divide-y divide-slate-100'>
                    {paginatedCategories.map((cat, i) => {
                      const isActive = activeCat === cat;
                      const filteredPosts = blogs.filter(
                        (blog) =>
                          (blog.blogTechnology?.technologyName || 'Uncategorized') ===
                          cat
                      );

                      return (
                        <li key={i} className='py-3 first:pt-1 last:pb-1'>
                          <button
                            type='button'
                            className={`w-full flex items-center justify-between gap-2 text-base font-in text-blue-950 cursor-pointer hover:text-[#0EA5E9] transition duration-200 ${
                              isActive ? 'font-INB text-[#0EA5E9]' : ''
                            }`}
                            onClick={() => setActiveCat(isActive ? null : cat)}
                          >
                            <span className='flex items-center gap-2 text-left'>
                              {isActive ? (
                                <FaAngleDown className='text-[#0EA5E9]' />
                              ) : (
                                <FaAngleRight className='text-slate-400' />
                              )}
                              {cat}
                            </span>
                            <span className='rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-INB text-slate-600'>
                              {filteredPosts.length}
                            </span>
                          </button>

                          <AnimatePresence>
                            {isActive && (
                              <motion.ul
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className='pl-6 mt-2.5 space-y-2 overflow-hidden'
                              >
                                {filteredPosts.map((post) => (
                                  <li
                                    key={post.id}
                                    className='flex items-start gap-2 text-sm text-slate-700 hover:text-[#0EA5E9] cursor-pointer transition-colors'
                                    onClick={() => handleBlogClick(post)}
                                  >
                                    <span className='mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0EA5E9] shrink-0' />
                                    <span>{post.name}</span>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    })}
                  </ul>

                  {(categoryPage > 0 ||
                    (categoryPage + 1) * categoriesPerPage < categories.length) && (
                    <div className='flex justify-between pt-4 mt-3 border-t border-slate-100'>
                      {categoryPage > 0 && (
                        <button
                          type='button'
                          className='text-sm text-blue-900 hover:text-[#0EA5E9] font-INB cursor-pointer'
                          onClick={() => setCategoryPage((prev) => Math.max(prev - 1, 0))}
                        >
                          ← Previous
                        </button>
                      )}
                      {(categoryPage + 1) * categoriesPerPage < categories.length && (
                        <button
                          type='button'
                          className='text-sm text-blue-900 hover:text-[#0EA5E9] font-INB ml-auto cursor-pointer'
                          onClick={() =>
                            setCategoryPage((prev) =>
                              (prev + 1) * categoriesPerPage < categories.length
                                ? prev + 1
                                : prev
                            )
                          }
                        >
                          Next →
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        {/* The Blog Drawer section is entirely removed */}

        <footer>
          <Footer />
        </footer>
      </main>
    </>
  );
}

export default Blogs;