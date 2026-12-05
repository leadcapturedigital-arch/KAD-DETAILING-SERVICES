import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES, PageId } from '../data/kadData';
import { KadLogo } from './KadLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column with Footer Logo */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="inline-block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md"
              aria-label="KAD Detailing Services Home"
            >
              <KadLogo variant="footer" className="h-14 w-auto" />
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm tracking-[0.01em]">
              {COMPANY_INFO.tagline} Providing accurate, fabrication-oriented PEB and structural
              steel detailing solutions from Rajahmundry, Andhra Pradesh.
            </p>
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <span>Tekla Structures</span>
              <span aria-hidden="true">·</span>
              <span>AutoCAD</span>
              <span aria-hidden="true">·</span>
              <span>IS / AISC / MBMA</span>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-[0.01em]">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About Company' },
                { id: 'services' as PageId, label: 'Services' },
                { id: 'contact' as PageId, label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className="text-slate-400 hover:text-orange-400 transition-colors duration-150"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-[0.01em]">Core Services</h3>
            <ul className="space-y-2.5 text-sm">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => handleNav('services')}
                    className="text-left text-slate-400 hover:text-orange-400 transition-colors duration-150"
                  >
                    {service.number}. {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-[0.01em]">Contact Office</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                <span className="leading-relaxed">
                  {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2},{' '}
                  {COMPANY_INFO.addressLine3}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <div className="flex flex-col tabular-nums">
                  <a
                    href={COMPANY_INFO.phonePrimaryHref}
                    className="hover:text-orange-400 transition-colors"
                  >
                    {COMPANY_INFO.phonePrimary}
                  </a>
                  <a
                    href={COMPANY_INFO.phoneMobileHref}
                    className="hover:text-orange-400 transition-colors text-slate-400"
                  >
                    {COMPANY_INFO.phoneMobile}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.emailProjects}`}
                  className="hover:text-orange-400 transition-colors"
                >
                  {COMPANY_INFO.emailProjects}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Rajahmundry, Andhra Pradesh, India · {COMPANY_INFO.workingHours}</p>
        </div>
      </div>
    </footer>
  );
};
