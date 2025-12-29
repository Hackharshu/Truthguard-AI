import React, { useState } from 'react';
import { LucideIcon, ChevronDown, ChevronUp, FileText, AlertOctagon, AlertTriangle, CheckCircle, Info } from 'lucide-react';

// --- Cyber Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'ghost' | 'outline';
  icon?: LucideIcon;
}

export const CyberButton: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  icon: Icon,
  className = '',
  ...props 
}) => {
  const baseStyle = "font-cyber uppercase tracking-widest px-6 py-3 border transition-all duration-200 flex items-center justify-center gap-2 group relative overflow-hidden clip-path-polygon";
  
  const variants = {
    primary: "border-green-500 text-green-500 hover:bg-green-500/10 hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] active:bg-green-500/20",
    danger: "border-red-500 text-red-500 hover:bg-red-500/10 hover:shadow-[0_0_20px_rgba(239,68,68,0.5)] active:bg-red-500/20",
    ghost: "border-transparent text-gray-400 hover:text-green-400 hover:bg-white/5",
    outline: "border-zinc-700 text-gray-300 hover:border-green-500/50 hover:text-green-400"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {Icon && <Icon className="w-5 h-5" />}
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-current opacity-0 group-hover:opacity-5 transition-opacity" />
      {/* Button corner accents */}
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-current opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-current opacity-50"></div>
    </button>
  );
};

// --- Cyber Card ---
export const CyberCard: React.FC<{ children: React.ReactNode; className?: string; title?: string }> = ({ 
  children, 
  className = '',
  title
}) => {
  return (
    <div className={`relative bg-[#080808]/80 border border-zinc-800 p-6 backdrop-blur-md ${className}`}>
      {/* Tech Corners */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-green-500"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-green-500"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-green-500"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-green-500"></div>
      
      {/* Scanning Line Effect within Card */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-green-500/20 to-transparent"></div>
      
      {title && (
        <div className="absolute -top-3 left-6 bg-black px-3 text-xs font-cyber text-green-500 border border-zinc-800 uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-green-500 animate-pulse"></span>
          {title}
        </div>
      )}
      
      {children}
    </div>
  );
};

// --- Badge ---
export const Badge: React.FC<{ type: 'AUTHENTIC' | 'MANIPULATED' }> = ({ type }) => {
  const isAuthentic = type === 'AUTHENTIC';
  return (
    <div className={`
      inline-flex items-center gap-2 px-6 py-2 border-2
      ${isAuthentic 
        ? 'border-green-500 text-green-500 bg-green-950/30 shadow-[0_0_20px_rgba(34,197,94,0.3)]' 
        : 'border-red-500 text-red-500 bg-red-950/30 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse'
      }
    `}>
      <div className={`w-2 h-2 rounded-sm ${isAuthentic ? 'bg-green-500' : 'bg-red-500'}`} />
      <span className="font-cyber font-bold tracking-[0.2em] text-2xl">{type}</span>
    </div>
  );
};

// --- Risk Indicator ---
export const RiskIndicator: React.FC<{ level: 'LOW' | 'MEDIUM' | 'HIGH' }> = ({ level }) => {
  const colors = {
    LOW: 'text-cyan-400 border-cyan-400 bg-cyan-950/30',
    MEDIUM: 'text-amber-400 border-amber-400 bg-amber-950/30',
    HIGH: 'text-red-500 border-red-500 bg-red-950/30'
  };
  
  const icons = {
    LOW: CheckCircle,
    MEDIUM: AlertTriangle,
    HIGH: AlertOctagon
  };

  const Icon = icons[level];

  return (
    <div className={`flex items-center gap-3 px-4 py-2 border rounded-sm ${colors[level]}`}>
      <Icon className="w-5 h-5" />
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-widest opacity-80">Risk Level</span>
        <span className="font-cyber font-bold text-lg tracking-wider">{level}</span>
      </div>
    </div>
  );
};

// --- Progress Bar ---
export const ProgressBar: React.FC<{ progress: number; label: string }> = ({ progress, label }) => {
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs font-cyber text-green-500/80 mb-1 uppercase tracking-wider">
        <span>{label}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-2 bg-black border border-zinc-800 w-full p-[1px]">
        <div 
          className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] transition-all duration-300 ease-linear relative overflow-hidden"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)] w-1/2 h-full skew-x-[-20deg] animate-[shimmer_1s_infinite]"></div>
        </div>
      </div>
    </div>
  );
};

