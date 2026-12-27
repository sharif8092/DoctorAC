import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { COMPANY_NAME, PHONE_NUMBER, WHATSAPP_NUMBER, LOCATION, WORKING_HOURS, WEBSITE_URL, DISCLAIMER } from '../constants';
import { usePageMeta } from '../seo';

const PrivacyPolicy: React.FC = () => {
  usePageMeta({
    title: `Privacy Policy | ${COMPANY_NAME}`,
    description: `Read the Privacy Policy for ${COMPANY_NAME} (${WEBSITE_URL}), an independent appliance repair service provider in ${LOCATION}.`,
    path: '/privacy-policy',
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
                Privacy Policy
              </h1>
              <p className="text-sm text-slate-500 mt-2">
                {COMPANY_NAME} • {WEBSITE_URL} • {LOCATION}
              </p>
            </div>

            <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl text-sm text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Disclaimer:</strong> {DISCLAIMER}
            </div>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">1. Information We Receive</h2>
              <p>
                When you use the booking modal or contact form on {WEBSITE_URL}, you may provide your name, phone number, selected appliance service, and optional message details.
              </p>
            </section>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">2. How Form Submissions Work</h2>
              <p>
                Forms on this website open a pre-filled WhatsApp chat message addressed to {COMPANY_NAME} ({PHONE_NUMBER}) so you can review and send your request directly. This website does not maintain a user account system or store form entries in an online database.
              </p>
              <p>
                We use the information you send via phone or WhatsApp solely to respond to your inquiry, share service estimates, schedule appointments, and provide requested repair or maintenance services.
              </p>
            </section>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">3. Advertising & Measurement Tags</h2>
              <p>
                This website loads Google tag (gtag.js) for advertising measurement. Google may use cookies or similar technologies subject to your browser settings and Google's privacy policies. You can manage or disable cookies through your browser settings.
              </p>
            </section>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">4. Data Sharing</h2>
              <p>
                We do not sell or rent customer contact information. Information may be shared internally with the assigned in-house technician strictly to complete your service visit, or where required by applicable law.
              </p>
            </section>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">5. External Links</h2>
              <p>
                Our website links to external services such as WhatsApp and your phone dialer. Interactions on third-party platforms are governed by their respective privacy policies.
              </p>
            </section>

            <section className="space-y-3 text-slate-600 leading-relaxed">
              <h2 className="text-xl font-black text-slate-900">6. Contact for Privacy Questions</h2>
              <p>
                To ask questions about your information or request updates, contact {COMPANY_NAME} during working hours ({WORKING_HOURS}):
              </p>
              <ul className="space-y-1 text-sm font-medium text-slate-700">
                <li>Phone / WhatsApp: <a href={`tel:${PHONE_NUMBER}`} className="text-blue-600 hover:underline">{PHONE_NUMBER}</a> (<a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Chat on WhatsApp</a>)</li>
                <li>Location: {LOCATION}</li>
                <li>Working Hours: {WORKING_HOURS}</li>
              </ul>
            </section>

            <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-6 text-sm font-bold">
              <Link to="/terms" className="text-blue-600 hover:underline">Terms, Service Charges & Warranty →</Link>
              <Link to="/#contact" className="text-slate-600 hover:text-slate-900">Contact Us</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
