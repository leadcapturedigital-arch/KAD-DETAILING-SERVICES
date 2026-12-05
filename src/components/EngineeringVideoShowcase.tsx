import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, RotateCcw, X } from 'lucide-react';
import { IMAGES } from '../data/kadData';

export interface VideoReel {
  id: string;
  number: string;
  title: string;
  category: string;
  durationSec: number;
  summary: string;
  posterImage: string;
  chapters: { label: string; timeSec: number }[];
}

export const ENGINEERING_VIDEOS: VideoReel[] = [
  {
    id: 'peb-erection',
    number: '01',
    title: 'PEB Portal Frame Assembly & Erection Sequence',
    category: 'Tekla 3D BIM Walkthrough',
    durationSec: 24,
    summary:
      'Step-by-step 3D structural steel erection walkthrough illustrating concrete pedestals, tapered primary portal frames, Z-purlins, sag rods, and X-bracing bays.',
    posterImage: IMAGES.tekla3d,
    chapters: [
      { label: 'Anchor Bolts', timeSec: 0 },
      { label: 'Main Frames', timeSec: 6 },
      { label: 'Purlins & Girts', timeSec: 12 },
      { label: 'Bracing & Orbit', timeSec: 18 },
    ],
  },
  {
    id: 'connection-detailing',
    number: '02',
    title: 'Bolted Moment Connection & Base Plate Detailing',
    category: 'Connection Engineering Reel',
    durationSec: 20,
    summary:
      'Close-up orbital inspection of column-to-rafter haunch moment plates, continuity stiffeners, HSFG bolt rows, and anchor bolt base plate assemblies.',
    posterImage: IMAGES.connections,
    chapters: [
      { label: 'Base Plate', timeSec: 0 },
      { label: 'Haunch & Bolts', timeSec: 7 },
      { label: 'Weld & Stiffeners', timeSec: 14 },
    ],
  },
  {
    id: 'shop-documentation',
    number: '03',
    title: '3D Model to Shop & Erection Drawing Pipeline',
    category: 'AutoCAD & Fabrication Output',
    durationSec: 22,
    summary:
      'Visual demonstration of how KAD Detailing converts 3D structural models into dimensionally verified General Arrangement plans, shop assembly sheets, and MTO reports.',
    posterImage: IMAGES.teamStudio,
    chapters: [
      { label: '3D Wireframe', timeSec: 0 },
      { label: 'GA Elevations', timeSec: 7 },
      { label: 'Shop & BOM', timeSec: 15 },
    ],
  },
];

// 3D Isometric projection helper
function project3D(
  x: number,
  y: number,
  z: number,
  angle: number,
  tilt: number,
  scale: number,
  cx: number,
  cy: number
): [number, number] {
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const rx = x * cosA - z * sinA;
  const rz = x * sinA + z * cosA;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  const ry = y * cosT - rz * sinT;
  return [cx + rx * scale, cy - ry * scale];
}