// --- Glitch Text ---
export const GlitchText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  return (
    <span className={`glitch-text ${className}`} data-text={text}>
      {text}
    </span>
  );
};

// --- Mode Selector ---
export const ModeSelector: React.FC<{ current: string; onChange: (mode: string) => void }> = ({ current, onChange }) => {
  return (
    <div className="flex gap-2 bg-black/50 p-1 border border-zinc-800 rounded-sm">
      {['Quick Scan', 'Deep Forensic Scan'].map(mode => (
        <button
          key={mode}
          onClick={() => onChange(mode)}
          className={`
            px-4 py-2 text-xs font-cyber uppercase tracking-wider transition-all
            ${current === mode 
              ? 'bg-green-500/20 text-green-400 border border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]' 
              : 'text-gray-500 hover:text-gray-300 border border-transparent'
            }
          `}
        >
          {mode}
        </button>
      ))}
    </div>
  );
};

// --- Forensic Timeline ---
interface TimelinePoint { timestamp: string; score: number; anomaly: boolean }
export const ForensicTimeline: React.FC<{ data: TimelinePoint[] }> = ({ data }) => {
  if (!data || data.length === 0) return null;

  // Helper to parse "MM:SS" to seconds
  const parseTime = (t: string) => {
    const [m, s] = t.split(':').map(Number);
    return m * 60 + s;
  };

  const maxTime = parseTime(data[data.length - 1].timestamp);
  
  return (
    <div className="w-full mt-4">
      <div className="flex justify-between text-[10px] text-gray-500 font-code mb-2 uppercase">
        <span>Investigation Timeline</span>
        <span>Duration: {maxTime}s</span>
      </div>
      <div className="relative w-full h-8 bg-black/50 border border-zinc-800 rounded-sm flex items-center px-2">
        {/* Base Line */}
        <div className="absolute w-[98%] h-[2px] bg-zinc-800 left-[1%]"></div>
        
        {/* Markers */}
        {data.map((point, i) => {
          const time = parseTime(point.timestamp);
          const percent = (time / maxTime) * 100;
          
          if (point.anomaly) {
            return (
              <div 
                key={i}
                className="absolute w-3 h-3 bg-red-500 rounded-full border-2 border-black transform -translate-x-1/2 cursor-pointer hover:scale-150 transition-transform group z-10"
                style={{ left: `${percent}%` }}
              >
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-zinc-900 border border-red-500 text-[10px] text-red-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                  {point.timestamp} - Anomaly Detected
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>
      <div className="flex justify-between mt-1 text-[10px] text-zinc-600 font-code">
        <span>00:00</span>
        <span>{data[data.length-1].timestamp}</span>
      </div>
    </div>
  );
};

// --- Transparency Panel ---
export const TransparencyPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-zinc-800 bg-zinc-900/30 mt-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-xs font-cyber text-gray-400 hover:text-green-400 uppercase tracking-widest transition-colors"
      >
        <span className="flex items-center gap-2">
          <Info className="w-4 h-4" />
          Methodology & System Transparency
        </span>
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      
      {isOpen && (
        <div className="p-4 pt-0 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-code text-gray-500 animate-in fade-in slide-in-from-top-2">
          <div className="space-y-2">
            <h5 className="text-gray-300 uppercase">Visual Model</h5>
            <p className="pl-2 border-l border-zinc-700">CNN-based frame and temporal analysis (XceptionNet variant). Detects warping and blending artifacts.</p>
          </div>
          <div className="space-y-2">
            <h5 className="text-gray-300 uppercase">Audio Model</h5>
            <p className="pl-2 border-l border-zinc-700">Spectral and voice-pattern analysis using MFCC extraction. Identifies vocoder artifacts.</p>
          </div>
          <div className="space-y-2">
            <h5 className="text-gray-300 uppercase">Fusion Logic</h5>
            <p className="pl-2 border-l border-zinc-700">Weighted multi-modal decision engine (0.6V / 0.4A). Confidence is ensemble-averaged.</p>
          </div>
          <div className="space-y-2">
            <h5 className="text-gray-300 uppercase">Explainability</h5>
            <p className="pl-2 border-l border-zinc-700">Evidence-based output generation using gradient-weighted class activation mapping (Grad-CAM).</p>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Forensic Report Modal ---
export const ForensicReportModal: React.FC<{ isOpen: boolean; onClose: () => void; data: any }> = ({ isOpen, onClose, data }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-2xl bg-zinc-950 border border-zinc-700 p-8 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">✕</button>
        
        <div className="border-b-2 border-zinc-800 pb-4 mb-6 flex justify-between items-end">
           <div>
             <h2 className="text-2xl font-cyber text-white">FORENSIC ANALYSIS REPORT</h2>
             <p className="text-xs text-gray-500 font-code uppercase">TRUTHGUARD AI // CLASSIFIED</p>
           </div>
           <div className="text-right text-xs font-code text-gray-500">
             <div>Ref: {Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
             <div>{new Date().toLocaleDateString()}</div>
           </div>
        </div>

        <div className="space-y-6 font-code text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-zinc-900 border border-zinc-800">
              <span className="block text-xs text-gray-500 uppercase mb-1">File Name</span>
              <span className="text-white">{data.filename}</span>
            </div>
            <div className="p-3 bg-zinc-900 border border-zinc-800">
              <span className="block text-xs text-gray-500 uppercase mb-1">Verdict</span>
              <span className={data.verdict === 'AUTHENTIC' ? 'text-green-500 font-bold' : 'text-red-500 font-bold'}>{data.verdict}</span>
            </div>
          </div>

          <div className="p-4 border border-zinc-800 bg-zinc-900/50">
             <h3 className="text-xs text-gray-400 uppercase mb-3 border-b border-zinc-800 pb-2">Anomaly Summary</h3>
             <ul className="list-disc list-inside space-y-1 text-gray-300">
               {[...data.visual_signals, ...data.audio_signals].map((s: string, i: number) => (
                 <li key={i}>{s}</li>
               ))}
               {data.visual_signals.length === 0 && <li>No significant anomalies detected.</li>}
             </ul>
          </div>

          <div className="text-xs text-gray-500 border-t border-zinc-800 pt-4 mt-8 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <p>
              DISCLAIMER: This report is generated by an automated AI system and supports human decision-making. 
              It does not constitute standalone legal proof. Final verification by a certified forensic analyst is recommended.
            </p>
          </div>
        </div>
        
        <div className="mt-8 flex justify-end">
          <CyberButton onClick={onClose}>Print Report</CyberButton>
        </div>
      </div>
    </div>
  );
};

// --- Cyber Line Chart (Custom SVG) ---
interface DataPoint { timestamp: string; score: number; anomaly: boolean }
export const CyberLineChart: React.FC<{ data: DataPoint[] }> = ({ data }) => {
  if (!data || data.length === 0) return null;

  // Chart dimensions
  const width = 100; // viewBox units
  const height = 50;
  const padding = 5;

  // Scales
  const maxVal = 1.0;
  const minVal = 0.0;
  const xStep = (width - padding * 2) / (data.length - 1);
  const yScale = (val: number) => height - padding - (val / (maxVal - minVal)) * (height - padding * 2);

  // Generate Path
  const points = data.map((d, i) => `${padding + i * xStep},${yScale(d.score)}`).join(' ');

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between text-[10px] text-gray-500 font-code mb-2 uppercase">
        <span>Manipulation Probability / Time</span>
        <span className="text-red-400">Anomaly Threshold: 0.7</span>
      </div>
      <div className="relative flex-1 min-h-[150px] border border-zinc-800 bg-black/40">
        {/* Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-20 pointer-events-none">
          <div className="border-b border-green-500 w-full h-0"></div>
          <div className="border-b border-green-500 w-full h-0"></div>
          <div className="border-b border-green-500 w-full h-0"></div>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full preserve-3d">
          <defs>
            <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="gradient-alert" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Area under curve */}
          <path 
            d={`${points} L ${width-padding},${height} L ${padding},${height} Z`} 
            fill="url(#gradient)" 
          />
          
          {/* Main Line */}
          <polyline 
            points={points} 
            fill="none" 
            stroke="#22c55e" 
            strokeWidth="0.5" 
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Anomaly Points */}
          {data.map((d, i) => {
            if (d.anomaly) {
              const x = padding + i * xStep;
              const y = yScale(d.score);
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="1.5" fill="#ef4444" className="animate-pulse" />
                  <line x1={x} y1={y} x2={x} y2={height} stroke="#ef4444" strokeWidth="0.2" strokeDasharray="1 1" opacity="0.5" />
                </g>
              );
            }
            return null;
          })}
        </svg>
      </div>
      <div className="flex justify-between mt-1 text-[10px] text-gray-600 font-code">
        <span>{data[0]?.timestamp}</span>
        <span>{data[Math.floor(data.length/2)]?.timestamp}</span>
        <span>{data[data.length-1]?.timestamp}</span>
      </div>
    </div>
  );
};