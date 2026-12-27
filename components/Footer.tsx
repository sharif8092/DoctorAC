
import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_NAME, PHONE_NUMBER, LOCATION, WORKING_HOURS, WEBSITE_URL, AREAS, ICONS, DISCLAIMER, SERVICES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-gray-400 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                 DA
              </div>
              <span className="text-xl font-black text-white tracking-tighter uppercase">{COMPANY_NAME}</span>
            </div>
            <p className="text-sm leading-relaxed">
              Independent appliance repair service provider in {LOCATION}. In-house technicians available {WORKING_HOURS}.
            </p>
            <a href={WEBSITE_URL} className="inline-block text-xs text-blue-400 hover:text-blue-300 font-bold">
              {WEBSITE_URL}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-widest text-blue-500">Services</h4>
            <ul className="space-y-3 text-sm">
              {SERVICES.slice(0, 5).map(service => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="hover:text-blue-400 transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li><Link to="/#services" className="hover:text-blue-400 transition-colors font-bold text-blue-500">View All Services</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-widest text-blue-500">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <ICONS.Phone className="w-4 h-4 text-blue-500" />
                <a href={`tel:${PHONE_NUMBER}`} className="text-white font-bold hover:text-blue-400">{PHONE_NUMBER}</a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-4 h-4 mt-1 shrink-0">
                   <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                </div>
                <p className="text-xs">{LOCATION}</p>
              </li>
              <li className="text-xs text-gray-400">
                <span className="block font-bold text-gray-300 mb-1">Working Hours</span>
                {WORKING_HOURS}
              </li>
            </ul>
          </div>

          {/* Coverage */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-widest text-blue-500">Coverage Area</h4>
            <div className="flex flex-wrap gap-2">
              {AREAS.slice(0, 12).map(area => (
                <span key={area} className="text-[9px] border border-white/10 px-2 py-1 rounded-md uppercase hover:bg-white/5 transition-colors">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 mb-6">
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed text-center max-w-4xl mx-auto">
            <strong className="text-white">Disclaimer:</strong> {DISCLAIMER}
          </p>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. Independent Repair Service.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/#about" className="hover:text-white">About Us</Link>
            <Link to="/#contact" className="hover:text-white">Contact</Link>
            <Link to="/terms" className="hover:text-white">Terms & Warranty</Link>
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
