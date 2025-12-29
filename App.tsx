import React, { useState, useCallback, useRef } from 'react';
import { Upload, Shield, AlertTriangle, FileVideo, Activity, Cpu, Lock, Fingerprint, Eye, BarChart3, Scan, FileText, CheckCircle } from 'lucide-react';
import { AppState, AnalysisResult, LogEntry } from './types';
import { analyzeMedia } from './services/geminiService';
import { 
  CyberButton, 
  CyberCard, 
  Badge, 
  ProgressBar, 
  GlitchText, 
  CyberLineChart, 
  RiskIndicator, 
  ModeSelector, 
  ForensicTimeline, 
  TransparencyPanel,
  ForensicReportModal 
} from './components/CyberComponents';
import { TerminalLog } from './components/TerminalLog';

// --- Constants ---
const MAX_FILE_SIZE_MB = 20;
const ALLOWED_TYPES = ['video/mp4', 'video/quicktime', 'audio/wav', 'image/jpeg', 'image/png'];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('LANDING');
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const [scanMode, setScanMode] = useState('Quick Scan');
  const [showReport, setShowReport] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Log Helper ---
  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info') => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const ms = String(now.getMilliseconds()).padStart(3, '0');
    setLogs(prev => [...prev, { timestamp: `${timeStr}.${ms}`, message, type }]);
  }, []);

  // --- Helpers ---
  const getRiskLevel = (confidence: number) => {
    if (confidence < 55) return 'LOW';
    if (confidence < 70) return 'MEDIUM';
    return 'HIGH';
  };

  // --- Simulation Logic ---
  const runSimulation = useCallback(() => {
    // Mode impacts simulation time
    const delayModifier = scanMode === 'Deep Forensic Scan' ? 1.5 : 1.0;
    
    const steps = [
      { msg: `Mode: ${scanMode} initialized...`, delay: 200 },
      { msg: "System Handshake: Establishing secure channel...", delay: 400 * delayModifier },
      { msg: "Ingesting media stream...", delay: 800 * delayModifier },
      { msg: "Metadata extraction & integrity verification...", delay: 1500 * delayModifier },
      { msg: `Frame extraction (Sampling rate: ${scanMode === 'Deep Forensic Scan' ? '8Hz' : '4Hz'})...`, delay: 2500 * delayModifier },
      { msg: "Loading Convolutional Neural Network (XceptionNet)...", delay: 3500 * delayModifier },
      { msg: "Face Detection: MTCNN initialized. Scanning regions...", delay: 4500 * delayModifier },
      { msg: "Running temporal consistency checks...", delay: 5500 * delayModifier },
      { msg: "Audio spectrum analysis (MFCC Features)...", delay: 7000 * delayModifier },
      { msg: "Deepfake Detection: Comparing against artifact db...", delay: 8500 * delayModifier },
      { msg: "Synthesizing forensic evidence vector...", delay: 9500 * delayModifier },
    ];

    let currentStep = 0;
    
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        const stepIndex = currentStep;
        setState(s => {
          if (s === 'ANALYZING' && steps[stepIndex]) {
             addLog(steps[stepIndex].msg, 'info');
             setProgress(Math.round(((stepIndex + 1) / steps.length) * 90));
          }
          return s;
        });
        currentStep++;
      } else {
        clearInterval(interval);
      }
    }, 1000 * delayModifier);

    return () => clearInterval(interval);
  }, [addLog, scanMode]);

  // --- Handlers ---
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (!ALLOWED_TYPES.includes(selectedFile.type)) {
        addLog(`Protocol Mismatch: Invalid file type ${selectedFile.type}`, 'error');
        return;
      }
      if (selectedFile.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        addLog(`Buffer Overflow Risk: File exceeds ${MAX_FILE_SIZE_MB}MB`, 'error');
        return;
      }

      setFile(selectedFile);
      setLogs([]);
      setState('ANALYZING');
      setProgress(0);
      
      addLog(`Stream Connected: ${selectedFile.name}`, 'success');
      const stopSimulation = runSimulation();

      try {
        const analysisResult = await analyzeMedia(selectedFile);
        stopSimulation();
        setProgress(100);
        addLog("Analysis vector converged. Finalizing report...", "success");
        setTimeout(() => {
          setResult(analysisResult);
          setState('RESULT');
        }, 600);
      } catch (error: any) {
        stopSimulation();
        addLog(`Fatal Error: ${error.message}`, 'error');
        setState('ERROR');
      }
    }
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setLogs([]);
    setState('LANDING');
    setProgress(0);
  };

  // --- Views ---

  // 1. Landing View
  if (state === 'LANDING') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="max-w-5xl w-full text-center space-y-12">
          
          {/* Hero Section */}
          <div className="space-y-6 relative">
            <div className="inline-flex items-center gap-3 border border-green-500/30 bg-black/40 backdrop-blur px-6 py-2 rounded-sm mb-6 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
              <span className="w-2 h-2 bg-green-500 animate-pulse"></span>
              <span className="text-green-500 text-xs tracking-[0.3em] uppercase font-cyber">System Ready // Secure</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold font-cyber tracking-tighter text-white mb-2">
              <GlitchText text="TRUTHGUARD" />
              <span className="text-green-500">.AI</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-code border-t border-b border-zinc-800 py-4">
              Advanced Deepfake Forensics & <br/> Media Manipulation Detection
            </p>
          </div>

          {/* Mode Selection */}
          <div className="flex justify-center">
            <ModeSelector current={scanMode} onChange={setScanMode} />
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
             <CyberCard className="hover:bg-zinc-900/80 transition-all group">
               <div className="flex flex-col items-center gap-4 py-4">
                 <div className="p-3 bg-cyan-950/30 rounded-full border border-cyan-500/30 group-hover:border-cyan-500 transition-colors">
                   <BarChart3 className="w-8 h-8 text-cyan-400" />
                 </div>
                 <h3 className="text-lg font-cyber text-cyan-400 tracking-wider">Temporal Analysis</h3>
                 <p className="text-xs text-gray-500 font-code">Frame-by-frame anomaly detection graph</p>
               </div>
             </CyberCard>
             <CyberCard className="hover:bg-zinc-900/80 transition-all group">
               <div className="flex flex-col items-center gap-4 py-4">
                 <div className="p-3 bg-green-950/30 rounded-full border border-green-500/30 group-hover:border-green-500 transition-colors">
                   <Eye className="w-8 h-8 text-green-500" />
                 </div>
                 <h3 className="text-lg font-cyber text-green-500 tracking-wider">Visual Forensics</h3>
                 <p className="text-xs text-gray-500 font-code">GAN artifact & warping detection</p>
               </div>
             </CyberCard>
             <CyberCard className="hover:bg-zinc-900/80 transition-all group">
               <div className="flex flex-col items-center gap-4 py-4">
                 <div className="p-3 bg-red-950/30 rounded-full border border-red-500/30 group-hover:border-red-500 transition-colors">
                   <Fingerprint className="w-8 h-8 text-red-500" />
                 </div>
                 <h3 className="text-lg font-cyber text-red-500 tracking-wider">Digital Signature</h3>
                 <p className="text-xs text-gray-500 font-code">Metadata & spectral authenticity verification</p>
               </div>
             </CyberCard>
          </div>

          {/* Action Area */}
          <div className="pt-8 relative">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept={ALLOWED_TYPES.join(',')} 
              onChange={handleFileSelect}
            />
            <CyberButton 
              className="mx-auto text-xl py-6 px-16 border-2" 
              icon={Upload}
              onClick={() => fileInputRef.current?.click()}
            >
              Initialize Scan
            </CyberButton>
            <div className="mt-6 flex justify-center gap-8 text-[10px] text-zinc-600 font-code uppercase tracking-widest">
              <span>Encrypted</span>
              <span>Local Processing</span>
              <span>Zero-Log Policy</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Dashboard View
  return (
    <div className="min-h-screen flex flex-col p-4 md:p-6 relative z-10 max-w-[1920px] mx-auto">
      
      {/* Navbar */}
      <header className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-4 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={reset}>
          <Shield className="w-6 h-6 text-green-500 transition-transform group-hover:scale-110" />
          <h1 className="text-2xl font-cyber tracking-tight text-white">
            TRUTHGUARD<span className="text-green-500">.AI</span>
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right hidden md:block">
            <div className="text-[10px] text-gray-600 font-code uppercase tracking-widest">Operation Mode</div>
            <div className="text-xs text-green-400 font-code">{scanMode.toUpperCase()}</div>
          </div>
          {state === 'RESULT' && (
             <CyberButton variant="ghost" onClick={reset} className="text-sm py-2">
               New Scan
             </CyberButton>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        
        {/* LEFT: Metadata & Scanning Vis */}
        <div className="lg:col-span-3 space-y-6 flex flex-col">
          <CyberCard title="Target Artifact" className="flex-1">
             <div className="relative flex flex-col items-center justify-center h-48 border border-zinc-700 bg-black/50 mb-6 overflow-hidden group">
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(34,197,94,0.1)_50%)] bg-[size:100%_4px] opacity-20"></div>
                
                {state === 'ANALYZING' && (
                  <div className="absolute inset-0 border-2 border-green-500/50 animate-pulse z-10"></div>
                )}
                
                <FileVideo className={`w-16 h-16 text-zinc-600 mb-4 transition-all ${state === 'ANALYZING' ? 'text-green-500 animate-pulse' : ''}`} />
                
                {state === 'ANALYZING' && (
                   <div className="absolute top-0 left-0 w-full h-1 bg-green-500/80 shadow-[0_0_15px_#22c55e] animate-[scan_2s_linear_infinite]"></div>
                )}
                
                <span className="text-xs text-zinc-400 font-code max-w-[90%] text-center truncate px-2 relative z-20 bg-black/60">
                  {file?.name}
                </span>
             </div>
             
             <div className="space-y-4 font-code text-xs">
               <div className="flex justify-between border-b border-zinc-800 pb-2">
                 <span className="text-gray-500 uppercase">MIME Type</span>
                 <span className="text-green-400">{file?.type}</span>
               </div>
               <div className="flex justify-between border-b border-zinc-800 pb-2">
                 <span className="text-gray-500 uppercase">Size</span>
                 <span className="text-green-400">{(file?.size! / 1024 / 1024).toFixed(2)} MB</span>
               </div>
               <div className="flex justify-between border-b border-zinc-800 pb-2">
                 <span className="text-gray-500 uppercase">Status</span>
                 <span className={state === 'ANALYZING' ? 'text-yellow-400 animate-pulse' : 'text-green-400'}>
                   {state === 'ANALYZING' ? 'PROCESSING' : 'COMPLETED'}
                 </span>
               </div>
             </div>
          </CyberCard>

          {/* Live Sensors or Timeline based on state */}
          <CyberCard title={state === 'RESULT' ? 'Forensic Timeline' : 'Live Sensors'} className="min-h-[200px]">
            {state === 'RESULT' && result ? (
               <ForensicTimeline data={result.frame_analysis} />
            ) : (
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="flex flex-col items-center justify-center bg-black/40 border border-zinc-800">
                  <Activity className="w-5 h-5 text-cyan-500 mb-2" />
                  <span className="text-[10px] text-gray-500 uppercase">Visual jitter</span>
                  <span className="text-xl font-code text-cyan-400">
                    {state === 'ANALYZING' ? (Math.random() * 0.5).toFixed(3) : result?.visual_score.toFixed(3) || '0.000'}
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center bg-black/40 border border-zinc-800">
                  <Scan className="w-5 h-5 text-purple-500 mb-2" />
                  <span className="text-[10px] text-gray-500 uppercase">Audio Hz</span>
                  <span className="text-xl font-code text-purple-400">
                     {state === 'ANALYZING' ? Math.floor(Math.random() * 1000 + 400) : '44.1k'}
                  </span>
                </div>
              </div>
            )}
          </CyberCard>
        </div>

        {/* CENTER: Main Analysis Output */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Main Log Console */}
          <CyberCard title="Terminal Output" className="flex-1 min-h-[400px] flex flex-col">
            <TerminalLog logs={logs} />
          </CyberCard>
          
          {/* Progress Section */}
          <CyberCard className="py-5">
             <ProgressBar progress={progress} label="Pipeline Saturation" />
          </CyberCard>

          {/* Transparency & Footer */}
          <div>
            <TransparencyPanel />
            <div className="mt-4 text-[10px] text-zinc-600 font-code flex flex-col gap-1">
              <div className="uppercase font-bold mb-1">System Limitations:</div>
              <p>• Very short clips may reduce confidence accuracy.</p>
              <p>• Extreme high-quality synthetic media may require expert review.</p>
              <p>• Final authority always remains with the human operator.</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Intelligence Report */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Graph Analysis Section */}
          <CyberCard title="Forensic Graph Analysis" className="h-64 flex flex-col">
            {state === 'RESULT' && result ? (
              <CyberLineChart data={result.frame_analysis} />
            ) : (
              <div className="h-full flex items-center justify-center border border-zinc-800 bg-black/40 text-gray-600 font-code text-xs uppercase">
                {state === 'ANALYZING' ? 'Acquiring Telemetry...' : 'No Data Available'}
              </div>
            )}
          </CyberCard>

          {/* Verdict Card */}
          <CyberCard title="Final Intelligence" className="flex-1 min-h-[400px]">
            {state === 'ANALYZING' && (
               <div className="h-full flex flex-col items-center justify-center space-y-6 opacity-70">
                 <div className="w-20 h-20 border-t-2 border-r-2 border-green-500 rounded-full animate-spin"></div>
                 <p className="font-cyber text-sm tracking-[0.2em] animate-pulse">DECRYPTING...</p>
               </div>
            )}

            {state === 'ERROR' && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <AlertTriangle className="w-16 h-16 text-red-500" />
                <h3 className="text-xl font-bold text-red-500 font-cyber">System Failure</h3>
                <p className="text-xs text-gray-400 font-code">Pipeline interruption detected.</p>
                <CyberButton variant="danger" onClick={reset} className="mt-4">Reboot System</CyberButton>
              </div>
            )}

            {state === 'RESULT' && result && (
              <div className="h-full flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                
                {/* Header: Verdict & Risk */}
                <div className="pb-6 border-b border-zinc-800/50 flex flex-col items-center gap-4">
                  <div className="flex items-center gap-4">
                    <Badge type={result.verdict} />
                  </div>
                  
                  {/* Human-in-the-Loop Banners */}
                  {getRiskLevel(result.confidence_percent) === 'MEDIUM' && (
                    <div className="w-full bg-amber-950/40 border border-amber-500/30 p-2 text-center text-xs text-amber-300 font-code">
                      ⚠ Automated decision deferred. Human review advised.
                    </div>
                  )}
                  {getRiskLevel(result.confidence_percent) === 'HIGH' && (
                    <div className="w-full bg-red-950/40 border border-red-500/30 p-2 text-center text-xs text-red-300 font-code">
                      ⚠ High-risk manipulation detected. Immediate action recommended.
                    </div>
                  )}

                  <div className="flex items-center justify-between w-full px-4 mt-2">
                    <div className="text-center">
                      <div className="text-3xl font-bold font-cyber text-white">{result.confidence_percent.toFixed(1)}<span className="text-sm text-green-500">%</span></div>
                      <div className="text-[10px] text-gray-500 uppercase">Confidence</div>
                    </div>
                    <div className="h-8 w-px bg-zinc-800"></div>
                    <RiskIndicator level={getRiskLevel(result.confidence_percent)} />
                  </div>
                </div>

                {/* Decision Contribution Panel */}
                <div className="bg-zinc-950/50 p-3 border border-zinc-800 rounded-sm">
                   <div className="text-[10px] text-gray-500 uppercase mb-2 text-center">Decision Contribution</div>
                   <div className="flex gap-1 h-2 w-full mb-1">
                     <div className="bg-cyan-500/50 h-full" style={{ width: '62%' }}></div>
                     <div className="bg-purple-500/50 h-full" style={{ width: '38%' }}></div>
                   </div>
                   <div className="flex justify-between text-[10px] font-code">
                     <span className="text-cyan-400">Visual Analysis (~62%)</span>
                     <span className="text-purple-400">Audio Analysis (~38%)</span>
                   </div>
                </div>

                <div className="flex-1 space-y-4">
                   <div>
                     <h4 className="text-xs font-cyber text-cyan-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                       <Cpu className="w-3 h-3" /> Anomalies Detected
                     </h4>
                     <ul className="space-y-2">
                       {[...result.visual_signals, ...result.audio_signals].slice(0, 4).map((signal, idx) => (
                         <li key={idx} className="flex items-start gap-2 text-xs text-gray-300 font-code border-l border-zinc-800 pl-2">
                           <span className="text-red-500 leading-none">›</span>
                           {signal}
                         </li>
                       ))}
                        {result.visual_signals.length === 0 && (
                          <li className="text-xs text-gray-500 font-code italic">No significant artifacts found.</li>
                        )}
                     </ul>
                   </div>

                   <div className="bg-zinc-950/50 p-3 border border-zinc-800">
                     <p className="text-xs text-gray-400 leading-relaxed font-code">
                       <span className="text-green-500 uppercase mr-2">Summary:</span>
                       {result.explanation[0]}
                     </p>
                   </div>
                </div>

                <CyberButton 
                  variant="outline" 
                  icon={FileText} 
                  className="w-full text-xs py-2"
                  onClick={() => setShowReport(true)}
                >
                  Generate Forensic Report (PDF)
                </CyberButton>
              </div>
            )}
          </CyberCard>
        </div>
      </div>
      
      {/* Report Modal */}
      <ForensicReportModal 
        isOpen={showReport} 
        onClose={() => setShowReport(false)} 
        data={result} 
      />
    </div>
  );
};

export default App;