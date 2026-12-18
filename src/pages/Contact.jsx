"use client";

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Example } from "../components/Corn";
import { World } from "../components/Globe";
import Footer from "../components/Footer";
import { NavbarDemo } from "../components/navbar/Navbar2";
import Form from "../components/contact/form";
import AuthFloatingButtons from "../components/AuthFloatingButtons";
import { motion } from "framer-motion";
import ScrollButtons from "../components/TopBottomButtons";
import SocialLinks from "../components/SocialLinks";
import { Helmet } from "react-helmet";
import { baseURl } from "../../baseURL";
import {
  FiArrowRight,
  FiClock,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiPhone,
  FiZap,
} from "react-icons/fi";

function Contact() {
  const globeConfig = {
    pointSize: 5,
    globeColor: "#082567",
    emissive: "#000000",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    atmosphereColor: "#ffffff",
    showAtmosphere: true,
    atmosphereAltitude: 0.8,
    polygonColor: "rgba(255,255,255,0.7)",
    arcTime: 700,
    arcLength: 2.9,
    rings: 3,
    maxRings: 5,
    ambientLight: "#ffffff",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
  };

  const data = [
    {
      startLat: 40.7128,
      startLng: -74.006,
      endLat: 30.43,
      endLng: 76.414,
      color: "#32cd32",
      arcAlt: 0.3,
      order: 1,
    },
    {
      startLat: 28.6139,
      startLng: 77.209,
      endLat: 30.7333,
      endLng: 76.7794,
      color: "#00bfff",
      arcAlt: 0.25,
      order: 2,
    },
    {
      startLat: 34.0522,
      startLng: -118.2437,
      endLat: 30.7333,
      endLng: 76.7794,
      color: "#ff69b4",
      arcAlt: 0.4,
      order: 3,
    },
    {
      startLat: 19.076,
      startLng: 72.8777,
      endLat: 51.5074,
      endLng: -0.1278,
      color: "#ffa500",
      arcAlt: 0.35,
      order: 4,
    },
    {
      startLat: 35.6895,
      startLng: 139.6917,
      endLat: -33.8688,
      endLng: 151.2093,
      color: "#9370db",
      arcAlt: 0.3,
      order: 5,
    },
  ];

  const [showGlobe, setShowGlobe] = useState(false);
  const [aboutInfo, setAboutInfo] = useState({
    phone: "",
    email: "",
    address: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGlobe(true);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await fetch(`${baseURl}/aboutUs`);
        if (!res.ok) return;
        const json = await res.json();
        setAboutInfo({
          phone: json.contactNo1 || "",
          email: json.email || "",
          address: json.address || "",
        });
      } catch (err) {
        console.error("Failed to fetch aboutUs contact details:", err);
      }
    };
    fetchAbout();
  }, []);

  return (
    <div className="relative w-full overflow-x-clip bg-gradient-to-b from-slate-50 via-white to-sky-50/40 text-blue-950">
      <Helmet>
        <title>
          Contact Pisoft Informatics | IT, Software Solutions, and ERP Services
        </title>
        <meta
          name="description"
          content="Contact Pisoft Informatics for ERP solutions, custom software and IT services. See how we can provide the digital solutions you need. We are loading to help you!"
        />
        <meta
          name="keywords"
          content="contact Pisoft Informatics, ERP solutions, software development support, IT consulting services, business inquiries, tech support, custom software solutions, IT services contact, digital transformation partner, services, loading, pisoft, software, solutions, erp, informatics, how"
        />
        <meta
          property="og:url"
          content="https://Pisoftinformatics.com/contact"
        />
        <link rel="canonical" href="https://Pisoftinformatics.com/contact" />
      </Helmet>

      <SocialLinks className="hidden lg:block" />

      {/* Top Navigation */}
      <section>
        <div className="fixed top-0 left-0 w-full pt-2 px-4 xl:px-8 z-50 hidden lg:block">
          <motion.div
            initial={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -30, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AuthFloatingButtons />
          </motion.div>
          <div className="flex items-center justify-center lg:justify-end xl:justify-center py-2">
            <Navbar className="hidden lg:block" />
            <NavbarDemo />
          </div>
        </div>

        <div className="fixed left-1 -top-2 z-50000 lg:hidden">
          <Navbar />
        </div>
        <div className="fixed top-4 right-4 z-50 max-w-[90%] sm:max-w-none lg:hidden">
          <Example />
        </div>
        <div className="block lg:hidden">
          <AuthFloatingButtons />
        </div>

        <div>
          <ScrollButtons />
        </div>
      </section>

      {/* Editorial Hero Header + Quick Info Cards */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-5 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[300px] overflow-hidden -z-0">
          <div className="absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-sky-200/35 blur-3xl" />
          <div className="absolute top-6 right-1/4 w-72 h-72 rounded-full bg-indigo-200/25 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-[1600px] 2xl:max-w-[1760px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-5 xl:gap-8 items-end">
          <div className="xl:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-100/90 border border-sky-200 px-3 py-1 text-xs font-INB text-sky-700 mb-2.5">
              <FiZap className="w-3.5 h-3.5 text-[#0EA5E9]" />
              CONNECT WITH PISOFT • MOHALI &amp; GLOBAL
            </div>

            <h1 className="font-INB text-3xl sm:text-4xl lg:text-[2.65rem] text-blue-950 leading-[1.12]">
              Let&apos;s Build Something{" "}
              <span className="text-[#0EA5E9]">Extraordinary</span> Together
            </h1>

            <p className="mt-2 text-sm sm:text-base font-in text-slate-600 leading-relaxed">
              Have a software project, ERP requirement, or internship question?
              Reach our specialists directly.
            </p>
          </div>

          {/* 3 Quick Contact Highlight Cards */}
          <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <a
              href={aboutInfo.phone ? `tel:${aboutInfo.phone}` : "#contact-form"}
              className="group rounded-2xl bg-white/95 border border-slate-200/90 hover:border-sky-300 p-4 shadow-xs hover:shadow-md transition-all flex items-start gap-3"
            >
              <span className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200/80 text-[#0EA5E9] flex items-center justify-center shrink-0 group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors">
                <FiPhone className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-INB uppercase tracking-wider text-slate-400">
                  Call Us
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-INB text-blue-950 group-hover:text-[#0EA5E9] transition-colors truncate">
                  {aboutInfo.phone || "8288029916"}
                </p>
                <p className="text-[11px] font-in text-slate-500 mt-0.5">
                  Mon–Sat • 9:30–6:30
                </p>
              </div>
            </a>

            <a
              href={
                aboutInfo.email ? `mailto:${aboutInfo.email}` : "#contact-form"
              }
              className="group rounded-2xl bg-white/95 border border-slate-200/90 hover:border-sky-300 p-4 shadow-xs hover:shadow-md transition-all flex items-start gap-3"
            >
              <span className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200/80 text-[#0EA5E9] flex items-center justify-center shrink-0 group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors">
                <FiMail className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-INB uppercase tracking-wider text-slate-400">
                  Email Us
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-INB text-blue-950 group-hover:text-[#0EA5E9] transition-colors truncate">
                  {aboutInfo.email || "info@pisoftinformatics.com"}
                </p>
                <p className="text-[11px] font-in text-slate-500 mt-0.5">
                  Reply within 24 hrs
                </p>
              </div>
            </a>

            <Link
              to="/Location"
              className="group rounded-2xl bg-white/95 border border-slate-200/90 hover:border-sky-300 p-4 shadow-xs hover:shadow-md transition-all flex items-start gap-3"
            >
              <span className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200/80 text-[#0EA5E9] flex items-center justify-center shrink-0 group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors">
                <FiMapPin className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-INB uppercase tracking-wider text-slate-400">
                  Headquarters
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-INB text-blue-950 group-hover:text-[#0EA5E9] transition-colors truncate">
                  Mohali, Punjab
                </p>
                <p className="text-[11px] font-in text-slate-500 mt-0.5 truncate">
                  {aboutInfo.address || "Plot C-86, Phase 7"}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Contact Form & 3D Globe Showcase */}
      <section
        id="contact-form"
        className="px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 pb-8 lg:pb-10"
      >
        <div className="max-w-[1600px] 2xl:max-w-[1760px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-7 items-stretch">
          {/* Left Contact Form */}
          <div className="lg:col-span-6">
            <Form />
          </div>

          {/* Right Midnight-Navy 3D Globe Showcase */}
          <div className="lg:col-span-6 hidden lg:flex">
            <div className="relative w-full rounded-3xl bg-gradient-to-br from-[#060d26] via-[#0a1742] to-[#0f2560] border border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between p-5 xl:p-6">
              {/* Ambient glow behind globe */}
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-sky-500/15 blur-3xl" />
              </div>

              {/* Top Floating Header */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-INB text-sky-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    GLOBAL DELIVERY NETWORK
                  </span>
                  <h3 className="mt-2 text-lg xl:text-xl font-INB text-white">
                    Engineering Solutions Across Borders
                  </h3>
                </div>
                <span className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 text-sky-300 flex items-center justify-center shrink-0">
                  <FiGlobe className="w-5 h-5" />
                </span>
              </div>

              {/* Interactive 3D Globe */}
              <div className="relative z-10 flex-1 flex items-center justify-center my-1">
                <div className="w-full max-w-[380px] xl:max-w-[420px] aspect-square mx-auto">
                  {showGlobe ? (
                    <World globeConfig={globeConfig} data={data} />
                  ) : (
                    <div className="w-full h-full flex justify-center items-center text-sky-200/70 text-sm font-in">
                      Loading interactive 3D globe...
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Glass Stats Strip */}
              <div className="relative z-10 grid grid-cols-3 gap-3 rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 p-3.5 text-left">
                <div>
                  <p className="text-[11px] font-INB uppercase tracking-wider text-sky-300">
                    Response Time
                  </p>
                  <p className="mt-0.5 text-sm font-INB text-white flex items-center gap-1.5">
                    <FiClock className="w-4 h-4 text-emerald-400" />
                    Under 24 Hrs
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-INB uppercase tracking-wider text-sky-300">
                    Delivery Model
                  </p>
                  <p className="mt-0.5 text-sm font-INB text-white">
                    Onsite &amp; Remote
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-INB uppercase tracking-wider text-sky-300">
                    Hub
                  </p>
                  <p className="mt-0.5 text-sm font-INB text-white">
                    Mohali • Global
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quick-Action Strip */}
        <div className="max-w-[1600px] 2xl:max-w-[1760px] mx-auto mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/applyforInternship"
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-sky-300 p-4 flex items-center justify-between gap-4 shadow-2xs hover:shadow-md transition-all"
          >
            <div>
              <p className="text-xs font-INB uppercase tracking-wider text-[#0EA5E9]">
                Students &amp; Freshers
              </p>
              <h4 className="mt-0.5 text-base font-INB text-blue-950">
                Apply for 6-Month Internship
              </h4>
            </div>
            <span className="w-9 h-9 rounded-full bg-sky-50 text-[#0EA5E9] flex items-center justify-center group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors shrink-0">
              <FiArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            to="/ERPSolutions"
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-sky-300 p-4 flex items-center justify-between gap-4 shadow-2xs hover:shadow-md transition-all"
          >
            <div>
              <p className="text-xs font-INB uppercase tracking-wider text-[#0EA5E9]">
                Enterprise Software
              </p>
              <h4 className="mt-0.5 text-base font-INB text-blue-950">
                Explore ERP Solutions
              </h4>
            </div>
            <span className="w-9 h-9 rounded-full bg-sky-50 text-[#0EA5E9] flex items-center justify-center group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors shrink-0">
              <FiArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            to="/CareerWithUs"
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-sky-300 p-4 flex items-center justify-between gap-4 shadow-2xs hover:shadow-md transition-all"
          >
            <div>
              <p className="text-xs font-INB uppercase tracking-wider text-[#0EA5E9]">
                Join Our Team
              </p>
              <h4 className="mt-0.5 text-base font-INB text-blue-950">
                View Open Career Roles
              </h4>
            </div>
            <span className="w-9 h-9 rounded-full bg-sky-50 text-[#0EA5E9] flex items-center justify-center group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors shrink-0">
              <FiArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full">
        <Footer />
      </footer>
    </div>
  );
}

export default Contact;
