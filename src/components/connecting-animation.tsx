"use client";

export default function ConnectingAnimation() {
  return (
    <div className="relative w-64 h-64" aria-label="Connecting to VPN">
      <style jsx>{`
        .container {
          position: absolute;
          width: 100%;
          height: 100%;
          animation: spin 12s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .stone {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          transform-origin: 100px 0;
          animation: pulse-stone 2s infinite alternate;
        }

        @keyframes pulse-stone {
          0% { transform: scale(0.9); opacity: 0.8; }
          100% { transform: scale(1.1); opacity: 1; }
        }

        .stone-1 { background-color: #9c27b0; box-shadow: 0 0 20px #9c27b0; transform: rotate(0deg) translateX(80px) rotate(0deg); animation-delay: 0s; } /* Power */
        .stone-2 { background-color: #2196f3; box-shadow: 0 0 20px #2196f3; transform: rotate(60deg) translateX(80px) rotate(-60deg); animation-delay: -0.33s; } /* Space */
        .stone-3 { background-color: #f44336; box-shadow: 0 0 20px #f44336; transform: rotate(120deg) translateX(80px) rotate(-120deg); animation-delay: -0.66s; } /* Reality */
        .stone-4 { background-color: #ff9800; box-shadow: 0 0 20px #ff9800; transform: rotate(180deg) translateX(80px) rotate(-180deg); animation-delay: -1s; } /* Soul */
        .stone-5 { background-color: #4caf50; box-shadow: 0 0 20px #4caf50; transform: rotate(240deg) translateX(80px) rotate(-240deg); animation-delay: -1.33s; } /* Time */
        .stone-6 { background-color: #ffeb3b; box-shadow: 0 0 20px #ffeb3b; transform: rotate(300deg) translateX(80px) rotate(-300deg); animation-delay: -1.66s; } /* Mind */
        
        .center-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 60px;
          height: 60px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: radial-gradient(circle, hsla(0, 0%, 100%, 0.4) 0%, transparent 70%);
          animation: center-pulse 2s infinite alternate;
        }

        @keyframes center-pulse {
            from { transform: translate(-50%, -50%) scale(0.9); opacity: 0.7; }
            to { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
        }
      `}</style>
      
      <div className="container">
        <div className="stone stone-1"></div>
        <div className="stone stone-2"></div>
        <div className="stone stone-3"></div>
        <div className="stone stone-4"></div>
        <div className="stone stone-5"></div>
        <div className="stone stone-6"></div>
      </div>
      
      <div className="center-glow"></div>

      <div className="absolute inset-0 flex items-center justify-center z-20">
        <p className="text-lg font-medium text-foreground tracking-widest animate-pulse">
          CONNECTING...
        </p>
      </div>
    </div>
  );
}
