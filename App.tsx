
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CameraFeed, CameraFeedHandle } from './components/CameraFeed';
import { HUD } from './components/HUD';
import { analyzeTacticalAsset } from './services/azureService';
import { AnalysisResult, HistoryItem } from './types';

export default function App() {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  const [isLiveMode, setIsLiveMode] = useState(false);

  const cameraRef = useRef<CameraFeedHandle>(null);
  const uploadActionRef = useRef<() => void>(() => {});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            setResult(null);
            setIsLiveMode(false);
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleImageSelected = async (base64: string, mimeType: string) => {
    setIsScanning(true);
    setResult(null);
    setSelectedImage(`data:${mimeType};base64,${base64}`);
    try {
      const tacticalResult = await analyzeTacticalAsset(base64, mimeType);
      setResult(tacticalResult);
      setHistory(prev => [{ ...tacticalResult, id: crypto.randomUUID(), timestamp: Date.now(), thumbnail: `data:${mimeType};base64,${base64}` }, ...prev]);
    } catch (error) {
      console.error("Analysis Failed", error);
    } finally {
      setIsScanning(false);
    }
  };

  const handleCapture = () => {
    const base64 = cameraRef.current?.captureFrame();
    if (base64) {
      handleImageSelected(base64, 'image/jpeg');
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white cursor-default">
      {/* Vision Pro Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="starfield" />
        <div className="perspective-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60" />
      </div>

      <div className="relative z-10 w-full h-full">
        <CameraFeed 
          ref={cameraRef}
          isLive={isLiveMode}
          onImageSelected={handleImageSelected} 
          bindTrigger={(actions) => { uploadActionRef.current = actions.upload; }}
        />
        
        <HUD 
          isScanning={isScanning}
          result={result}
          onReset={() => { setResult(null); setSelectedImage(null); setIsLiveMode(false); }}
          selectedImage={selectedImage}
          onUpload={() => uploadActionRef.current()}
          onCamera={() => setIsLiveMode(!isLiveMode)}
          onCapture={handleCapture}
          isLive={isLiveMode}
        />
        
        {!result && !isLiveMode && (
            <div className="absolute top-10 left-10 z-40 pointer-events-none opacity-20 text-[10px] font-mono text-white uppercase tracking-[0.5em] animate-pulse">
                Spatial Recon Active // System Nominal
            </div>
        )}
      </div>
    </div>
  );
}
