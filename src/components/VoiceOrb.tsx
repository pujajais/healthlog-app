
import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VoiceOrbProps {
  onRecordingStart?: () => void;
  onRecordingStop?: () => void;
  onRecordingComplete?: (transcript: string) => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

type OrbState = 'idle' | 'listening' | 'processing' | 'success';

export const VoiceOrb: React.FC<VoiceOrbProps> = ({
  onRecordingStart,
  onRecordingStop,
  onRecordingComplete,
  className,
  size = 'lg'
}) => {
  const [state, setState] = useState<OrbState>('idle');
  const [isPressed, setIsPressed] = useState(false);

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-20 h-20',
    lg: 'w-32 h-32 md:w-36 md:h-36'
  };

  const iconSizes = {
    sm: 20,
    md: 24,
    lg: 32
  };

  const handlePress = () => {
    setIsPressed(true);
    if (state === 'idle') {
      setState('listening');
      onRecordingStart?.();
    } else if (state === 'listening') {
      setState('processing');
      onRecordingStop?.();
      
      // Simulate AI processing
      setTimeout(() => {
        setState('success');
        onRecordingComplete?.('Simulated transcript: I have a headache in my left temple, severity 7/10');
        
        // Return to idle after success animation
        setTimeout(() => {
          setState('idle');
        }, 1000);
      }, 2000);
    }
  };

  const handleRelease = () => {
    setIsPressed(false);
  };

  const getIcon = () => {
    switch (state) {
      case 'listening':
        return <Mic size={iconSizes[size]} className="text-white animate-pulse" />;
      case 'processing':
        return <Loader2 size={iconSizes[size]} className="text-white animate-spin" />;
      case 'success':
        return <Mic size={iconSizes[size]} className="text-white" />;
      default:
        return <Mic size={iconSizes[size]} className="text-white" />;
    }
  };

  const getStateClasses = () => {
    switch (state) {
      case 'listening':
        return 'listening shadow-health-primary/50';
      case 'processing':
        return 'shadow-health-secondary/50';
      case 'success':
        return 'shadow-health-success/50';
      default:
        return 'shadow-health-primary/30';
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Pulse rings for listening state */}
      {state === 'listening' && (
        <div className="absolute inset-0 rounded-full animate-listening-pulse" />
      )}
      
      {/* Main orb */}
      <button
        className={cn(
          'voice-orb touch-target flex items-center justify-center',
          sizeClasses[size],
          getStateClasses(),
          isPressed && 'scale-95',
          className
        )}
        onMouseDown={handlePress}
        onMouseUp={handleRelease}
        onTouchStart={handlePress}
        onTouchEnd={handleRelease}
        disabled={state === 'processing'}
      >
        {getIcon()}
      </button>

      {/* Status indicator */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
        <div className={cn(
          'px-3 py-1 rounded-full text-xs font-medium transition-all duration-300',
          state === 'idle' && 'bg-health-surface text-health-surface-foreground',
          state === 'listening' && 'bg-health-primary text-health-primary-foreground animate-pulse',
          state === 'processing' && 'bg-health-secondary text-health-secondary-foreground',
          state === 'success' && 'bg-health-success text-white'
        )}>
          {state === 'idle' && 'Tap to speak'}
          {state === 'listening' && 'Listening...'}
          {state === 'processing' && 'Processing...'}
          {state === 'success' && 'Got it!'}
        </div>
      </div>
    </div>
  );
};
