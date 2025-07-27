"use client";

import { cn } from "@/lib/utils";

export default function ConnectingAnimation() {
  return (
    <div className="relative w-64 h-64" aria-label="Connecting to VPN">
      <style jsx>{`
        .fan-blade {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          animation: spin 2s linear infinite;
        }
        .fan-blade-2 { animation-delay: -0.25s; }
        .fan-blade-3 { animation-delay: -0.5s; }
        .fan-blade-4 { animation-delay: -0.75s; }
        .fan-blade-5 { animation-delay: -1s; }
        .fan-blade-6 { animation-delay: -1.25s; }
        .fan-blade-7 { animation-delay: -1.5s; }
        .fan-blade-8 { animation-delay: -1.75s; }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          filter: blur(20px);
        }
        
        .glow-1 {
          width: 70%;
          height: 70%;
          background-color: hsl(var(--primary) / 0.5);
          animation: pulse 4s infinite alternate;
        }

        .glow-2 {
          width: 50%;
          height: 50%;
          background-color: hsl(var(--accent) / 0.5);
          animation: pulse 4s infinite alternate-reverse;
        }

        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.7; }
          100% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        }
      `}</style>

      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
      
      <svg viewBox="0 0 100 100" className="absolute inset-0 z-10">
        <defs>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 0 }} />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="15" fill="url(#centerGlow)" />
        <circle cx="50" cy="50" r="10" fill="hsl(var(--primary) / 0.5)" />
      </svg>
      
      {[...Array(8)].map((_, i) => (
        <div key={i} className={cn("fan-blade", `fan-blade-${i + 1}`)}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id={`bladeGradient-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: i % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--accent))', stopOpacity: 0 }} />
                <stop offset="50%" style={{ stopColor: i % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--accent))', stopOpacity: 0.6 }} />
                <stop offset="100%" style={{ stopColor: i % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--accent))', stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <path d="M50 50 L40 10 Q50 0 60 10 Z" fill={`url(#bladeGradient-${i})`} />
          </svg>
        </div>
      ))}
      
       <div className="absolute inset-0 flex items-center justify-center z-20">
          <p className="text-lg font-medium text-foreground tracking-widest animate-pulse">
            CONNECTING...
          </p>
        </div>

    </div>
  );
}
