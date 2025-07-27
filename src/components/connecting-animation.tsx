"use client";

export default function ConnectingAnimation() {
  return (
    <div className="relative w-64 h-64 flex flex-col items-center justify-center gap-8" aria-label="Connecting to VPN">
       <style jsx>{`
        .honeycomb {
          display: flex;
          flex-wrap: wrap;
          width: 220px;
          height: 250px;
          list-style: none;
          justify-content: center;
          align-items: center;
        }
        
        .honeycomb-cell {
          flex-shrink: 0;
          width: 50px;
          height: 28.87px;
          background-color: hsl(var(--primary) / 0.5);
          position: relative;
          display: inline-block;
          margin: 14.43px 2px;
          animation: pulse 2s infinite ease-in-out;
        }
        
        .honeycomb-cell::before,
        .honeycomb-cell::after {
          content: '';
          position: absolute;
          width: 0;
          border-left: 25px solid transparent;
          border-right: 25px solid transparent;
        }
        
        .honeycomb-cell::before {
          bottom: 100%;
          border-bottom: 14.43px solid hsl(var(--primary) / 0.5);
        }
        
        .honeycomb-cell::after {
          top: 100%;
          border-top: 14.43px solid hsl(var(--primary) / 0.5);
        }

        .honeycomb-cell:nth-child(2),
        .honeycomb-cell:nth-child(6),
        .honeycomb-cell:nth-child(10) {
            animation-delay: -0.2s;
        }
        .honeycomb-cell:nth-child(3),
        .honeycomb-cell:nth-child(7),
        .honeycomb-cell:nth-child(11) {
            animation-delay: -0.4s;
        }
        .honeycomb-cell:nth-child(4),
        .honeycomb-cell:nth-child(8),
        .honeycomb-cell:nth-child(12) {
            animation-delay: -0.6s;
        }
        .honeycomb-cell:nth-child(5) {
            animation-delay: -0.8s;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.7;
            background-color: hsl(var(--primary) / 0.5);
          }
          50% {
            transform: scale(1.1);
            opacity: 1;
            background-color: hsl(var(--accent));
            box-shadow: 0 0 15px hsl(var(--accent));
          }
        }
      `}</style>
      
      <div className="honeycomb">
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
        <div className="honeycomb-cell"></div>
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <p className="text-xl font-medium text-foreground tracking-widest animate-pulse backdrop-blur-sm px-4 py-2 rounded-lg">
          CONNECTING...
        </p>
      </div>
    </div>
  );
}