function drawLine3D(
  ctx: CanvasRenderingContext2D,
  p1: [number, number, number],
  p2: [number, number, number],
  angle: number,
  tilt: number,
  scale: number,
  cx: number,
  cy: number
) {
  const [x1, y1] = project3D(p1[0], p1[1], p1[2], angle, tilt, scale, cx, cy);
  const [x2, y2] = project3D(p2[0], p2[1], p2[2], angle, tilt, scale, cx, cy);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function renderVideoFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  videoId: string,
  t: number,
  duration: number
) {
  const progress = (t % duration) / duration;

  // Background deep architectural navy-charcoal
  ctx.fillStyle = '#0B1220';
  ctx.fillRect(0, 0, w, h);

  // Blueprint grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
  ctx.lineWidth = 1;
  const step = Math.max(24, Math.floor(w / 28));
  for (let gx = 0; gx < w; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 0; gy < h; gy += step) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  const cx = w * 0.5;
  const cy = h * 0.57;
  const scale = Math.min(w, h) * 0.042;

  if (videoId === 'peb-erection') {
    const angle = 0.55 + progress * Math.PI * 0.85;
    const tilt = 0.42;
    const bays = [-6, -2, 2, 6];
    const spanHalf = 5.5;
    const eaveH = 4.2;
    const ridgeH = 6.1;

    // Ground slab outline
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.2;
    drawLine3D(ctx, [-spanHalf - 1, 0, -7], [spanHalf + 1, 0, -7], angle, tilt, scale, cx, cy);
    drawLine3D(ctx, [spanHalf + 1, 0, -7], [spanHalf + 1, 0, 7], angle, tilt, scale, cx, cy);
    drawLine3D(ctx, [spanHalf + 1, 0, 7], [-spanHalf - 1, 0, 7], angle, tilt, scale, cx, cy);
    drawLine3D(ctx, [-spanHalf - 1, 0, 7], [-spanHalf - 1, 0, -7], angle, tilt, scale, cx, cy);

    // Phase 1: Pedestals & Anchor bolts (always visible, animate in 0 -> 0.2)
    const p1Alpha = Math.min(1, progress / 0.12);
    ctx.strokeStyle = `rgba(249, 115, 22, ${0.85 * p1Alpha})`;
    ctx.lineWidth = 2;
    bays.forEach((bz) => {
      [-spanHalf, spanHalf].forEach((bx) => {
        const [px, py] = project3D(bx, 0, bz, angle, tilt, scale, cx, cy);
        ctx.fillStyle = `rgba(249, 115, 22, ${0.9 * p1Alpha})`;
        ctx.fillRect(px - 4, py - 4, 8, 8);
      });
    });

    // Phase 2: Primary Tapered Columns & Rafters (0.2 -> 0.5)
    const frameProgress = Math.max(0, Math.min(1, (progress - 0.18) / 0.28));
    if (frameProgress > 0) {
      bays.forEach((bz, idx) => {
        const localP = Math.max(0, Math.min(1, frameProgress * 4 - idx * 0.65));
        if (localP <= 0) return;

        const colTop = eaveH * Math.min(1, localP * 1.4);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3;
        drawLine3D(ctx, [-spanHalf, 0, bz], [-spanHalf, colTop, bz], angle, tilt, scale, cx, cy);
        drawLine3D(ctx, [spanHalf, 0, bz], [spanHalf, colTop, bz], angle, tilt, scale, cx, cy);

        if (localP > 0.65) {
          const rafterP = (localP - 0.65) / 0.35;
          ctx.strokeStyle = '#F97316';
          ctx.lineWidth = 2.8;
          const midXLeft = -spanHalf + spanHalf * rafterP;
          const midYLeft = eaveH + (ridgeH - eaveH) * rafterP;
          const midXRight = spanHalf - spanHalf * rafterP;
          const midYRight = eaveH + (ridgeH - eaveH) * rafterP;
          drawLine3D(ctx, [-spanHalf, eaveH, bz], [midXLeft, midYLeft, bz], angle, tilt, scale, cx, cy);
          drawLine3D(ctx, [spanHalf, eaveH, bz], [midXRight, midYRight, bz], angle, tilt, scale, cx, cy);
        }
      });
    }

    // Phase 3: Z-Purlins & Eave Struts (0.48 -> 0.74)
    const purlinP = Math.max(0, Math.min(1, (progress - 0.48) / 0.22));
    if (purlinP > 0) {
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.75)';
      ctx.lineWidth = 1.4;
      const zEnd = -6 + 12 * purlinP;
      const steps = 4;
      for (let i = 0; i <= steps; i++) {
        const frac = i / steps;
        const pxL = -spanHalf + spanHalf * frac;
        const pyL = eaveH + (ridgeH - eaveH) * frac;
        const pxR = spanHalf - spanHalf * frac;
        const pyR = eaveH + (ridgeH - eaveH) * frac;
        drawLine3D(ctx, [pxL, pyL, -6], [pxL, pyL, zEnd], angle, tilt, scale, cx, cy);
        drawLine3D(ctx, [pxR, pyR, -6], [pxR, pyR, zEnd], angle, tilt, scale, cx, cy);
      }
      // Wall girts
      [1.4, 2.8].forEach((gh) => {
        drawLine3D(ctx, [-spanHalf, gh, -6], [-spanHalf, gh, zEnd], angle, tilt, scale, cx, cy);
        drawLine3D(ctx, [spanHalf, gh, -6], [spanHalf, gh, zEnd], angle, tilt, scale, cx, cy);
      });
    }

    // Phase 4: Diagonal Roof & Wall X-Bracing (0.72 -> 1.0)
    const braceP = Math.max(0, Math.min(1, (progress - 0.72) / 0.2));
    if (braceP > 0) {
      ctx.strokeStyle = `rgba(249, 115, 22, ${0.9 * braceP})`;
      ctx.lineWidth = 1.6;
      // Wall X-bracing in bay 1
      drawLine3D(ctx, [-spanHalf, 0, -6], [-spanHalf, eaveH, -2], angle, tilt, scale, cx, cy);
      drawLine3D(ctx, [-spanHalf, eaveH, -6], [-spanHalf, 0, -2], angle, tilt, scale, cx, cy);
      drawLine3D(ctx, [spanHalf, 0, 2], [spanHalf, eaveH, 6], angle, tilt, scale, cx, cy);
      drawLine3D(ctx, [spanHalf, eaveH, 2], [spanHalf, 0, 6], angle, tilt, scale, cx, cy);
      // Roof X-bracing
      drawLine3D(ctx, [-spanHalf, eaveH, -6], [0, ridgeH, -2], angle, tilt, scale, cx, cy);
      drawLine3D(ctx, [0, ridgeH, -6], [-spanHalf, eaveH, -2], angle, tilt, scale, cx, cy);
      drawLine3D(ctx, [0, ridgeH, -6], [spanHalf, eaveH, -2], angle, tilt, scale, cx, cy);
      drawLine3D(ctx, [spanHalf, eaveH, -6], [0, ridgeH, -2], angle, tilt, scale, cx, cy);
    }

    // HUD Callout Labels
    const phaseLabel =
      progress < 0.2
        ? 'STAGE 01 · FOUNDATION ANCHOR BOLTS & GRID LAYOUT'
        : progress < 0.48
          ? 'STAGE 02 · TAPERED PRIMARY FRAMES & HAUNCH RAFTERS'
          : progress < 0.72
            ? 'STAGE 03 · SECONDARY Z-PURLINS, GIRTS & EAVE STRUTS'
            : 'STAGE 04 · DIAGONAL ROOF/WALL BRACING & CLASH CHECK';

    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(20, 20, Math.min(w - 40, 440), 32);
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.5)';
    ctx.strokeRect(20, 20, Math.min(w - 40, 440), 32);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(phaseLabel, 32, 40);
  } else if (videoId === 'connection-detailing') {
    const angle = 0.4 + progress * Math.PI * 1.4;
    const tilt = 0.32;
    const detailScale = scale * 1.5;

    // Column I-section vertical member
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 3;
    [
      [-1.1, -3.2, -0.7],
      [1.1, -3.2, -0.7],
      [-1.1, -3.2, 0.7],
      [1.1, -3.2, 0.7],
    ].forEach(([cxp, cyp, czp]) => {
      drawLine3D(ctx, [cxp, cyp, czp], [cxp, 4.2, czp], angle, tilt, detailScale, cx, cy);
    });

    // Base plate & concrete pedestal
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.6;
    const bp = 2.0;
    const by = -3.2;
    drawLine3D(ctx, [-bp, by, -bp], [bp, by, -bp], angle, tilt, detailScale, cx, cy);
    drawLine3D(ctx, [bp, by, -bp], [bp, by, bp], angle, tilt, detailScale, cx, cy);
    drawLine3D(ctx, [bp, by, bp], [-bp, by, bp], angle, tilt, detailScale, cx, cy);
    drawLine3D(ctx, [-bp, by, bp], [-bp, by, -bp], angle, tilt, detailScale, cx, cy);

    // Anchor bolts
    ctx.fillStyle = '#F97316';
    [
      [-1.6, by, -1.6],
      [1.6, by, -1.6],
      [-1.6, by, 1.6],
      [1.6, by, 1.6],
    ].forEach(([abx, aby, abz]) => {
      const [px, py] = project3D(abx, aby + 0.35, abz, angle, tilt, detailScale, cx, cy);
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Haunch Moment Beam & End-Plate (animates in)
    const beamP = Math.min(1, progress / 0.35);
    if (beamP > 0) {
      const bLen = 5.5 * beamP;
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 3;
      drawLine3D(ctx, [1.1, 2.8, -0.6], [1.1 + bLen, 3.6, -0.6], angle, tilt, detailScale, cx, cy);
      drawLine3D(ctx, [1.1, 2.8, 0.6], [1.1 + bLen, 3.6, 0.6], angle, tilt, detailScale, cx, cy);
      drawLine3D(ctx, [1.1, 1.2, -0.6], [1.1 + bLen, 2.4, -0.6], angle, tilt, detailScale, cx, cy);
      drawLine3D(ctx, [1.1, 1.2, 0.6], [1.1 + bLen, 2.4, 0.6], angle, tilt, detailScale, cx, cy);

      // Haunch stiffener diagonal
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 2;
      drawLine3D(ctx, [1.1, 0.3, 0], [1.1 + bLen * 0.55, 2.1, 0], angle, tilt, detailScale, cx, cy);

      // High-strength HSFG bolt array
      if (progress > 0.35) {
        ctx.fillStyle = '#FACC15';
        [0.6, 1.3, 2.0, 2.7].forEach((bHeight) => {
          [-0.4, 0.4].forEach((bZ) => {
            const [bx, byp] = project3D(1.15, bHeight, bZ, angle, tilt, detailScale, cx, cy);
            ctx.beginPath();
            ctx.arc(bx, byp, 3.5, 0, Math.PI * 2);
            ctx.fill();
          });
        });
      }
    }

    const phaseLabel =
      progress < 0.35
        ? 'BASE PLATE & 4-BOLT ANCHOR INTERFACE'
        : progress < 0.7
          ? 'HAUNCH MOMENT END-PLATE & M24 HSFG BOLTS'
          : 'CONTINUITY STIFFENERS & WELD CLEARANCE AUDIT';

    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(20, 20, Math.min(w - 40, 410), 32);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
    ctx.strokeRect(20, 20, Math.min(w - 40, 410), 32);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(phaseLabel, 32, 40);
  } else {
    // Video 03: Split 3D BIM -> 2D Shop Drawing Sheet
    const splitX = w * 0.46;

    // Left panel: 3D frame wireframe
    const angle = 0.65 + progress * 0.9;
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    const s = scale * 0.72;
    const lcx = splitX * 0.5;
    [-3, 0, 3].forEach((bz) => {
      drawLine3D(ctx, [-3.5, 0, bz], [-3.5, 3, bz], angle, 0.4, s, lcx, cy);
      drawLine3D(ctx, [3.5, 0, bz], [3.5, 3, bz], angle, 0.4, s, lcx, cy);
      drawLine3D(ctx, [-3.5, 3, bz], [0, 4.3, bz], angle, 0.4, s, lcx, cy);
      drawLine3D(ctx, [3.5, 3, bz], [0, 4.3, bz], angle, 0.4, s, lcx, cy);
    });
    drawLine3D(ctx, [0, 4.3, -3], [0, 4.3, 3], angle, 0.4, s, lcx, cy);

    // Right panel: Animated 2D AutoCAD Shop Drawing Sheet
    const sheetX = splitX + 18;
    const sheetY = 24;
    const sheetW = w - sheetX - 24;
    const sheetH = h - 48;

    ctx.fillStyle = '#0F172A';
    ctx.fillRect(sheetX, sheetY, sheetW, sheetH);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(sheetX, sheetY, sheetW, sheetH);

    // Inner drawing border
    ctx.strokeStyle = '#334155';
    ctx.strokeRect(sheetX + 10, sheetY + 10, sheetW - 20, sheetH - 20);

    // Tapered beam elevation on drawing sheet
    const drawP = Math.min(1, progress / 0.55);
    const beamStartX = sheetX + 34;
    const beamEndX = beamStartX + (sheetW - 88) * drawP;
    const beamY = sheetY + sheetH * 0.34;

    ctx.strokeStyle = '#F97316';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(beamStartX, beamY - 22);
    ctx.lineTo(beamEndX, beamY - 12);
    ctx.lineTo(beamEndX, beamY + 12);
    ctx.lineTo(beamStartX, beamY + 26);
    ctx.closePath();
    ctx.stroke();

    // Dimension line
    if (progress > 0.35) {
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(beamStartX, beamY - 38);
      ctx.lineTo(beamEndX, beamY - 38);
      ctx.stroke();
      ctx.fillStyle = '#38BDF8';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('L = 12,450 mm · FLG 200x12 · WEB 8mm', beamStartX + 8, beamY - 44);
    }

    // Title block & BOM rows at bottom right of sheet
    const bomY = sheetY + sheetH - 72;
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(sheetX + 18, bomY, sheetW - 36, 52);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 10px "IBM Plex Mono", monospace';
    ctx.fillText('KAD DETAILING SERVICES · SHOP SHEET A-104', sheetX + 26, bomY + 18);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '400 10px "IBM Plex Mono", monospace';
    ctx.fillText('MK: RF-01  QTY: 08  WT: 412 kg  MAT: IS2062 E350', sheetX + 26, bomY + 38);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(20, 20, Math.min(splitX - 24, 290), 32);
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.5)';
    ctx.strokeRect(20, 20, Math.min(splitX - 24, 290), 32);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText('BIM MODEL TO SHOP SHEET', 32, 40);
  }
}

