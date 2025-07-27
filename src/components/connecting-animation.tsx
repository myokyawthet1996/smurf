"use client";

export default function ConnectingAnimation() {
  return (
    <div className="relative w-64 h-64" aria-label="Connecting to VPN">
      <style jsx>{`
        .container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          animation: spin 8s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .center-orb {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 80px;
          height: 80px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: radial-gradient(circle, hsl(var(--primary) / 0.5) 0%, hsl(var(--background)) 70%);
          box-shadow: 0 0 20px hsl(var(--primary) / 0.5), 0 0 40px hsl(var(--accent) / 0.3);
          overflow: hidden;
        }

        .center-orb::after {
          content: '';
          position: absolute;
          top: -20%;
          left: -20%;
          width: 140%;
          height: 80%;
          background: linear-gradient(to bottom, rgba(255,255,255,0.3), rgba(255,255,255,0));
          transform: rotate(25deg);
        }
        
        .square {
          position: absolute;
          width: 16px;
          height: 16px;
          background-color: hsl(var(--primary));
          box-shadow: 0 0 8px hsl(var(--primary)), 0 0 12px hsl(var(--primary));
          animation: travel 4s linear infinite;
          border-radius: 2px;
        }

        .square:nth-child(2) { animation-delay: -1s; background-color: hsl(var(--accent)); box-shadow: 0 0 8px hsl(var(--accent)), 0 0 12px hsl(var(--accent));}
        .square:nth-child(3) { animation-delay: -2s; }
        .square:nth-child(4) { animation-delay: -3s; background-color: hsl(var(--accent)); box-shadow: 0 0 8px hsl(var(--accent)), 0 0 12px hsl(var(--accent));}
        
        @keyframes travel {
          0% { top: 50%; left: 0; transform: translate(-50%, -50%); opacity: 0; }
          25% { opacity: 1; }
          50% { top: 0; left: 50%; }
          75% { opacity: 1; }
          100% { top: 50%; left: 100%; opacity: 0;}
        }

        .glow-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          filter: blur(40px);
          width: 100%;
          height: 100%;
          background-color: hsl(var(--primary) / 0.2);
          animation: pulse 4s infinite alternate;
        }
        
        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.5; }
          100% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.8; }
        }

      `}</style>
      
      <div className="glow-pulse"></div>

      <div className="container">
        <div className="square"></div>
        <div className="square"></div>
        <div className="square"></div>
        <div className="square"></div>
      </div>
      
      <div className="center-orb"></div>

      <div className="absolute inset-0 flex items-center justify-center z-20">
        <p className="text-lg font-medium text-foreground tracking-widest animate-pulse">
          CONNECTING...
        </p>
      </div>
    </div>
  );
}
