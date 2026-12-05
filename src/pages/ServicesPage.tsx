import React, { useState } from 'react';
import { ArrowRight, Check, FileText, Layers, Wrench } from 'lucide-react';
import { CORE_SERVICES, PROJECT_TYPES, PageId } from '../data/kadData';
import { SafeImage } from '../components/SafeImage';
import { EngineeringVideoShowcase } from '../components/EngineeringVideoShowcase';

interface ServicesPageProps {
  initialServiceId?: string | null;
  onNavigate: (page: PageId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialServiceId = null,
  onNavigate,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>(initialServiceId || 'all');

  const visibleServices =
    selectedFilter === 'all'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((s) => s.id === selectedFilter);

  return (
    <div>
      {/* Header & Interactive Discipline Filter */}
      <section className="blueprint-grid bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">
              ENGINEERING DETAILING SERVICES
            </p>
            <h1
              className="font-display font-bold text-slate-950 tracking-tight text-balance leading-[1.1]"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.2rem)' }}
            >
              Specialized PEB &amp; Structural Steel Detailing Deliverables
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Every project deliverable is configured around your fabrication equipment, design
              codes, and erection sequence—combining Tekla Structures 3D BIM models with AutoCAD 2D
              documentation.
            </p>
          </div>

          {/* Functional Segmented Filter Bar */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200"
            role="tablist"
            aria-label="Filter detailing services"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedFilter === 'all'
                  ? 'bg-white text-slate-950 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              All Disciplines (04)
            </button>
            {CORE_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={selectedFilter === service.id}
                onClick={() => setSelectedFilter(service.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedFilter === service.id
                    ? 'bg-white text-slate-950 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {service.number}. {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Specifications */}
      <section className="py-14 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {visibleServices.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Image Side */}
                <div
                  className={`lg:col-span-5 bg-slate-900 relative min-h-[260px] ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                </div>

                {/* Specification Side */}
                <div
                  className={`lg:col-span-7 p-6 sm:p-10 space-y-6 ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span className="font-mono-tech text-orange-600 font-semibold">
                        DISCIPLINE {service.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Tekla Structures &amp; AutoCAD</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-950">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverables & Inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-slate-950 flex items-center gap-2">
                        <Wrench className="w-3.5 h-3.5 text-orange-600" />
                        <span>Detailed Scope &amp; Components</span>
                      </h3>
                      <ul className="space-y-2 text-sm text-slate-600">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-5">
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-semibold text-slate-950 flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-orange-600" />
                          <span>Client Inputs Used</span>
                        </h3>
                        <ul className="space-y-1.5 text-sm text-slate-600">
                          {service.inputsRequired.map((inp) => (
                            <li key={inp} className="leading-snug">
                              · {inp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="text-xs font-semibold text-slate-950 flex items-center gap-2">
                          <Layers className="w-3.5 h-3.5 text-orange-600" />
                          <span>Standard Output Formats</span>
                        </h3>
                        <p className="text-xs font-mono-tech text-slate-700 leading-relaxed">
                          {service.outputs.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      Deliverables tailored to agreed scope, design inputs &amp; schedule
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-950 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Request Quote for {service.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Engineering Walkthrough Videos */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">
              TECHNICAL VIDEO WALKTHROUGHS
            </p>
            <h2 className="text-3xl font-display font-bold text-slate-950 tracking-tight">
              Visualizing Erection Sequences &amp; Connection Detailing
            </h2>
          </div>

          <EngineeringVideoShowcase compact />
        </div>
      </section>

      {/* Project Sectors & Deliverables Matrix */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">
              SUPPORTED STRUCTURE TYPES
            </p>
            <h2 className="text-3xl font-display font-bold text-slate-950 tracking-tight">
              Typical Structures Detailed by Our Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECT_TYPES.map((pt) => (
              <div
                key={pt.title}
                className="p-6 bg-white rounded-xl border border-slate-200 space-y-3"
              >
                <p className="text-xs text-slate-500">{pt.category}</p>
                <h3 className="text-lg font-display font-bold text-slate-950">{pt.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pt.description}</p>
                <p className="pt-2 border-t border-slate-100 text-xs font-mono-tech text-slate-500">
                  {pt.typicalScope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