interface EngineeringVideoShowcaseProps {
  compact?: boolean;
}

export const EngineeringVideoShowcase: React.FC<EngineeringVideoShowcaseProps> = ({
  compact = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const [theaterOpen, setTheaterOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeVideo = ENGINEERING_VIDEOS[activeIndex];

  // Respect prefers-reduced-motion on initial load
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsPlaying(false);
    }
  }, []);

  // Animation loop updating playback time and drawing video frames
  useEffect(() => {
    let rafId: number;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + dt * speed;
          return next >= activeVideo.durationSec ? 0 : next;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, activeVideo.durationSec]);

  // Draw frame to primary and optional theater canvas
  useEffect(() => {
    const drawToCanvas = (canvas: HTMLCanvasElement | null) => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      renderVideoFrame(
        ctx,
        canvas.width,
        canvas.height,
        activeVideo.id,
        currentTime,
        activeVideo.durationSec
      );
    };

    drawToCanvas(canvasRef.current);
    if (theaterOpen) {
      drawToCanvas(modalCanvasRef.current);
    }
  }, [activeVideo.id, activeVideo.durationSec, currentTime, theaterOpen]);

  const handleSelectVideo = (index: number) => {
    setActiveIndex(index);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    return `00:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Video Player Stage */}
        <div className="lg:col-span-8 bg-[#0B1220] rounded-xl border border-slate-800 overflow-hidden shadow-sm">
          <div className="relative aspect-video bg-[#0B1220]">
            <canvas
              ref={canvasRef}
              width={960}
              height={540}
              className="w-full h-full block"
              aria-label={`Interactive engineering video: ${activeVideo.title}`}
            />

            {/* Top right Theater expand control */}
            <button
              type="button"
              onClick={() => setTheaterOpen(true)}
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900/85 hover:bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
              aria-label="Open video in theater view"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Theater</span>
            </button>
          </div>

          {/* Video Transport Controls */}
          <div className="px-4 sm:px-6 py-4 bg-[#111827] border-t border-slate-800 space-y-3">
            {/* Scrubber Bar */}
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs text-slate-300 w-11 shrink-0">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={activeVideo.durationSec}
                step={0.1}
                value={currentTime}
                onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
                aria-label="Video playback timeline"
                className="w-full accent-orange-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
              />
              <span className="font-mono-tech text-xs text-slate-400 w-11 text-right shrink-0">
                {formatTime(activeVideo.durationSec)}
              </span>
            </div>

            {/* Playback Buttons & Chapters */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentTime(0);
                    setIsPlaying(true);
                  }}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  aria-label="Restart video"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
                  className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono-tech text-xs transition-colors whitespace-nowrap shrink-0"
                >
                  {speed}x
                </button>
              </div>

              {/* Chapter Jump Controls */}
              <div className="flex flex-wrap items-center gap-1.5">
                {activeVideo.chapters.map((chapter) => {
                  const isCurrent =
                    currentTime >= chapter.timeSec &&
                    currentTime < chapter.timeSec + activeVideo.durationSec / activeVideo.chapters.length;
                  return (
                    <button
                      key={chapter.label}
                      type="button"
                      onClick={() => {
                        setCurrentTime(chapter.timeSec);
                        setIsPlaying(true);
                      }}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isCurrent
                          ? 'bg-slate-700 text-white border border-orange-500/60'
                          : 'bg-slate-800/70 text-slate-400 hover:text-white'
                      }`}
                    >
                      {chapter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Video Playlist Selector */}
        <div className="lg:col-span-4 space-y-3">
          {ENGINEERING_VIDEOS.map((video, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => handleSelectVideo(idx)}
                className={`w-full text-left p-5 rounded-xl border transition-colors duration-150 ${
                  isSelected
                    ? 'bg-white border-orange-600 shadow-sm'
                    : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                  <span className="font-mono-tech font-medium text-orange-600">
                    Reel {video.number} · {video.category}
                  </span>
                  <span className="font-mono-tech tabular-nums">{formatTime(video.durationSec)}</span>
                </div>
                <h4 className="text-base font-semibold text-slate-950 leading-snug">
                  {video.title}
                </h4>
                {!compact && (
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{video.summary}</p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Theater Modal */}
      {theaterOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div className="w-full max-w-5xl bg-[#0B1220] border border-slate-700 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
              <div>
                <p className="text-xs text-orange-400 font-mono-tech">
                  Reel {activeVideo.number} · {activeVideo.category}
                </p>
                <h3 className="text-base font-semibold text-white">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setTheaterOpen(false)}
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
                aria-label="Close theater view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-[#0B1220]">
              <canvas
                ref={modalCanvasRef}
                width={1280}
                height={720}
                className="w-full h-full block"
              />
            </div>
            <div className="px-5 py-4 bg-[#111827] border-t border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <span className="font-mono-tech text-xs text-slate-300">
                  {formatTime(currentTime)} / {formatTime(activeVideo.durationSec)}
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                KAD Detailing Services · Rajahmundry, Andhra Pradesh
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
