import React, { useEffect, useRef } from 'react';

interface VisualizerProps {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  isPlaying: boolean;
}

export function Visualizer({ audioRef, isPlaying }: VisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const initAudio = () => {
      if (audioCtxRef.current || !audioRef.current) return;
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128; // 64 bins
        const source = audioCtx.createMediaElementSource(audioRef.current);
        source.connect(analyser);
        analyser.connect(audioCtx.destination);

        audioCtxRef.current = audioCtx;
        analyserRef.current = analyser;
        sourceRef.current = source;
        dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);
      } catch (e) {
        console.warn("SYSTEM_WARNING: AudioContext initialization failed or CORS blocked:", e);
      }
    };

    const currentAudio = audioRef.current;
    if (currentAudio) {
      currentAudio.addEventListener('play', initAudio, { once: true });
    }

    return () => {
      if (currentAudio) {
        currentAudio.removeEventListener('play', initAudio);
      }
    };
  }, [audioRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let simulatedTime = 0;

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      let hasRealData = false;
      if (analyserRef.current && dataArrayRef.current && isPlaying) {
        analyserRef.current.getByteFrequencyData(dataArrayRef.current);
        hasRealData = dataArrayRef.current.some(val => val > 0);
      }

      const barCount = 32;
      const barWidth = (width / barCount) - 2;
      let x = 0;

      simulatedTime += 0.15;

      for (let i = 0; i < barCount; i++) {
        let normalizedValue = 0;

        if (hasRealData && dataArrayRef.current) {
          normalizedValue = dataArrayRef.current[i] / 255;
        } else if (isPlaying) {
          // Glitchy simulated data fallback if CORS blocks real audio data
          const noise = Math.random() * 0.4;
          const wave = Math.sin(simulatedTime + i * 0.3) * 0.5 + 0.5;
          const spike = Math.random() > 0.9 ? 0.8 : 0;
          normalizedValue = (wave * 0.4 + noise + spike) * (Math.sin(simulatedTime * 2) > 0 ? 0.9 : 0.4);
        } else {
          // Idle state
          normalizedValue = 0.05;
        }

        const barHeight = Math.max(2, normalizedValue * height);

        // Retro LED block effect
        const blockHeight = 3;
        const blockSpacing = 2;
        const activeBlocks = Math.floor(barHeight / (blockHeight + blockSpacing));

        for (let j = 0; j < activeBlocks; j++) {
          const y = height - (j + 1) * (blockHeight + blockSpacing);
          
          const ratio = j / (height / (blockHeight + blockSpacing));
          
          if (ratio > 0.6) {
            ctx.fillStyle = '#ec4899'; // Magenta
            ctx.shadowColor = '#ec4899';
          } else if (ratio > 0.3) {
            ctx.fillStyle = '#a855f7'; // Purple
            ctx.shadowColor = '#a855f7';
          } else {
            ctx.fillStyle = '#06b6d4'; // Cyan
            ctx.shadowColor = '#06b6d4';
          }

          ctx.shadowBlur = 10;
          ctx.fillRect(x, y, barWidth, blockHeight);
        }

        x += barWidth + 2;
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying]);

  return (
    <div className="relative w-full h-24 bg-black/80 border-2 border-cyan-500/40 rounded-sm overflow-hidden flex items-center justify-center shadow-[inset_0_0_30px_rgba(6,182,212,0.2)]">
      {/* CRT Scanline & Static overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-10"></div>
      <canvas
        ref={canvasRef}
        width={320}
        height={80}
        className="w-full h-full object-contain filter contrast-150 saturate-150"
      />
    </div>
  );
}
