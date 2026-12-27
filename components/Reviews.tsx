import React from 'react';
import { COMPANY_NAME, PHONE_NUMBER, WHATSAPP_NUMBER, WORKING_HOURS, ICONS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6 md:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-8 md:p-12 text-center">
          <h2 className="text-blue-600 font-bold uppercase text-[10px] tracking-widest mb-3">Customer Feedback</h2>
          <h3 className="text-2xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">
            Share Your Experience
          </h3>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8">
            {COMPANY_NAME} only publishes genuine, verified customer feedback. We do not display placeholder testimonials or unverified ratings. If you have recently used our service, feel free to share your feedback directly with our team during {WORKING_HOURS}.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
            >
              <ICONS.WhatsApp className="w-5 h-5" />
              Share Feedback on WhatsApp
            </a>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-7 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
            >
              <ICONS.Phone className="w-4 h-4" />
              Call {PHONE_NUMBER}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
