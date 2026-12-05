import React from 'react';
import { ArrowRight, Check, Layers, Phone, Ruler, ShieldCheck } from 'lucide-react';
import {
  APPROACH_STEPS,
  COMPANY_INFO,
  CORE_SERVICES,
  IMAGES,
  PROJECT_TYPES,
  PageId,
} from '../data/kadData';
import { SafeImage } from '../components/SafeImage';
import { EngineeringVideoShowcase } from '../components/EngineeringVideoShowcase';

interface HomePageProps {
  onNavigate: (page: PageId, serviceId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="blueprint-grid border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                <span className="text-orange-600 font-semibold">
                  PEB &amp; Structural Steel Detailing
                </span>
                <span aria-hidden="true">·</span>
                <span>Rajahmundry, Andhra Pradesh, India</span>
              </div>

              <h1
                className="font-display font-bold text-slate-950 tracking-tight text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                Precision in Every Detail. Excellence in Every Structure.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                KAD Detailing Services turns structural design information into clear, coordinated,
                fabrication-oriented 3D models and shop drawings—helping fabricators, PEB
                manufacturers, consultants, and contractors execute projects without shop-floor
                rework.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Detailing Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request Project Quote</span>
                </button>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                <a
                  href={COMPANY_INFO.phonePrimaryHref}
                  className="inline-flex items-center gap-2 font-medium text-slate-800 hover:text-orange-600 tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-orange-600" />
                  <span>{COMPANY_INFO.phonePrimary}</span>
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  |
                </span>
                <a
                  href={COMPANY_INFO.phoneMobileHref}
                  className="font-medium text-slate-800 hover:text-orange-600 tabular-nums transition-colors"
                >
                  {COMPANY_INFO.phoneMobile}
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  |
                </span>
                <span>{COMPANY_INFO.emailProjects}</span>
              </div>
            </div>

            {/* Hero 16:9 Architectural Visual */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[320px] lg:min-h-[460px]">
                <SafeImage
                  src={IMAGES.heroPeb}
                  alt="Pre-Engineered Steel Building primary rigid frames and roof purlins"
                  fallbackTitle="Pre-Engineered Steel Building Structure"
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                  <p className="text-xs font-mono-tech text-orange-400 mb-1">
                    TEKLA STRUCTURES · AUTOCAD · SHOP-READY OUTPUT
                  </p>
                  <p className="text-sm sm:text-base font-medium text-slate-100">
                    Primary rigid portal frames, crane girders, secondary purlins, and diagonal
                    bracing assemblies detailed for fast erection.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Engineering Benchmark Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">SOFTWARE STACK</p>
              <p className="text-base font-semibold text-slate-950">Tekla Structures &amp; AutoCAD</p>
              <p className="text-xs text-slate-600">
                3D BIM structural steel modeling paired with 2D general arrangement drafting.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">CORE SPECIALTY</p>
              <p className="text-base font-semibold text-slate-950">PEB &amp; Structural Steel</p>
              <p className="text-xs text-slate-600">
                Tapered rigid frames, industrial sheds, mezzanines, platforms, and staircases.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">DELIVERABLES</p>
              <p className="text-base font-semibold text-slate-950">GA, Shop &amp; Erection Sets</p>
              <p className="text-xs text-slate-600">
                Assembly, single-part drawings, anchor bolt plans, and Material Take-Offs.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">ENGINEERING HUB</p>
              <p className="text-base font-semibold text-slate-950">Rajahmundry, AP, India</p>
              <p className="text-xs text-slate-600">
                Supporting steel fabricators, consultants, and contractors across India &amp; abroad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services Asymmetric Showcase */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">
                OUR CORE SERVICES
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 tracking-tight text-balance">
                End-to-End Steel Detailing Built for Fabrication Accuracy
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700 whitespace-nowrap shrink-0"
            >
              <span>View Full Service Specifications</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 01. PEB Detailing (Wide Lead Card) */}
            <article className="lg:col-span-7 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
                <SafeImage
                  src={IMAGES.tekla3d}
                  alt={CORE_SERVICES[0].imageAlt}
                  fallbackTitle={CORE_SERVICES[0].title}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-mono-tech text-orange-600 font-semibold">01</span>
                    <span aria-hidden="true">·</span>
                    <span>Primary &amp; Secondary Framing</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-950">
                    {CORE_SERVICES[0].title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {CORE_SERVICES[0].description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Main frames · Z/C purlins · Bracing · Erection drawings
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', CORE_SERVICES[0].id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-orange-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore PEB Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* 02. Structural Steel Detailing */}
            <article className="lg:col-span-5 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                <SafeImage
                  src={CORE_SERVICES[1].image}
                  alt={CORE_SERVICES[1].imageAlt}
                  fallbackTitle={CORE_SERVICES[1].title}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-mono-tech text-orange-600 font-semibold">02</span>
                    <span aria-hidden="true">·</span>
                    <span>Industrial &amp; Commercial Structures</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-950">
                    {CORE_SERVICES[1].title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {CORE_SERVICES[1].description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">Beams · Mezzanines · Platforms</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', CORE_SERVICES[1].id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-orange-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* 03. Fabrication Documentation */}
            <article className="lg:col-span-5 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                <SafeImage
                  src={CORE_SERVICES[2].image}
                  alt={CORE_SERVICES[2].imageAlt}
                  fallbackTitle={CORE_SERVICES[2].title}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-mono-tech text-orange-600 font-semibold">03</span>
                    <span aria-hidden="true">·</span>
                    <span>Workshop &amp; Site Deliverables</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-950">
                    {CORE_SERVICES[2].title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {CORE_SERVICES[2].description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">Shop sheets · Single-part · MTOs</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', CORE_SERVICES[2].id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-orange-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* 04. Connection & Foundation Details */}
            <article className="lg:col-span-7 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
                <SafeImage
                  src={CORE_SERVICES[3].image}
                  alt={CORE_SERVICES[3].imageAlt}
                  fallbackTitle={CORE_SERVICES[3].title}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-mono-tech text-orange-600 font-semibold">04</span>
                    <span aria-hidden="true">·</span>
                    <span>Steel-to-Steel &amp; Civil Interface</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-950">
                    {CORE_SERVICES[3].title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {CORE_SERVICES[3].description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Moment plates · Gussets · Base plates · Anchor bolt plans
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', CORE_SERVICES[3].id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-orange-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Connections</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Interactive Engineering Videos & Walkthroughs */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">
              INTERACTIVE ENGINEERING VIDEOS
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 tracking-tight text-balance">
              Watch Our 3D BIM Erection &amp; Connection Detailing Walkthroughs
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Inspect how KAD Detailing Services sequences primary PEB frames, secondary members,
              moment connections, and shop drawing packages. Use chapter controls or open theater
              mode for full-screen review.
            </p>
          </div>

          <EngineeringVideoShowcase />
        </div>
      </section>

      {/* 4. Software & 4-Step Execution Approach */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Studio Visual & Software Stack */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-mono-tech text-orange-600 font-medium">
                  SOFTWARE &amp; WORKFLOW
                </p>
                <h2 className="text-3xl font-display font-bold text-slate-950 tracking-tight text-balance">
                  Dual Mastery in Tekla Structures &amp; AutoCAD
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Every project leverages dedicated 3D BIM modeling for clash detection paired with
                  crisp 2D CAD sheets tailored to workshop teams.
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-900 aspect-[16/9]">
                <SafeImage
                  src={IMAGES.teamStudio}
                  alt="Structural detailing engineers inspecting 3D steel models and 2D AutoCAD blueprints"
                  fallbackTitle="KAD Detailing Engineering Studio"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                    <Layers className="w-4 h-4 text-orange-600" />
                    <span>Tekla Structures (3D BIM)</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Used for 3D structural steel modelling, steel assemblies, connection detailing,
                    fabrication drawings, erection documentation, and automated material reports.
                  </p>
                </div>
                <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                    <Ruler className="w-4 h-4 text-orange-600" />
                    <span>AutoCAD (2D Engineering Drafting)</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Used for 2D engineering drawings, general arrangement layouts, connection
                    markups, drawing revisions, and supporting site documentation.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: 4-Stage Approach */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-mono-tech text-orange-600 font-medium">OUR APPROACH</p>
                <h2 className="text-3xl font-display font-bold text-slate-950 tracking-tight text-balance">
                  Four Disciplined Stages from Design Input to Fabrication Release
                </h2>
              </div>

              <div className="divide-y divide-slate-200 bg-white rounded-xl border border-slate-200">
                {APPROACH_STEPS.map((item) => (
                  <div key={item.step} className="p-6 sm:p-7 flex gap-5">
                    <div className="font-mono-tech text-xl font-bold text-orange-600 shrink-0 tabular-nums pt-0.5">
                      {item.step}
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-display font-bold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-800">{item.summary}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Project Types & Industries */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">PROJECT TYPES</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 tracking-tight text-balance">
              Structures We Detail Across Industrial &amp; Commercial Sectors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECT_TYPES.map((project) => (
              <div
                key={project.title}
                className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <p className="text-xs text-slate-500">{project.category}</p>
                  <h3 className="text-lg font-display font-bold text-slate-950">{project.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                </div>
                <p className="pt-3 border-t border-slate-200 text-xs text-slate-500">
                  {project.typicalScope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Direct Conversion CTA Band */}
      <section className="bg-[#111827] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-orange-400">
                <ShieldCheck className="w-4 h-4" />
                <span>LET&apos;S WORK TOGETHER · RAJAHMUNDRY, ANDHRA PRADESH</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-balance">
                Ready to Start Your Next PEB or Structural Steel Project?
              </h2>
              <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
                Share your structural design drawings or STAAD inputs with our detailing desk for a
                clear scope review, milestone schedule, and competitive quotation.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-orange-500" />
                  <span>Shop-verified dimensions</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-orange-500" />
                  <span>Clear RFI coordination</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-orange-500" />
                  <span>Dedicated schedule commitment</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Submit Project Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={COMPANY_INFO.phonePrimaryHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-100 text-sm font-medium tabular-nums transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-orange-500" />
                <span>Call {COMPANY_INFO.phonePrimary}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
