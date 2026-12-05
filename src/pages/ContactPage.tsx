import React, { useState } from 'react';
import { Check, CheckCircle2, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES, IMAGES, PROJECT_TYPES } from '../data/kadData';
import { SafeImage } from '../components/SafeImage';

interface FormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  service: string;
  projectType: string;
  software: string;
  tonnage: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  companyName: '',
  phone: '',
  email: '',
  service: 'PEB Detailing',
  projectType: 'Industrial Buildings',
  software: 'Tekla Structures + AutoCAD',
  tonnage: '',
  message: '',
};

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief summary of your project scope.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const randomId = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`KAD-${new Date().getFullYear()}-${randomId}`);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <div>
      {/* Header */}
      <section className="blueprint-grid bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">
              CONTACT US · RAJAHMUNDRY, ANDHRA PRADESH
            </p>
            <h1
              className="font-display font-bold text-slate-950 tracking-tight text-balance leading-[1.1]"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.2rem)' }}
            >
              Let&apos;s Discuss Your PEB &amp; Structural Steel Detailing Scope
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Reach out directly by phone, email, or the project inquiry form below. Our detailing
              lead in Rajahmundry responds with scope clarifications and schedule estimates within
              one business day.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Contact Details & Office Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <h2 className="text-xl font-display font-bold text-slate-950">
                    {COMPANY_INFO.name}
                  </h2>
                  <p className="text-sm text-slate-600">{COMPANY_INFO.contactPerson}</p>
                </div>

                <div className="divide-y divide-slate-100">
                  {/* Phone Numbers */}
                  <div className="py-4 first:pt-0 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Phone className="w-4 h-4 text-orange-600" />
                      <span>Phone &amp; Project Desk</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={COMPANY_INFO.phonePrimaryHref}
                        className="text-base font-semibold text-slate-950 hover:text-orange-600 tabular-nums transition-colors"
                      >
                        {COMPANY_INFO.phonePrimary}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('office', COMPANY_INFO.phonePrimary)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 text-xs text-slate-600 hover:bg-slate-50"
                      >
                        {copiedField === 'office' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={COMPANY_INFO.phoneMobileHref}
                        className="text-base font-semibold text-slate-950 hover:text-orange-600 tabular-nums transition-colors"
                      >
                        {COMPANY_INFO.phoneMobile}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('mobile', COMPANY_INFO.phoneMobile)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 text-xs text-slate-600 hover:bg-slate-50"
                      >
                        {copiedField === 'mobile' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="py-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Mail className="w-4 h-4 text-orange-600" />
                      <span>Email Addresses</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={`mailto:${COMPANY_INFO.emailProjects}`}
                        className="text-sm font-semibold text-slate-950 hover:text-orange-600 transition-colors"
                      >
                        {COMPANY_INFO.emailProjects}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', COMPANY_INFO.emailProjects)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 text-xs text-slate-600 hover:bg-slate-50"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">General inquiries: {COMPANY_INFO.emailGeneral}</p>
                  </div>

                  {/* Office Address */}
                  <div className="py-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <MapPin className="w-4 h-4 text-orange-600" />
                      <span>Office Location</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {COMPANY_INFO.addressLine1}
                      <br />
                      {COMPANY_INFO.addressLine2}
                      <br />
                      {COMPANY_INFO.addressLine3}
                    </p>
                  </div>

                  {/* Business Hours */}
                  <div className="pt-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Clock className="w-4 h-4 text-orange-600" />
                      <span>Working Hours</span>
                    </div>
                    <p className="text-sm font-medium text-slate-800">{COMPANY_INFO.workingHours}</p>
                  </div>
                </div>
              </div>

              {/* Studio Visual Card */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="aspect-[16/9] bg-slate-900">
                  <SafeImage
                    src={IMAGES.fabricationShop}
                    alt="Steel fabrication shop supported by KAD Detailing Services"
                    fallbackTitle="Rajahmundry Engineering Hub"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <h3 className="text-sm font-bold text-slate-950">
                    What to Include for Faster Quoting
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Share structural design drawings (PDF/DWG), STAAD.Pro/ETABS model details,
                    approximate steel tonnage, and your target fabrication start date.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10">
                {submittedRef ? (
                  <div className="py-8 space-y-6">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-mono-tech text-emerald-700 font-semibold">
                        INQUIRY RECEIVED · REF {submittedRef}
                      </p>
                      <h2 className="text-2xl font-display font-bold text-slate-950">
                        Thank You, {form.fullName}. Your Request Is Logged.
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Our detailing desk in Rajahmundry has recorded your inquiry for{' '}
                        <span className="font-semibold text-slate-900">{form.service}</span> (
                        {form.projectType}). We will contact you at{' '}
                        <span className="font-semibold text-slate-900 tabular-nums">
                          {form.phone}
                        </span>{' '}
                        or <span className="font-semibold text-slate-900">{form.email}</span> to
                        coordinate design input files.
                      </p>
                    </div>

                    <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-slate-500">Service Discipline</p>
                        <p className="font-semibold text-slate-900">{form.service}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Software Deliverable</p>
                        <p className="font-semibold text-slate-900">{form.software}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Structure Type</p>
                        <p className="font-semibold text-slate-900">{form.projectType}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Estimated Tonnage</p>
                        <p className="font-semibold text-slate-900 tabular-nums">
                          {form.tonnage || 'To be assessed'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 rounded-lg bg-slate-950 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="space-y-1.5 pb-4 border-b border-slate-100">
                      <h2 className="text-2xl font-display font-bold text-slate-950">
                        Request a Detailing Quotation
                      </h2>
                      <p className="text-sm text-slate-600">
                        Complete the project parameters below and our engineering coordinator will
                        respond promptly.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Contact Person Name <span className="text-orange-600">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="e.g. Rajeshwar Rao"
                          className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-600 ${
                            errors.fullName ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="text-xs text-red-600">{errors.fullName}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="companyName"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="companyName"
                          type="text"
                          value={form.companyName}
                          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                          placeholder="Fabricator / Consultant / EPC Name"
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Phone / Mobile Number <span className="text-orange-600">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98480 XXXXX"
                          className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-orange-600 ${
                            errors.phone ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.phone && <p className="text-xs text-red-600">{errors.phone}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Business Email <span className="text-orange-600">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="engineering@company.com"
                          className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-600 ${
                            errors.email ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="service"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Required Service
                        </label>
                        <select
                          id="service"
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
                        >
                          {CORE_SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="Full Turnkey PEB & Structural Package">
                            Full Turnkey PEB &amp; Structural Package
                          </option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="projectType"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Structure / Project Type
                        </label>
                        <select
                          id="projectType"
                          value={form.projectType}
                          onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
                        >
                          {PROJECT_TYPES.map((pt) => (
                            <option key={pt.title} value={pt.title}>
                              {pt.title}
                            </option>
                          ))}
                          <option value="Other Structural Steel Project">
                            Other Structural Steel Project
                          </option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="software"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Preferred Software Output
                        </label>
                        <select
                          id="software"
                          value={form.software}
                          onChange={(e) => setForm({ ...form, software: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
                        >
                          <option value="Tekla Structures + AutoCAD">
                            Tekla Structures + AutoCAD
                          </option>
                          <option value="Tekla Structures 3D + Shop Drawings">
                            Tekla Structures 3D + Shop Drawings
                          </option>
                          <option value="AutoCAD 2D GA & Detailing">
                            AutoCAD 2D GA &amp; Detailing
                          </option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="tonnage"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Approx. Steel Tonnage / Span
                        </label>
                        <input
                          id="tonnage"
                          type="text"
                          value={form.tonnage}
                          onChange={(e) => setForm({ ...form, tonnage: e.target.value })}
                          placeholder="e.g. 180 MT · 30m x 80m shed"
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Project Scope &amp; Schedule Notes <span className="text-orange-600">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Describe available input drawings (STAAD, GA, architectural), required deliverables (shop drawings, anchor bolt plans, BOM), and target schedule..."
                        className={`w-full px-4 py-3 rounded-lg border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-600 ${
                          errors.message ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.message && <p className="text-xs text-red-600">{errors.message}</p>}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-slate-500">
                        Direct desk: {COMPANY_INFO.phonePrimary} · {COMPANY_INFO.emailProjects}
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Project Inquiry</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
