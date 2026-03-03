
import React from 'react';
import { AnalysisResult } from '../types';
import { 
  X, Camera, ShieldAlert, Upload, Image as ImageIcon, Zap, Target
} from 'lucide-react';
import { ChatInterface } from './ChatInterface';
import { DraggablePanel } from './DraggablePanel';

interface HUDProps {
  isScanning: boolean;
  result: AnalysisResult | null;
  onReset: () => void;
  selectedImage: string | null;
  onUpload: () => void;
  onCamera: () => void;
  onCapture: () => void;
  isLive?: boolean;
}

export const HUD: React.FC<HUDProps> = ({ 
  isScanning, result, onReset, selectedImage, onUpload, onCamera, onCapture, isLive = false
}) => {
  if (isScanning) {
    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md">
            <div className="glass-panel p-12 flex flex-col items-center gap-8 border-white/20 w-[450px] animate-float">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-white/10 border-t-white rounded-full animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Zap className="w-8 h-8 text-white animate-pulse" />
                    </div>
                </div>
                <div className="text-center">
                    <div className="text-white font-semibold tracking-[0.2em] text-lg mb-2 uppercase">Processing Intel</div>
                    <div className="text-xs text-white/50 font-mono uppercase tracking-widest">Decoding Visual Cues</div>
                </div>
            </div>
        </div>
    );
  }

  if (!result && !isLive) {
      return (
        <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none">
            <div className="pointer-events-auto glass-panel p-16 flex flex-col items-center gap-12 max-w-3xl w-full animate-in zoom-in-95 duration-700">
                <div className="text-center space-y-4">
                    <div className="flex items-center justify-center gap-4">
                        <div className="p-4 spatial-button">
                            <Zap className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-6xl font-bold text-white tracking-tight">Vision Recon</h1>
                    </div>
                    <p className="text-white/60 text-sm font-medium tracking-widest uppercase">Spatial Intelligence System</p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 w-full">
                    <button onClick={onCamera} className="group relative p-12 glass-panel flex flex-col items-center gap-6 hover:bg-white/10 border-white/10 hover:border-white/30 transition-all">
                        <div className="p-6 spatial-button group-hover:bg-white/20">
                            <Camera className="w-12 h-12 text-white" />
                        </div>
                        <div className="text-center">
                            <span className="block text-xl font-semibold text-white mb-1">Live View</span>
                            <span className="text-xs text-white/40 font-mono uppercase tracking-widest">Spatial Capture</span>
                        </div>
                    </button>
                    <button onClick={onUpload} className="group relative p-12 glass-panel flex flex-col items-center gap-6 hover:bg-white/10 border-white/10 hover:border-white/30 transition-all">
                        <div className="p-6 spatial-button group-hover:bg-white/20">
                            <Upload className="w-12 h-12 text-white" />
                        </div>
                        <div className="text-center">
                            <span className="block text-xl font-semibold text-white mb-1">Import Intel</span>
                            <span className="text-xs text-white/40 font-mono uppercase tracking-widest">File Analysis</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
      );
  }

  return (
    <div className="absolute inset-0 z-40 pointer-events-none overflow-hidden">
        {isLive && !result && (
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 pointer-events-auto">
                <button 
                    onClick={onCapture}
                    className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center bg-white/5 hover:bg-white/20 transition-all hover:scale-110 active:scale-90 group shadow-2xl"
                >
                    <div className="w-16 h-16 rounded-full bg-white/20 group-hover:bg-white/40 transition-colors flex items-center justify-center">
                        <Target className="w-10 h-10 text-white" />
                    </div>
                </button>
            </div>
        )}

        {result && (
            <DraggablePanel 
                initialPosition={{ x: window.innerWidth / 2 - 350, y: window.innerHeight / 2 - 350 }}
                className="w-[700px] h-[800px] pointer-events-auto flex flex-col border-white/10"
                headerContent={
                    <div className="flex justify-between items-center w-full px-4 py-2">
                        <div className="flex items-center gap-3">
                            <ImageIcon className="w-4 h-4 text-white/60" />
                            <span className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                                {result.asset}
                            </span>
                        </div>
                        <button onClick={onReset} className="spatial-button p-2 hover:bg-white/20">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                }
            >
                <div className="flex-1 relative bg-black/20 overflow-hidden flex flex-col rounded-b-[2.5rem]">
                    <ChatInterface result={result} image={selectedImage} isLive={false} />
                </div>
            </DraggablePanel>
        )}

        {result && (
            <DraggablePanel
                initialPosition={{ x: 60, y: 120 }}
                className="w-96 h-auto pointer-events-auto flex flex-col border-white/10"
                headerContent={
                    <div className="flex items-center gap-3 text-white/60 px-4 py-2">
                        <ShieldAlert className="w-4 h-4" />
                        <span className="text-xs font-semibold tracking-widest uppercase">Entity Data</span>
                    </div>
                }
            >
                <div className="p-8 space-y-8">
                    <div className={`p-6 rounded-3xl border ${result.hazard_level === 'SAFE' ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-red-500/10 border-red-500/20'} animate-in slide-in-from-left-4`}>
                        <div className="flex items-center gap-3 font-bold text-sm mb-2">
                            <ShieldAlert className="w-5 h-5" /> 
                            <span className={result.hazard_level === 'SAFE' ? 'text-emerald-400' : 'text-red-400'}>
                                STATUS: {result.hazard_level}
                            </span>
                        </div>
                        <div className="text-xs text-white/60 font-mono uppercase tracking-widest">
                            Class: {result.category}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="text-xs font-semibold text-white/40 uppercase tracking-[0.2em]">Description</div>
                        <div className="text-sm text-white/90 leading-relaxed bg-white/5 p-6 rounded-3xl border border-white/10">
                            {result.description}
                        </div>
                    </div>

                    {result.tactical_metrics && result.tactical_metrics.length > 0 && (
                        <div className="space-y-4">
                            <div className="text-xs font-semibold text-white/40 uppercase tracking-[0.2em]">Metrics</div>
                            <div className="grid grid-cols-1 gap-3">
                                {result.tactical_metrics.map((m, i) => (
                                    <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                                        <span className="text-xs text-white/50 font-medium">{m.label}</span>
                                        <span className="text-sm font-mono text-white font-bold">{m.value} {m.unit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </DraggablePanel>
        )}
    </div>
  );
};
