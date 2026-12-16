import React, { useState } from 'react';
import { Activity, ShieldCheck, Zap, Droplets, HeartPulse, Info } from 'lucide-react';

interface Props {
  variant?: 'showcase' | 'hero-badge' | 'ambient-background';
  className?: string;
  interactive?: boolean;
}

interface AnatomicalNode {
  id: string;
  name: string;
  medicalTerm: string;
  description: string;
  icon: typeof Activity;
  coordinates: { x: number; y: number };
}

const NODES: AnatomicalNode[] = [
  {
    id: 'cortex',
    name: 'Renal Cortex & Glomeruli',
    medicalTerm: 'Cortex Renalis • Glomerular Filtration',
    description: 'Contains ~1.2 million microscopic nephrons per kidney. Filters blood at high hydrostatic pressure, clearing urea, creatinine, and metabolic wastes.',
    icon: Activity,
    coordinates: { x: 195, y: 155 }
  },
  {
    id: 'medulla',
    name: 'Renal Pyramids & Medulla',
    medicalTerm: 'Medulla Renalis • Loop of Henle',
    description: 'Maintains concentrated hyperosmotic medullary gradient, precisely reabsorbing water, electrolytes (sodium, potassium), and acid-base equilibrium.',
    icon: Droplets,
    coordinates: { x: 235, y: 220 }
  },
  {
    id: 'artery',
    name: 'Renal Artery Tree',
    medicalTerm: 'Arteria Renalis • Perfusion Stream',
    description: 'Supplies 20% to 25% of total cardiac output directly from the abdominal aorta for continuous physiological purification.',
    icon: HeartPulse,
    coordinates: { x: 285, y: 175 }
  },
  {
    id: 'vein',
    name: 'Renal Vein Return',
    medicalTerm: 'Vena Renalis • Purified Circulation',
    description: 'Transports purified, electrolyte-balanced blood back into the inferior vena cava and systemic circulation.',
    icon: ShieldCheck,
    coordinates: { x: 285, y: 225 }
  },
  {
    id: 'pelvis',
    name: 'Renal Pelvis & Ureter',
    medicalTerm: 'Pelvis Renalis • Ureteric Outflow',
    description: 'Collects final urine from major calyces and propels it by rhythmic peristaltic contractions safely towards the urinary bladder.',
    icon: Zap,
    coordinates: { x: 250, y: 310 }
  }
];

