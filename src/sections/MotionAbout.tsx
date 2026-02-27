import { useEffect, useRef, useState } from 'react';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { value: 500, suffix: '+', label: '影片作品' },
  { value: 50, suffix: '+', label: '合作品牌' },
  { value: 15, suffix: '', label: '年經驗' },
];

// Flip images for the gallery
const flipImages = [
  { src: '/images/flip1.jpg', title: '專業攝影棚拍攝' },
  { src: '/images/flip2.jpg', title: '紀錄片訪談製作' },
  { src: '/images/flip3.jpg', title: '企業形象影片' },
  { src: '/images/flip4.jpg', title: '活動現場紀錄' },
  { src: '/images/flip5.jpg', title: 'AI 動畫製作' },
  { src: '/images/flip6.jpg', title: '短影音內容' },
];

export default function MotionAbout() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animationPhase, setAnimationPhase] = useState(0);
  const [displayNumbers, setDisplayNumbers] = useState([0, 0, 0]);
  
  // Gallery scroll progress
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Animation sequence
  useEffect(() => {
    if (!isVisible) return;

    const numberInterval = setInterval(() => {
      setDisplayNumbers((prev) =>
        prev.map((_, index) => {
          const target = stats[index].value;
          const progress = Math.min((Date.now() - startTime) / 1500, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          return Math.floor(easeOut * target);
        })
      );
    }, 16);

    const startTime = Date.now();

    const phase2Timer = setTimeout(() => setAnimationPhase(1), 1500);
    const phase3Timer = setTimeout(() => setAnimationPhase(2), 2500);

    return () => {
      clearInterval(numberInterval);
      clearTimeout(phase2Timer);
      clearTimeout(phase3Timer);
    };
  }, [isVisible]);

  // Scroll-based image flip effect
  useEffect(() => {
    const handleScroll = () => {
      if (!galleryRef.current) return;
      
      const rect = galleryRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress within the gallery section
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      
      // Start when section enters viewport, end when it leaves
      const progress = Math.max(0, Math.min(1, 
        (windowHeight - sectionTop) / (windowHeight + sectionHeight)
      ));
      
      setScrollProgress(progress);
      
      // Calculate current image based on progress
      const newIndex = Math.min(
        flipImages.length - 1,
        Math.floor(progress * flipImages.length)
      );
      setCurrentImageIndex(newIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Main Stats Section */}
      <section
        ref={sectionRef}
        className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
          <div
            className={`absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl transition-all duration-3000 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
          />
          <div
            className={`absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl transition-all duration-3000 delay-500 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center py-20">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="relative">
                  <span
                    className="text-7xl md:text-9xl font-bold tracking-tighter"
                    style={{
                      background: 'linear-gradient(180deg, #ffffff 0%, #a0a0a0 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {displayNumbers[index]}
                  </span>
                  <span
                    className="text-4xl md:text-6xl font-bold"
                    style={{
                      background: 'linear-gradient(180deg, #ffffff 0%, #a0a0a0 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stat.suffix}
                  </span>
                </div>
                <p
                  className={`text-lg md:text-xl text-gray-400 mt-2 font-medium tracking-wide transition-all duration-700 ${
                    animationPhase >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${index * 100 + 500}ms` }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className={`mb-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <h2
              className="text-5xl md:text-7xl font-bold tracking-tight mb-4"
              style={{
                background: 'linear-gradient(90deg, #fff 0%, #c0c0c0 50%, #fff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              野象映畫
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 font-light">Yesiang Film Studio</p>
          </div>

          <div className={`max-w-3xl mx-auto transition-all duration-1000 ${animationPhase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
              賦予影片引人入勝的創意元素，
              <br className="hidden md:block" />
              帶來全新影片製作體驗
            </p>
            <p className="text-base text-gray-500 leading-relaxed">
              我們是一間全力投入於影像製作業務的影視公司。
              以前、中、後期全程影像技術產業支持客戶與機關，
              提供完整且全方位的影片拍攝製作服務。
            </p>
          </div>
        </div>

        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 ${animationPhase >= 2 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-gray-400 rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Image Flip Gallery Section */}
      <section 
        ref={galleryRef}
        className="relative min-h-[200vh] bg-black"
      >
        {/* Sticky container for the flip effect */}
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden py-16">
          {/* Background gradient that changes with scroll */}
          <div 
            className="absolute inset-0 transition-all duration-500"
            style={{
              background: `radial-gradient(ellipse at center, 
                hsl(${260 + scrollProgress * 60}, 60%, 15%) 0%, 
                hsl(${220 + scrollProgress * 40}, 50%, 5%) 50%, 
                black 100%)`
            }}
          />

          {/* Progress indicator */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {flipImages.map((_, index) => (
              <div 
                key={index}
                className={`w-10 h-1 rounded-full transition-all duration-300 ${
                  index <= currentImageIndex 
                    ? 'bg-white' 
                    : 'bg-white/20'
                }`}
              />
            ))}
          </div>

          {/* Image stack with flip effect - smaller height */}
          <div className="relative w-full max-w-4xl mx-auto px-6 aspect-[16/10]">
            {flipImages.map((image, index) => {
              const isActive = index === currentImageIndex;
              const isPast = index < currentImageIndex;
              const isFuture = index > currentImageIndex;
              
              return (
                <div
                  key={index}
                  className="absolute inset-0 transition-all duration-700 ease-out"
                  style={{
                    transform: `
                      translateY(${isPast ? -100 : isFuture ? 100 : 0}%)
                      rotateX(${isPast ? -90 : isFuture ? 90 : 0}deg)
                      scale(${isActive ? 1 : 0.9})
                    `,
                    opacity: isActive ? 1 : isPast || isFuture ? 0 : 0.5,
                    zIndex: flipImages.length - Math.abs(currentImageIndex - index),
                    transformOrigin: isPast ? 'top center' : 'bottom center',
                    perspective: '1000px',
                  }}
                >
                  {/* Image container with 3D effect */}
                  <div 
                    className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl"
                    style={{
                      boxShadow: isActive 
                        ? '0 25px 50px -12px rgba(139, 92, 246, 0.4)' 
                        : 'none',
                    }}
                  >
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Image title */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/80 mb-2">
                        {String(index + 1).padStart(2, '0')} / {String(flipImages.length).padStart(2, '0')}
                      </span>
                      <h4 className="text-lg md:text-xl font-bold text-white">
                        {image.title}
                      </h4>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main tagline - more space below image */}
          <div 
            className="relative z-30 text-center mt-12 transition-all duration-500"
            style={{
              opacity: 1 - Math.abs(scrollProgress - 0.5) * 2,
              transform: `translateY(${(scrollProgress - 0.5) * 30}px)`,
            }}
          >
            <h3
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-3"
              style={{
                background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 50%, #34d399 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 40px rgba(139, 92, 246, 0.3)',
              }}
            >
              最多元經驗
            </h3>
            <p className="text-lg md:text-xl text-gray-400 font-light">
              為你說你想說的故事
            </p>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 text-sm animate-pulse">
            繼續滾動探索
          </div>
        </div>
      </section>
    </>
  );
}
