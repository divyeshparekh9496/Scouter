
import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import { Crosshair } from 'lucide-react';

interface CameraFeedProps {
  onImageSelected: (base64: string, mimeType: string) => void;
  bindTrigger: (actions: { upload: () => void; camera: () => void }) => void;
  isLive: boolean;
}

export interface CameraFeedHandle {
  captureFrame: () => string | null;
}

export const CameraFeed = forwardRef<CameraFeedHandle, CameraFeedProps>(({ 
  onImageSelected, 
  bindTrigger,
  isLive
}, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    bindTrigger({
      upload: () => inputRef.current?.click(),
      camera: () => {}
    });
  }, [bindTrigger]);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const startStream = async () => {
      if (isLive && videoRef.current) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }
          });
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        } catch (err) {
          console.error("Camera access denied", err);
        }
      }
    };

    const stopStream = () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
      }
      if (videoRef.current) videoRef.current.srcObject = null;
    };

    if (isLive) startStream();
    else stopStream();

    return () => stopStream();
  }, [isLive]);

  useImperativeHandle(ref, () => ({
    captureFrame: () => {
      if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            return canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
        }
      }
      return null;
    }
  }));

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const [header, base64] = result.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1] || 'image/jpeg';
        onImageSelected(base64, mimeType);
      };
      reader.readAsDataURL(file);
    }
    event.target.value = '';
  };

  return (
    <div className="absolute inset-0 bg-black overflow-hidden flex items-center justify-center">
      <canvas ref={canvasRef} className="hidden" />
      <input ref={inputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

      <video 
        ref={videoRef}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isLive ? 'opacity-80 mix-blend-screen' : 'opacity-0'}`}
        playsInline muted autoPlay
      />
      
      <div className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${isLive ? 'opacity-20' : 'opacity-100'}`}>
          <div className="perspective-grid" />
          <div className="starfield" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 border-[40px] border-black/20 blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient(circle, transparent 40%, black 100%) opacity-40" />
      </div>
    </div>
  );
});
