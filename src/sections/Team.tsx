import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface TeamMember {
  name: string;
  nameEn: string;
  role: string;
  image: string;
  description: string;
}

const teamMembers: TeamMember[] = [
  {
    name: '楊承學',
    nameEn: 'YESIANG CEO Director',
    role: '執行長 / 導演',
    image: '/images/team1.jpg',
    description: '擁有超過15年影像製作經驗，擅長將創意概念轉化為視覺敘事，帶領團隊完成無數優秀作品。',
  },
  {
    name: '蕭云美',
    nameEn: 'Project Manager',
    role: '專案經理',
    image: '/images/team2.jpg',
    description: '專注於專案規劃與客戶溝通，確保每個專案都能按時、按質、按預算順利完成。',
  },
  {
    name: 'Ling',
    nameEn: 'Producer',
    role: '製作人',
    image: '/images/team3.jpg',
    description: '負責影片製作的整體統籌，從前期企劃到後期完成，確保每個細節都完美呈現。',
  },
];

// Portfolio items with thumbnails for iTunes-style carousel
const portfolioItems = [
  { 
    id: 1,
    title: '2025 臺北市政府教育局鮮奶週報宣傳影片', 
    category: '政策宣導',
    thumbnail: '/images/work1.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=hvECTYnxrKg'
  },
  { 
    id: 2,
    title: '2025 茱麗葉診所高階乳房醫學中心形象影片', 
    category: '企業形象',
    thumbnail: '/images/work2.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=7LhzBDu4ylY'
  },
  { 
    id: 3,
    title: '2025 第三屆首惜廚師賽事宣傳影片', 
    category: '活動宣傳',
    thumbnail: '/images/work3.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=n3TXfK2Sqsc'
  },
  { 
    id: 4,
    title: '2025 高雄市政府新聞局大型活動宣傳影片', 
    category: '活動紀錄',
    thumbnail: '/images/work4.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=cBsfvXO36-U'
  },
  { 
    id: 5,
    title: '2025 第三屆首席廚賽事全紀錄', 
    category: '活動紀錄',
    thumbnail: '/images/work5.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=2JoXW4X6CCM'
  },
  { 
    id: 6,
    title: '2025 新北群眾募資輔導計畫成果發表影片', 
    category: '宣傳片',
    thumbnail: '/images/work6.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=aPnJ50u0w2E'
  },
  { 
    id: 7,
    title: '2024 茱麗葉診所高階乳房醫學中心形象影片', 
    category: '企業形象',
    thumbnail: '/images/work2.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=7LhzBDu4ylY'
  },
  { 
    id: 8,
    title: '2024 基隆眷村文化節活動宣傳片', 
    category: '活動宣傳',
    thumbnail: '/images/work1.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=hvECTYnxrKg'
  },
];

