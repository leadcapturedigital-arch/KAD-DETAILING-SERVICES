import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, MapPin, Phone, X } from 'lucide-react';
import {
  CLIENT_SECTORS,
  COMPANY_INFO,
  IMAGES,
  WHY_WORK_WITH_KAD,
  PageId,
} from '../data/kadData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const QA_STAGES = [
  {
    stage: '01',
    protocol: 'Design Input & Reaction Audit',
    focus: 'Verify member sizes, grid spacing, design reactions, and connection forces.',
    tools: 'STAAD / Design PDF · AutoCAD',
  },
  {
    stage: '02',
    protocol: '3D Model & Clash Detection',
    focus: 'Confirm zero member-to-member interference, bolt access, and crane clearances.',
    tools: 'Tekla Structures 3D',
  },
  {
    stage: '03',
    protocol: 'Connection & Base Plate Verification',
    focus: 'Audit anchor bolt projections, stiffener locations, gusset clearances, and weld sizes.',
    tools: 'Tekla Connection Check',
  },
  {
    stage: '04',
    protocol: 'Shop & Single-Part Cross-Check',
    focus: 'Validate cut lengths, bevel marks, hole gauges, and part-mark continuity with MTO.',
    tools: 'Assembly Sheets · BOM',
  },
  {
    stage: '05',
    protocol: 'GA & Erection Package Sign-Off',
    focus: 'Final indexed issue of AFC/AFF drawing sets aligned with site erection sequence.',
    tools: 'PDF · DWG · IFC · NC1',
  },
];

