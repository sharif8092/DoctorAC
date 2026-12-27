
import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_NAME, LOCATION, WORKING_HOURS, PHONE_NUMBER, WEBSITE_URL, DISCLAIMER } from '../constants';

const features = [
  {
    title: "Local Scheduling",
    desc: `Service visits scheduled across ${LOCATION} during working hours (${WORKING_HOURS}), subject to technician availability.`,
    icon: (props: any) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    title: "In-House Technicians",
    desc: "Experienced in-house technicians servicing major home and office appliance brands.",
    icon: (props: any) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
    )
  },
  {
    title: "Written Warranty Terms",
    desc: "Applicable warranty coverage, duration, and exclusions are confirmed in writing on your invoice before work is completed.",
    icon: (props: any) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: "Quality Spare Parts",
    desc: "Compatible, quality spare parts quoted transparently with customer approval before installation.",
    icon: (props: any) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    )
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-slate-900 text-white overflow-hidden relative scroll-mt-20">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-400 font-black uppercase text-[10px] tracking-widest mb-4">Transparent Service</h2>
          <h3 className="text-3xl md:text-5xl font-black leading-tight tracking-tight">The {COMPANY_NAME} Advantage</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="group bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-white/10 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 group-hover:bg-blue-500 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-white text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">{f.title}</h4>
                  <p className="text-slate-400 leading-relaxed text-xs md:text-sm group-hover:text-slate-300 transition-colors">{f.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-blue-600 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

            <div className="relative z-10 space-y-6">
              <h4 className="text-2xl font-black text-white">Service Information</h4>

              <div className="space-y-4 text-sm text-blue-50">
                <div className="pb-3 border-b border-white/15 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-bold text-blue-200 uppercase text-[10px] tracking-widest">Business</span>
                  <span className="font-bold text-white">{COMPANY_NAME} (Independent)</span>
                </div>
                <div className="pb-3 border-b border-white/15 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-bold text-blue-200 uppercase text-[10px] tracking-widest">Location</span>
                  <span className="font-bold text-white">{LOCATION}</span>
                </div>
                <div className="pb-3 border-b border-white/15 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-bold text-blue-200 uppercase text-[10px] tracking-widest">Working Hours</span>
                  <span className="font-bold text-white">{WORKING_HOURS}</span>
                </div>
                <div className="pb-3 border-b border-white/15 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-bold text-blue-200 uppercase text-[10px] tracking-widest">Phone / WhatsApp</span>
                  <a href={`tel:${PHONE_NUMBER}`} className="font-bold text-white hover:underline">{PHONE_NUMBER}</a>
                </div>
                <div className="pb-3 border-b border-white/15 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-bold text-blue-200 uppercase text-[10px] tracking-widest">Website</span>
                  <a href={WEBSITE_URL} className="font-bold text-white hover:underline">{WEBSITE_URL}</a>
                </div>
              </div>

              <p className="text-xs text-blue-100 leading-relaxed">
                {DISCLAIMER}
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-xs font-black uppercase tracking-widest">
                <Link to="/terms#charges" className="bg-white text-blue-700 px-5 py-3 rounded-xl hover:bg-blue-50 transition-colors">
                  Charges & Warranty
                </Link>
                <Link to="/privacy-policy" className="bg-blue-700/60 text-white border border-white/20 px-5 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