export default function Team() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const nextSlide = useCallback(() => {
    setCarouselIndex((prev) => (prev + 1) % portfolioItems.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCarouselIndex((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length);
  }, []);

  // Handle drag for smooth sliding feel
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setDragStart(clientX);
    setDragOffset(0);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const diff = clientX - dragStart;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    if (Math.abs(dragOffset) > 80) {
      if (dragOffset > 0) prevSlide();
      else nextSlide();
    }
    setDragOffset(0);
  };

  // Get all items for continuous sliding effect
  const getAllItems = () => {
    // Create extended array for seamless looping
    const extended = [...portfolioItems, ...portfolioItems, ...portfolioItems];
    const baseOffset = portfolioItems.length;
    
    return extended.map((item, idx) => {
      const relativeIndex = idx - baseOffset;
      const currentPos = relativeIndex - carouselIndex;
      return { ...item, position: currentPos, actualIndex: relativeIndex };
    });
  };

  return (
    <section ref={sectionRef} className="relative py-24 bg-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm text-white text-sm font-medium rounded-full mb-4 border border-white/20">
            專業團隊
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            認識我們的團隊
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            由經驗豐富的影像製作專家組成，致力於為您打造最優質的視覺作品
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`group relative bg-gray-900/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredIndex === index ? 'scale-110' : 'scale-100'
                  }`}
                />
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`} />
                
                {/* Hover Content */}
                <div className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 ${
                  hoveredIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                  {member.nameEn}
                </p>
                <h3 className="text-xl font-bold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-400">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced 3D iTunes-style Portfolio Carousel with Smooth Sliding */}
        <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">實績案例</h3>
            <p className="text-gray-400">精選作品展示</p>
          </div>

          {/* 3D Cover Flow Carousel with smooth sliding */}
          <div 
            ref={carouselRef}
            className="relative h-[480px] flex items-center justify-center overflow-hidden"
            style={{ perspective: '1500px' }}
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
          >
            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-2 md:left-8 z-30 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 border border-white/20 hover:scale-110"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 md:right-8 z-30 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 border border-white/20 hover:scale-110"
            >
              <ChevronRight className="w-7 h-7" />
            </button>

            {/* Floor reflection effect */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-gradient-to-t from-blue-500/10 to-transparent rounded-full blur-3xl" />

            {/* Carousel Container - Continuous sliding */}
            <div 
              className="relative w-full h-full flex items-center justify-center"
              style={{ 
                transformStyle: 'preserve-3d',
                transform: `translateX(${dragOffset * 0.3}px)`,
                transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              {getAllItems().map((item, idx) => {
                const isCenter = item.position === 0;
                const absPosition = Math.abs(item.position);
                
                // Apply drag offset to position for smooth sliding
                const dragPosition = dragOffset / 280;
                const effectivePosition = item.position + (isDragging ? dragPosition : 0);
                
                const rotateY = effectivePosition * -30;
                const translateX = effectivePosition * 260;
                const translateZ = isCenter ? 120 : -absPosition * 100;
                const scale = isCenter ? 1.1 : Math.max(0.7, 1 - absPosition * 0.15);
                const opacity = isCenter ? 1 : Math.max(0.3, 0.7 - absPosition * 0.15);
                
                // Only render visible items
                if (absPosition > 4) return null;
                
                return (
                  <div
                    key={`${item.id}-${idx}`}
                    className="absolute cursor-pointer select-none"
                    style={{
                      transform: `
                        translateX(${translateX}px) 
                        translateZ(${translateZ}px) 
                        rotateY(${rotateY}deg)
                        scale(${scale})
                      `,
                      transformStyle: 'preserve-3d',
                      zIndex: 20 - absPosition * 5,
                      opacity,
                      transition: isDragging ? 'none' : 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    }}
                    onClick={() => {
                      if (Math.abs(dragOffset) < 10) {
                        if (isCenter) window.open(item.videoUrl, '_blank');
                        else if (item.position < 0) prevSlide();
                        else nextSlide();
                      }
                    }}
                  >
                    <div className="relative group">
                      {/* 3D Card with depth */}
                      <div 
                        className="w-[200px] h-[300px] rounded-2xl overflow-hidden relative"
                        style={{
                          transformStyle: 'preserve-3d',
                          boxShadow: isCenter 
                            ? '0 25px 80px -20px rgba(59, 130, 246, 0.5), 0 0 60px -10px rgba(139, 92, 246, 0.3)' 
                            : '0 10px 40px -10px rgba(0, 0, 0, 0.5)',
                          transition: isDragging ? 'none' : 'box-shadow 0.4s ease'
                        }}
                      >
                        {/* Card front face */}
                        <div 
                          className="absolute inset-0 bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden"
                          style={{ transform: 'translateZ(1px)' }}
                        >
                          {/* Thumbnail */}
                          <div className="relative w-full h-[180px] overflow-hidden">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              draggable={false}
                            />
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent" />
                            
                            {/* Play overlay */}
                            <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-all duration-300 ${isCenter ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'}`}>
                              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                                <Play className="w-6 h-6 text-black ml-1" />
                              </div>
                            </div>
                          </div>
                          
                          {/* Content */}
                          <div className="p-4">
                            <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400 text-xs font-medium rounded-full mb-2 border border-blue-500/20">
                              {item.category}
                            </span>
                            <h4 className="text-white font-semibold text-sm leading-snug line-clamp-2">
                              {item.title}
                            </h4>
                          </div>
                        </div>

                        {/* Card thickness (side) */}
                        <div 
                          className="absolute top-0 right-0 w-3 h-full bg-gray-900 origin-right"
                          style={{ 
                            transform: 'rotateY(90deg) translateZ(199px)',
                            transformStyle: 'preserve-3d'
                          }}
                        />
                        
                        {/* Card bottom thickness */}
                        <div 
                          className="absolute bottom-0 left-0 w-full h-3 bg-gray-900 origin-bottom"
                          style={{ 
                            transform: 'rotateX(-90deg) translateZ(299px)',
                            transformStyle: 'preserve-3d'
                          }}
                        />
                      </div>
                      
                      {/* Enhanced Reflection effect */}
                      <div 
                        className="absolute top-full left-0 right-0 h-[100px] rounded-2xl overflow-hidden pointer-events-none"
                        style={{
                          transform: 'scaleY(-1) translateY(-100%) perspective(500px) rotateX(25deg)',
                          transformOrigin: 'top center',
                          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 70%)',
                          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 70%)',
                        }}
                      >
                        <div className="w-[200px] h-[300px] rounded-2xl overflow-hidden opacity-40">
                          <img
                            src={item.thumbnail}
                            alt=""
                            className="w-full h-[180px] object-cover"
                            draggable={false}
                          />
                          <div className="h-[120px] bg-gray-800" />
                        </div>
                      </div>

                      {/* Glow effect for center item */}
                      {isCenter && (
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl -z-10 animate-pulse" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center gap-2 mt-10">
            {portfolioItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCarouselIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  carouselIndex === index 
                    ? 'w-10 bg-gradient-to-r from-blue-500 to-purple-500' 
                    : 'w-2 bg-gray-700 hover:bg-gray-600'
                }`}
              />
            ))}
          </div>

          {/* Drag hint */}
          <p className="text-center text-gray-500 text-sm mt-6">
            拖曳或點擊箭頭切換作品
          </p>
        </div>
      </div>
    </section>
  );
}
