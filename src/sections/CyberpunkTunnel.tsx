import { useEffect, useRef, useState } from 'react';

interface TunnelStat {
  value: number;
  suffix: string;
  label: string;
  clientLogos?: string[];
}

const stats: TunnelStat[] = [
  {
    value: 500,
    suffix: '+',
    label: '影片作品',
    clientLogos: ['/images/client1.png', '/images/client2.png', '/images/client3.png'],
  },
  {
    value: 50,
    suffix: '+',
    label: '合作品牌客戶',
    clientLogos: ['/images/client4.png', '/images/client5.png', '/images/client6.png'],
  },
  {
    value: 15,
    suffix: '',
    label: '年專業經驗',
  },
];

export default function CyberpunkTunnel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStatIndex, setCurrentStatIndex] = useState(-1);
  const [displayValue, setDisplayValue] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);

  // Canvas animation for cyberpunk tunnel
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let animationId: number;
    let speed = 2;
    let lines: { x: number; y: number; z: number; color: string }[] = [];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Initialize tunnel lines
    for (let i = 0; i < 200; i++) {
      lines.push({
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 2000,
        z: Math.random() * 2000,
        color: ['#00ffff', '#ff00ff', '#ffff00', '#00ff00'][Math.floor(Math.random() * 4)],
      });
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      lines.forEach((line) => {
        line.z -= speed;
        if (line.z <= 0) {
          line.z = 2000;
          line.x = (Math.random() - 0.5) * 2000;
          line.y = (Math.random() - 0.5) * 2000;
        }

        const scale = 500 / (500 + line.z);
        const x2d = centerX + line.x * scale;
        const y2d = centerY + line.y * scale;
        const nextScale = 500 / (500 + line.z - speed * 10);
        const nextX2d = centerX + line.x * nextScale;
        const nextY2d = centerY + line.y * nextScale;

        ctx.beginPath();
        ctx.moveTo(x2d, y2d);
        ctx.lineTo(nextX2d, nextY2d);
        ctx.strokeStyle = line.color;
        ctx.lineWidth = scale * 2;
        ctx.globalAlpha = Math.min(1, scale);
        ctx.stroke();
      });

      // Draw center glow
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 300);
      gradient.addColorStop(0, 'rgba(0, 255, 255, 0.3)');
      gradient.addColorStop(0.5, 'rgba(255, 0, 255, 0.1)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.globalAlpha = 1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Stat animation sequence
  useEffect(() => {
    const startAnimation = () => {
      let statIndex = 0;

      const showNextStat = () => {
        if (statIndex >= stats.length) {
          setAnimationComplete(true);
          setTimeout(() => setShowContent(true), 500);
          return;
        }

        setCurrentStatIndex(statIndex);
        const targetValue = stats[statIndex].value;
        let currentValue = 0;
        const duration = 1500;
        const startTime = Date.now();

        const animateValue = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          currentValue = Math.floor(easeOut * targetValue);
          setDisplayValue(currentValue);

          if (progress < 1) {
            requestAnimationFrame(animateValue);
          } else {
            setTimeout(() => {
              statIndex++;
              showNextStat();
            }, 1200);
          }
        };

        animateValue();
      };

      showNextStat();
    };

    // Start after a short delay
    const timer = setTimeout(startAnimation, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black">
      {/* Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Tunnel Frame Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 border-[20px] border-transparent">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-magenta-500 to-yellow-500 animate-pulse" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-magenta-500 to-cyan-500 animate-pulse" />
          <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-cyan-500 via-magenta-500 to-yellow-500 animate-pulse" />
          <div className="absolute top-0 bottom-0 right-0 w-1 bg-gradient-to-b from-yellow-500 via-magenta-500 to-cyan-500 animate-pulse" />
        </div>
      </div>

      {/* Animated Stats */}
      <div className="absolute inset-0 flex items-center justify-center">
        {currentStatIndex >= 0 && !animationComplete && (
          <div className="text-center animate-in fade-in zoom-in duration-500">
            {/* Client Logos for brand clients stat */}
            {stats[currentStatIndex].clientLogos && (
              <div className="flex justify-center gap-8 mb-8">
                {stats[currentStatIndex].clientLogos.map((logo, idx) => (
                  <div
                    key={idx}
                    className="w-20 h-20 rounded-full overflow-hidden border-2 border-cyan-400/50 animate-pulse"
                    style={{
                      animationDelay: `${idx * 200}ms`,
                      boxShadow: '0 0 30px rgba(0, 255, 255, 0.5)',
                    }}
                  >
                    <img
                      src={logo}
                      alt="Client"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Main Number */}
            <div className="relative">
              <span
                className="text-[12rem] md:text-[16rem] font-black leading-none tabular-nums"
                style={{
                  background: 'linear-gradient(135deg, #00ffff, #ff00ff, #ffff00)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 0 60px rgba(0, 255, 255, 0.5)',
                }}
              >
                {displayValue}
              </span>
              <span
                className="text-[6rem] md:text-[8rem] font-black"
                style={{
                  background: 'linear-gradient(135deg, #ffff00, #ff00ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {stats[currentStatIndex].suffix}
              </span>
            </div>

            {/* Label */}
            <p className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-widest">
              {stats[currentStatIndex].label}
            </p>

            {/* Progress Dots */}
            <div className="flex justify-center gap-3 mt-8">
              {stats.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentStatIndex
                      ? 'bg-cyan-400 scale-150 shadow-lg shadow-cyan-400/50'
                      : idx < currentStatIndex
                      ? 'bg-magenta-500'
                      : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Company Introduction (shown after animation) */}
      {showContent && (
        <div className="absolute inset-0 flex items-center justify-center animate-in fade-in duration-1000">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2
              className="text-4xl md:text-6xl font-black mb-8"
              style={{
                background: 'linear-gradient(135deg, #00ffff, #ff00ff, #ffff00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              野象映畫
            </h2>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
              賦予影片引人入勝的創意元素，帶來全新影片製作體驗
            </p>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
              我們是一間全力投入於影像製作業務的影視公司。
              以前、中、後期全程影像技術產業支持客戶與機關，
              提供完整且全方位的影片拍攝製作服務，
              在預算配置下製作高水準與精緻影像。
            </p>
          </div>
        </div>
      )}

      {/* Scroll Indicator */}
      {showContent && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      )}
    </div>
  );
}