const GALLERY_ITEMS = [
  {
    src: IMAGES.heroPeb,
    title: 'Multi-Bay Pre-Engineered Building Frame',
    caption: 'Primary tapered rigid frames, purlins, and diagonal rod bracing layout.',
  },
  {
    src: IMAGES.tekla3d,
    title: 'Tekla Structures 3D BIM Steel Model',
    caption: 'Color-coded primary columns, rafters, bracing, and bolted splice details.',
  },
  {
    src: IMAGES.fabricationShop,
    title: 'Structural Steel Fabrication Bay',
    caption: 'Built-up tapered rafters and hot-rolled I-beams prepared from shop drawings.',
  },
  {
    src: IMAGES.connections,
    title: 'Moment Connection & Anchor Base Plate',
    caption: 'High-strength bolted column-to-rafter connection and pedestal anchor assembly.',
  },
  {
    src: IMAGES.mezzanine,
    title: 'Industrial Mezzanine & Access Framing',
    caption: 'Multi-level structural steel framing, safety handrails, and stringer staircase.',
  },
  {
    src: IMAGES.teamStudio,
    title: 'KAD Detailing Engineering Workstation',
    caption: 'Coordinated review of 3D BIM structural models alongside 2D GA blueprints.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[0] | null>(null);

  return (
    <div>
      {/* Page Hero */}
      <section className="blueprint-grid bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">
                ABOUT KAD DETAILING SERVICES · RAJAHMUNDRY, ANDHRA PRADESH
              </p>
              <h1
                className="font-display font-bold text-slate-950 tracking-tight text-balance leading-[1.1]"
                style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.2rem)' }}
              >
                Turning Structural Design Into Clear, Fabrication-Ready Steel Drawings
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                KAD Detailing Services is an engineering detailing company based in Rajahmundry,
                Andhra Pradesh, India, specializing exclusively in Pre-Engineered Building (PEB)
                detailing and structural steel detailing.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Our work is guided by attention to detail, practical drawing solutions, reliable
                communication, and strict commitment to agreed project scope and schedules. Every
                model and shop drawing we produce is engineered to help workshop fabricators cut,
                fit, weld, and erect steel with confidence.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6 text-sm text-slate-700">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-600" />
                  <span>{COMPANY_INFO.locationShort}</span>
                </span>
                <a
                  href={COMPANY_INFO.phonePrimaryHref}
                  className="inline-flex items-center gap-2 font-medium hover:text-orange-600 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-orange-600" />
                  <span>{COMPANY_INFO.phonePrimary}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-900 aspect-[4/3]">
                <SafeImage
                  src={IMAGES.teamStudio}
                  alt="KAD Detailing engineering team reviewing CAD blueprints and 3D models"
                  fallbackTitle="KAD Detailing Engineering Office"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-4">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">OUR VISION</p>
              <h2 className="text-2xl font-display font-bold text-slate-950">
                A Trusted Partner in Steel Detailing
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                To become a trusted partner in PEB and structural steel detailing through consistent
                quality, dependable service, and professional collaboration across every project
                lifecycle.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-4">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">OUR MISSION</p>
              <h2 className="text-2xl font-display font-bold text-slate-950">
                Accuracy That Protects Shop &amp; Site Schedules
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                To deliver accurate, practical, and timely detailing solutions that support
                fabrication efficiency, reduce avoidable shop-floor or erection errors, and
                contribute directly to successful project execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Support */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">CLIENT ECOSYSTEM</p>
            <h2 className="text-3xl font-display font-bold text-slate-950 tracking-tight text-balance">
              Built to Support Every Stakeholder in Steel Construction
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLIENT_SECTORS.map((sector, idx) => (
              <div
                key={sector.role}
                className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3"
              >
                <span className="font-mono-tech text-xs text-orange-600 font-semibold">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-display font-bold text-slate-950">{sector.role}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{sector.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With KAD */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">
              WHY WORK WITH KAD DETAILING SERVICES
            </p>
            <h2 className="text-3xl font-display font-bold text-slate-950 tracking-tight text-balance">
              Six Operational Pillars Behind Every Drawing Package
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_WORK_WITH_KAD.map((item) => (
              <div
                key={item.title}
                className="p-6 bg-white rounded-xl border border-slate-200 space-y-3"
              >
                <CheckCircle2 className="w-5 h-5 text-orange-600" />
                <h3 className="text-base font-display font-bold text-slate-950">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance Protocol Table */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-mono-tech text-orange-600 font-medium">
              QUALITY ASSURANCE PROTOCOL
            </p>
            <h2 className="text-3xl font-display font-bold text-slate-950 tracking-tight text-balance">
              Internal Checking Workflow Before Every Release
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                  <th className="py-3.5 px-5 w-20">Stage</th>
                  <th className="py-3.5 px-5">Verification Gate</th>
                  <th className="py-3.5 px-5">Engineering Focus</th>
                  <th className="py-3.5 px-5">Environment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {QA_STAGES.map((row) => (
                  <tr key={row.stage} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-5 font-mono-tech font-semibold text-orange-600 tabular-nums">
                      {row.stage}
                    </td>
                    <td className="py-4 px-5 font-semibold text-slate-950">{row.protocol}</td>
                    <td className="py-4 px-5 text-slate-600">{row.focus}</td>
                    <td className="py-4 px-5 font-mono-tech text-xs text-slate-500 whitespace-nowrap">
                      {row.tools}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Photography & Project Gallery */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-mono-tech text-orange-600 font-medium">
                PROJECT &amp; STUDIO GALLERY
              </p>
              <h2 className="text-3xl font-display font-bold text-slate-950 tracking-tight">
                From 3D BIM Modeling to Shop Floor &amp; Erection
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700 whitespace-nowrap shrink-0"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 transition-colors"
              >
                <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
                  <SafeImage
                    src={item.src}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-slate-950/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-5 space-y-1">
                  <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Image Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-xl overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <div>
                <h3 className="text-base font-bold text-slate-950">{lightboxItem.title}</h3>
                <p className="text-xs text-slate-600">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="w-10 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 max-h-[75vh] overflow-hidden flex items-center justify-center">
              <SafeImage
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="w-full h-auto max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
