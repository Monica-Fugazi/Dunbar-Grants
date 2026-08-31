import React, { useEffect, useRef } from 'react';
import { Crown } from 'lucide-react';
import { motion } from 'motion/react';

export const HolographicBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%""\'#&_(),.;:?!\\|{}<>[]^~';
    const matrix = letters.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let x = 0; x < columns; x++) {
      drops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#fbbf24'; // Shimmering Gold
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = matrix[Math.floor(Math.random() * matrix.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-slate-950 flex items-center justify-center pointer-events-none">
      
      {/* Gentle Opposing Spirals (Highlights selected part of panel virtually) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-20 mix-blend-screen"
        style={{ background: 'conic-gradient(from 0deg at 50% 50%, transparent 0%, rgba(251, 191, 36, 0.15) 25%, transparent 50%, rgba(251, 191, 36, 0.15) 75%, transparent 100%)' }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-15 mix-blend-screen"
        style={{ background: 'conic-gradient(from 45deg at 50% 50%, transparent 0%, rgba(217, 119, 6, 0.15) 25%, transparent 50%, rgba(217, 119, 6, 0.15) 75%, transparent 100%)' }}
      />

      {/* Matrix Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-25" />

      {/* Lasers Array */}
      <div className="absolute inset-0 flex items-center justify-center opacity-60">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute w-[200vw] h-[200vw] flex items-center justify-center"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div 
              key={i}
              className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent blur-[1px]"
              style={{ transform: `rotate(${i * 15}deg)` }}
            />
          ))}
        </motion.div>
      </div>

      {/* Holographic Crown (Silicone Graphics feel) */}
      <div className="relative z-10 transition-transform duration-700">
        <motion.div
          animate={{ 
            y: [-12, 12, -12],
            scale: [1, 1.03, 1],
            filter: [
              'drop-shadow(0 0 20px rgba(251, 191, 36, 0.5)) drop-shadow(inset 0 0 10px rgba(255,255,255,0.7))', 
              'drop-shadow(0 0 35px rgba(245, 158, 11, 0.7)) drop-shadow(inset 0 0 15px rgba(255,255,255,0.8))', 
              'drop-shadow(0 0 20px rgba(251, 191, 36, 0.5)) drop-shadow(inset 0 0 10px rgba(255,255,255,0.7))'
            ]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="relative">
            {/* Crown Base */}
            <Crown 
              className="w-80 h-80 text-amber-400 opacity-95" 
              style={{ 
                filter: 'drop-shadow(4px 8px 10px rgba(0,0,0,0.6)) drop-shadow(-2px -2px 6px rgba(255, 255, 255, 0.4))',
                strokeWidth: 2.5,
                strokeLinecap: 'round',
                strokeLinejoin: 'round'
              }} 
            />
            {/* Silicone specular highlight overlay */}
            <Crown 
              className="w-80 h-80 text-yellow-100 absolute top-0 left-0 mix-blend-overlay blur-[2px]" 
              style={{ strokeWidth: 1.5 }} 
            />
          </div>
        </motion.div>
        
        {/* Holographic glow base */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-64 h-16 bg-amber-500/30 blur-3xl rounded-[100%]" />
      </div>
    </div>
  );
};
