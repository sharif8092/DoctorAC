
import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_NAME, LOCATION, WORKING_HOURS, DISCLAIMER, BRAND_NOTE } from '../constants';

const brandLogos = [
  { name: "LG", url: "/lg_logo.png" },
  { name: "Daikin", url: "/daikin_logo.png" },
  { name: "Samsung", url: "/samsung_logo.png" },
  { name: "Voltas", url: "/voltas_logo.png" }
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-32 bg-white overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Visual Area */}
          <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
            <div className="relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/3] md:aspect-[4/5]">
              <img 
                src="/technicians_work.png" 
                alt="Technicians at work" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-transparent opacity-60"></div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full font-black text-[10px] uppercase tracking-widest mb-6">
              Independent Repair Service
            </div>
            <h2 className="text-3xl md:text-6xl font-black text-slate-950 mb-6 leading-tight tracking-tight">
              Local Appliance <br />
              <span className="text-blue-600">Repair Team</span>
            </h2>
            
            <p className="text-base md:text-xl text-slate-600 mb-6 leading-relaxed">
              <strong>{COMPANY_NAME}</strong> is an independent appliance repair service provider in {LOCATION}. Our <strong>in-house technicians</strong> provide transparent estimates and reliable doorstep service during {WORKING_HOURS}.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Service Type</p>
                <p className="text-slate-950 font-black text-sm md:text-lg">Independent Repair Service</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Working Hours</p>
                <p className="text-slate-950 font-black text-sm md:text-lg">{WORKING_HOURS}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-8 text-xs font-black uppercase tracking-widest">
              <Link to="/terms#charges" className="text-blue-600 hover:underline">Service Charges & Warranty →</Link>
              <Link to="/privacy-policy" className="text-slate-600 hover:text-slate-900">Privacy Policy →</Link>
            </div>

            <div className="pt-8 border-t border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Brands We Service:</p>
              <div className="flex flex-wrap items-center gap-6 opacity-40 grayscale">
                {brandLogos.map(brand => (
                  <img key={brand.name} src={brand.url} alt={brand.name} className="h-4 md:h-6 object-contain" />
                ))}
              </div>
              <p className="text-xs text-slate-600 mt-4 leading-relaxed font-medium">
                {DISCLAIMER}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {BRAND_NOTE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
