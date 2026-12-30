import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { COMPANY_NAME, PHONE_NUMBER, WHATSAPP_NUMBER, LOCATION, WORKING_HOURS, WEBSITE_URL, DISCLAIMER, BRAND_NOTE } from '../constants';
import { usePageMeta } from '../seo';

const Terms: React.FC = () => {
  usePageMeta({
    title: `Terms, Service Charges & Warranty | ${COMPANY_NAME}`,
    description: `Terms of service, inspection and repair charges, spare parts policy, and warranty conditions for ${COMPANY_NAME} in ${LOCATION}.`,
    path: '/terms',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <main className="flex-1 py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-8 max-w-4xl">
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8 md:p-14 space-y-8">
            <div>
              <Link to="/" className="text-xs font-black uppercase tracking-widest text-blue-600 hover:text-blue-700">
                ← Back to Home
              </Link>
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">
                Terms, Service Charges & Warranty
              </h1>
              <p className="text-sm text-slate-500 mt-2">
                {COMPANY_NAME} • {WEBSITE_URL} • {LOCATION}
              </p>
            </div>

            <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl text-sm text-slate-700 leading-relaxed space-y-1">
              <p><strong className="text-slate-900">Independent Service Disclaimer:</strong> {DISCLAIMER}</p>
              <p className="text-xs text-slate-600">{BRAND_NOTE}</p>
            </div>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">1. Scope of Services & Availability</h2>
              <p>
                {COMPANY_NAME} provides independent appliance repair, servicing, installation, gas refilling, maintenance, and related inquiries in {LOCATION}. Service visits are scheduled during working hours ({WORKING_HOURS}) and are subject to technician availability and service area coverage.
              </p>
            </section>

            <section id="charges" className="space-y-3 text-slate-600 leading-relaxed scroll-mt-24">
              <h2 className="text-xl font-black text-slate-900">2. Service, Inspection Charges & Quotations</h2>
              <p>
                Final charges depend on the appliance type, fault found, and required spare parts or refrigerant. Our quotation process works in four steps:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Booking inquiry:</strong> When you call or message us on WhatsApp at <a href={`tel:${PHONE_NUMBER}`} className="text-blue-600 font-semibold hover:underline">{PHONE_NUMBER}</a>, we confirm your locality and appliance issue and inform you of any applicable visit/inspection fee before scheduling the visit.</li>
                <li><strong>On-site inspection:</strong> Our in-house technician diagnoses the appliance to identify the cause of the fault.</li>
                <li><strong>Upfront quotation:</strong> Before any repair, gas refilling, or part replacement begins, you receive a clear cost breakdown covering labor, refrigerant (if needed), and spare parts.</li>
                <li><strong>Approval first:</strong> No repair work or part replacement proceeds without your approval. If you decline the repair after inspection, only the visit/inspection fee confirmed at booking (if applicable) applies.</li>
                <li>For AC/appliance rentals, AMC plans, or used AC buy/sell requests, current rates and terms are quoted individually before agreement.</li>
              </ul>
            </section>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">3. Spare Parts</h2>
              <p>
                {COMPANY_NAME} is an independent repair provider and not an authorized distributor or service center for any appliance manufacturer. Compatible, quality spare parts are sourced and quoted transparently before installation. Manufacturer brand names are used solely to identify appliances we can inspect or repair.
              </p>
            </section>

            <section id="warranty" className="space-y-3 text-slate-600 leading-relaxed scroll-mt-24">
              <h2 className="text-xl font-black text-slate-900">4. Warranty Conditions</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Any applicable service or spare-part warranty, including its exact duration and scope, is confirmed in writing on your invoice/service receipt.</li>
                <li>Please retain your service receipt or message confirmation to request a warranty check for the same reported issue.</li>
                <li>Warranty coverage does not apply to damage caused by voltage fluctuations/power surges, improper usage, water or physical damage, natural wear and tear, or repairs performed by any third party after our visit.</li>
                <li>Routine cleaning/maintenance visits and issues unrelated to the original repair are not covered under repair warranty.</li>
              </ul>
            </section>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">5. Cancellations & Rescheduling</h2>
              <p>
                You may cancel or reschedule an appointment by calling or messaging us on WhatsApp at <a href={`tel:${PHONE_NUMBER}`} className="text-blue-600 font-semibold hover:underline">{PHONE_NUMBER}</a> during working hours ({WORKING_HOURS}). Please notify us as early as possible before the scheduled visit.
              </p>
            </section>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">6. Contact Details</h2>
              <ul className="space-y-1 text-sm font-medium text-slate-700">
                <li>Business: {COMPANY_NAME} (Independent Appliance Repair Service)</li>
                <li>Location: {LOCATION}</li>
                <li>Phone / WhatsApp: <a href={`tel:${PHONE_NUMBER}`} className="text-blue-600 hover:underline">{PHONE_NUMBER}</a> (<a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">WhatsApp</a>)</li>
                <li>Working Hours: {WORKING_HOURS}</li>
              </ul>
            </section>

            <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-6 text-sm font-bold">
              <Link to="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy →</Link>
              <Link to="/#contact" className="text-slate-600 hover:text-slate-900">Contact Us</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