export const KidneyArt: React.FC<Props> = ({
  variant = 'showcase',
  className = '',
  interactive = true
}) => {
  const [selectedNode, setSelectedNode] = useState<AnatomicalNode>(NODES[0]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  if (variant === 'ambient-background') {
    return (
      <div className={`pointer-events-none select-none opacity-10 filter blur-[0.5px] ${className}`}>
        <svg
          viewBox="0 0 600 500"
          className="w-full h-full text-emerald-400 stroke-current fill-none"
          strokeWidth="1.5"
        >
          {/* Ambient Kidney Contours */}
          <path
            d="M 180 120 C 120 150 110 240 130 310 C 150 380 200 420 250 400 C 290 385 270 300 240 260 C 210 220 230 160 210 135 C 200 125 190 115 180 120 Z"
            className="animate-pulse-slow"
          />
          <path
            d="M 420 120 C 480 150 490 240 470 310 C 450 380 400 420 350 400 C 310 385 330 300 360 260 C 390 220 370 160 390 135 C 400 125 410 115 420 120 Z"
            className="animate-pulse-slow"
          />
          <path d="M 245 260 C 265 290 270 360 280 480" strokeDasharray="4 6" className="animate-renal-flow" />
          <path d="M 355 260 C 335 290 330 360 320 480" strokeDasharray="4 6" className="animate-renal-flow" />
        </svg>
      </div>
    );
  }

  if (variant === 'hero-badge') {
    return (
      <div className={`relative flex items-center space-x-3 p-3.5 rounded-2xl bg-forest-900/80 border border-emerald-500/25 backdrop-blur-md shadow-xl ${className}`}>
        <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
          <div className="absolute inset-0 bg-emerald-500/20 rounded-xl blur-sm animate-pulse-slow"></div>
          <svg viewBox="0 0 100 100" className="w-10 h-10 relative z-10">
            <defs>
              <linearGradient id="badgeArteryGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
              <linearGradient id="badgeVeinGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            {/* Classy stylized kidney contour */}
            <path
              d="M 45 15 C 22 22 15 48 22 70 C 28 88 48 94 62 86 C 72 80 66 58 58 48 C 50 38 56 26 50 18 C 48 16 46 14 45 15 Z"
              fill="rgba(5, 46, 30, 0.7)"
              stroke="#10b981"
              strokeWidth="2.5"
              className="animate-organ-breath"
            />
            {/* Artery & Vein branches */}
            <path d="M 78 40 Q 64 44 56 46" stroke="url(#badgeArteryGrad)" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 80 54 Q 66 52 56 50" stroke="url(#badgeVeinGrad)" strokeWidth="2.5" strokeLinecap="round" />
            {/* Ureter with filtration glow */}
            <path d="M 58 56 Q 62 72 65 92" stroke="#34d399" strokeWidth="2" strokeDasharray="3 4" className="animate-renal-flow" />
          </svg>
        </div>
        <div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">Renal Physiology</span>
          </div>
          <p className="text-xs font-semibold text-white">DM Nephrology Specialization</p>
          <p className="text-[10px] text-emerald-200/70">Kidney Failure • Dialysis • Hypertension</p>
        </div>
      </div>
    );
  }

  // Showcase Variant: World-class interactive medical illustration
  return (
    <div className={`relative bg-gradient-to-b from-forest-900/90 via-forest-950 to-slate-950 border border-emerald-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl ${className}`}>
      {/* Background ambient radial glow */}
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-emerald-900/60 relative z-10">
        <div>
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-3 py-1 rounded-full text-xs font-medium mb-2">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Classy Anatomical Visualizer</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            The Precision of Human Kidney Physiology
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100/70 mt-1 max-w-xl">
            Interactive clinical schematic illustrating glomerular filtration, medullary concentration, and vascular perfusion managed under DM Nephrology care.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-forest-900/80 border border-emerald-500/20 px-3.5 py-2 rounded-xl text-xs text-emerald-300">
          <Info className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Click any hotspot to explore function</span>
        </div>
      </div>

      {/* Main Grid: Interactive Graphic + Clinical Node Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6 relative z-10">
        
        {/* SVG Drawing Canvas */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
          <div className="w-full max-w-[480px] aspect-[1.15/1] relative flex items-center justify-center">
            
            <svg
              viewBox="0 0 500 440"
              className="w-full h-full drop-shadow-[0_0_25px_rgba(16,185,129,0.22)] select-none"
            >
              <defs>
                {/* Kidney tissue gradient */}
                <radialGradient id="kidneyParenchyma" cx="45%" cy="45%" r="60%">
                  <stop offset="0%" stopColor="#0d4a34" />
                  <stop offset="60%" stopColor="#062d1f" />
                  <stop offset="100%" stopColor="#021c12" />
                </radialGradient>

                {/* Cortex outer rim glow */}
                <linearGradient id="cortexRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="50%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>

                {/* Artery gradient */}
                <linearGradient id="arteryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>

                {/* Vein gradient */}
                <linearGradient id="veinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>

                {/* Medullary pyramid fill */}
                <linearGradient id="pyramidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(16, 185, 129, 0.28)" />
                  <stop offset="100%" stopColor="rgba(6, 78, 59, 0.08)" />
                </linearGradient>

                {/* Glow filter */}
                <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Anatomical Left Kidney Contour (Right from viewer's perspective) */}
              <g className="animate-organ-breath">
                {/* Kidney Parenchyma Base Fill */}
                <path
                  d="M 210 60
                     C 105 85 80 200 110 290
                     C 135 375 200 405 255 385
                     C 285 370 280 320 260 270
                     C 235 220 245 150 250 110
                     C 255 80 235 55 210 60 Z"
                  fill="url(#kidneyParenchyma)"
                  stroke="url(#cortexRim)"
                  strokeWidth="3.5"
                  className="transition duration-500"
                />

                {/* Delicate internal cortex demarcation line */}
                <path
                  d="M 205 75
                     C 120 98 100 200 125 280
                     C 148 355 200 380 245 365
                     C 265 352 260 315 245 268
                     C 225 215 235 150 240 115 Z"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                  strokeDasharray="4 4"
                />

                {/* Renal Medullary Pyramids (anatomical triangles with apex toward pelvis) */}
                {/* Pyramid 1 - Upper Pole */}
                <path
                  d="M 180 110 L 225 145 L 175 145 Z"
                  fill="url(#pyramidGrad)"
                  stroke="#34d399"
                  strokeWidth="1"
                  strokeOpacity="0.6"
                />
                {/* Pyramid 2 - Mid Upper */}
                <path
                  d="M 140 170 L 210 185 L 160 215 Z"
                  fill="url(#pyramidGrad)"
                  stroke="#34d399"
                  strokeWidth="1"
                  strokeOpacity="0.6"
                />
                {/* Pyramid 3 - Mid Lower */}
                <path
                  d="M 145 240 L 215 230 L 170 275 Z"
                  fill="url(#pyramidGrad)"
                  stroke="#34d399"
                  strokeWidth="1"
                  strokeOpacity="0.6"
                />
                {/* Pyramid 4 - Lower Pole */}
                <path
                  d="M 185 320 L 225 285 L 210 335 Z"
                  fill="url(#pyramidGrad)"
                  stroke="#34d399"
                  strokeWidth="1"
                  strokeOpacity="0.6"
                />

                {/* Minor & Major Calyces converging to Renal Pelvis */}
                <path
                  d="M 225 145 Q 240 180 250 210 Q 255 250 240 280"
                  fill="none"
                  stroke="#6ee7b7"
                  strokeWidth="2.5"
                  strokeOpacity="0.75"
                />

                {/* Renal Pelvis Funnel */}
                <path
                  d="M 245 190 Q 275 220 260 270 Q 250 285 248 305"
                  fill="rgba(52, 211, 153, 0.12)"
                  stroke="#34d399"
                  strokeWidth="2"
                />

                {/* Ureter carrying filtered urine down to bladder */}
                <path
                  d="M 252 290 C 265 330 260 380 270 435"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Flow animation down Ureter */}
                <path
                  d="M 252 290 C 265 330 260 380 270 435"
                  fill="none"
                  stroke="#a7f3d0"
                  strokeWidth="2.5"
                  className="animate-renal-flow"
                />

                {/* Renal Artery System (Aorta to Kidney Hilum) */}
                <path
                  d="M 400 160 C 350 160 310 185 270 185"
                  fill="none"
                  stroke="url(#arteryGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  filter="url(#softGlow)"
                />
                {/* Interlobar Artery Branches */}
                <path d="M 270 185 Q 235 155 210 135" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M 270 185 Q 225 190 180 180" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M 270 185 Q 235 220 195 245" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
                {/* Pulsing blood flow in artery */}
                <path
                  d="M 400 160 C 350 160 310 185 270 185"
                  fill="none"
                  stroke="#fef08a"
                  strokeWidth="2"
                  className="animate-renal-flow"
                />

                {/* Renal Vein System (Purified blood leaving Kidney) */}
                <path
                  d="M 265 225 C 310 225 350 205 400 205"
                  fill="none"
                  stroke="url(#veinGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  filter="url(#softGlow)"
                />
                {/* Interlobar Vein Branches */}
                <path d="M 265 225 Q 230 240 185 260" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                <path d="M 265 225 Q 235 270 215 310" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                {/* Venous flow animation */}
                <path
                  d="M 265 225 C 310 225 350 205 400 205"
                  fill="none"
                  stroke="#e0f2fe"
                  strokeWidth="2"
                  className="animate-renal-flow-reverse"
                />

                {/* Nephron Glomerulus Micro-Callout Circle */}
                <g transform="translate(145, 140)">
                  <circle cx="0" cy="0" r="14" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="7" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="2 3" className="animate-spin" />
                  <circle cx="0" cy="0" r="2.5" fill="#34d399" />
                </g>
              </g>

              {/* Interactive Hotspot Nodes */}
              {interactive && NODES.map((node) => {
                const isSelected = selectedNode.id === node.id;
                const isHovered = hoveredNode === node.id;
                return (
                  <g
                    key={node.id}
                    className="cursor-pointer transition-transform duration-300"
                    onClick={() => setSelectedNode(node)}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Pulsing ring on active */}
                    {isSelected && (
                      <circle
                        cx={node.coordinates.x}
                        cy={node.coordinates.y}
                        r="18"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                        className="animate-spin"
                      />
                    )}
                    {/* Hover beacon */}
                    <circle
                      cx={node.coordinates.x}
                      cy={node.coordinates.y}
                      r={isSelected ? 10 : isHovered ? 9 : 7}
                      fill={isSelected ? '#10b981' : isHovered ? '#34d399' : '#064e3b'}
                      stroke={isSelected ? '#ffffff' : '#6ee7b7'}
                      strokeWidth="2"
                      className="transition-all duration-200"
                      filter="url(#softGlow)"
                    />
                    <circle
                      cx={node.coordinates.x}
                      cy={node.coordinates.y}
                      r="3"
                      fill="#ffffff"
                    />
                  </g>
                );
              })}

              {/* Anatomy Key Labels */}
              <text x="405" y="152" fill="#f59e0b" fontSize="11" fontWeight="700" letterSpacing="0.5">RENAL ARTERY (Aorta Inflow)</text>
              <text x="405" y="222" fill="#38bdf8" fontSize="11" fontWeight="700" letterSpacing="0.5">RENAL VEIN (Purified Outflow)</text>
              <text x="280" y="425" fill="#34d399" fontSize="11" fontWeight="700" letterSpacing="0.5">URETER (Peristaltic Drain)</text>
            </svg>
          </div>

          {/* Quick telemetry indicators */}
          <div className="grid grid-cols-3 gap-3 w-full mt-2 pt-4 border-t border-emerald-900/40 text-center">
            <div className="p-2.5 rounded-xl bg-forest-900/60 border border-emerald-500/15">
              <span className="text-[10px] text-emerald-300/80 block uppercase tracking-wider">Daily Filtration</span>
              <span className="text-base sm:text-lg font-bold text-white font-mono">~180 Liters</span>
            </div>
            <div className="p-2.5 rounded-xl bg-forest-900/60 border border-emerald-500/15">
              <span className="text-[10px] text-emerald-300/80 block uppercase tracking-wider">Nephrons / Kidney</span>
              <span className="text-base sm:text-lg font-bold text-emerald-400 font-mono">1.2 Million</span>
            </div>
            <div className="p-2.5 rounded-xl bg-forest-900/60 border border-emerald-500/15">
              <span className="text-[10px] text-emerald-300/80 block uppercase tracking-wider">Cardiac Perfusion</span>
              <span className="text-base sm:text-lg font-bold text-amber-300 font-mono">22% Output</span>
            </div>
          </div>
        </div>

        {/* Selected Anatomy Details Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-forest-900/90 border border-emerald-500/30 backdrop-blur-md shadow-xl transition-all duration-300">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center">
                <selectedNode.icon className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono">
                  {selectedNode.medicalTerm}
                </span>
                <h4 className="text-lg font-bold text-white">
                  {selectedNode.name}
                </h4>
              </div>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed">
              {selectedNode.description}
            </p>

            <div className="mt-4 pt-4 border-t border-emerald-800/60 space-y-2">
              <p className="text-xs font-semibold text-emerald-300">Dr. Pradeep's Clinical Approach:</p>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4">
                <li>Staging with precision eGFR and urine Albumin-to-Creatinine Ratio (uACR).</li>
                <li>Preservation of remaining nephrons through hemodynamic BP and RAAS blockade.</li>
                <li>Tailored dietary sodium, potassium, and phosphorus moderation.</li>
              </ul>
            </div>
          </div>

          {/* Quick selection tabs - Touch optimized */}
          <div className="flex flex-wrap gap-2 pt-1">
            {NODES.map((n) => (
              <button
                key={n.id}
                onClick={() => setSelectedNode(n)}
                className={`text-xs px-3.5 py-2.5 rounded-xl border transition active:scale-95 min-h-[42px] font-semibold ${
                  selectedNode.id === n.id
                    ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md shadow-emerald-500/20'
                    : 'bg-forest-900/80 text-slate-200 border-emerald-500/20 hover:border-emerald-400/50 hover:text-white'
                }`}
              >
                {n.name.split('&')[0].trim()}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
