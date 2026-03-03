
import React, { useState, useRef, useEffect } from 'react';

interface DraggablePanelProps {
  children: React.ReactNode;
  initialPosition?: { x: number; y: number };
  className?: string;
  headerContent?: React.ReactNode;
  isLocked?: boolean;
}

export const DraggablePanel: React.FC<DraggablePanelProps> = ({ 
  children, 
  initialPosition = { x: 0, y: 0 }, 
  className = '',
  headerContent,
  isLocked = false
}) => {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isLocked) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && dragStartRef.current) {
        setPosition({
          x: e.clientX - dragStartRef.current.x,
          y: e.clientY - dragStartRef.current.y
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div 
      className={`absolute glass-panel transition-shadow duration-300 ${isDragging ? 'z-50 shadow-[0_0_30px_rgba(255,255,255,0.1)]' : 'z-10'} ${className}`}
      style={{ 
        transform: `translate(${position.x}px, ${position.y}px)`,
        touchAction: 'none'
      }}
    >
      <div 
        onMouseDown={handleMouseDown}
        className={`cursor-grab active:cursor-grabbing p-3 flex justify-center items-center border-b border-white/5 select-none ${isLocked ? 'cursor-default' : ''}`}
      >
        {!isLocked && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-white/20 rounded-full" />
        )}
        {headerContent}
      </div>
      <div className="h-full">
        {children}
      </div>
    </div>
  );
};
