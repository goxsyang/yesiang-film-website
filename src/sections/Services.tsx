import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface ServiceType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
  themeColor: string;
  isNew?: boolean;
}

const services: ServiceType[] = [
  {
    id: 'ai-video',
    title: 'AI 影片製作',
    subtitle: 'AI Video Production',
    description: '運用最新 AI 技術，從腳本發想、畫面分鏡到整體視覺風格，打造獨一無二的動畫影片。100% AI 生成，快速製作週期。',
    features: ['100% AI 生成動畫', '完整腳本規劃', '視覺風格客製化', '快速製作週期'],
    image: '/images/service-ai-apple.jpg',
    themeColor: 'from-violet-500 to-purple-600',
    isNew: true,
  },
  {
    id: 'commercial',
    title: '商業廣告影片',
    subtitle: 'Commercial Advertising',
    description: '為品牌打造專業廣告影片，提升產品與服務的市場競爭力。從創意發想到後期製作，完整服務。',
    features: ['產品廣告', '品牌宣傳', '社群媒體影片', '電視廣告'],
    image: '/images/service-commercial-apple.jpg',
    themeColor: 'from-amber-500 to-orange-500',
  },
  {
    id: 'corporate',
    title: '企業形象影片',
    subtitle: 'Corporate Video',
    description: '傳遞企業核心價值與願景，建立專業品牌形象。企業簡介、品牌故事、CSR 影片完整規劃。',
    features: ['企業簡介', '品牌故事', 'CSR 影片', '招募影片'],
    image: '/images/service-corporate-apple.jpg',
    themeColor: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'documentary',
    title: '各式紀錄影片',
    subtitle: 'Documentary',
    description: '真實記錄每一個重要時刻，留下永恆的回憶。活動紀錄、專題紀錄片、人物專訪專業製作。',
    features: ['活動紀錄', '專題紀錄片', '人物專訪', '歷程記錄'],
    image: '/images/service-documentary-apple.jpg',
    themeColor: 'from-rose-500 to-pink-500',
  },
  {
    id: 'shortvideo',
    title: '短影音製作',
    subtitle: 'Short Video Content',
    description: '為社群平台打造吸睛短影音，抓住觀眾注意力。Reels、Shorts、TikTok 影片專業製作。',
    features: ['Reels / Shorts', 'TikTok 影片', '社群廣告', '病毒式行銷'],
    image: '/images/service-shortvideo-apple.jpg',
    themeColor: 'from-red-500 to-pink-500',
  },
  {
    id: 'promo',
    title: '簡介/宣傳影片',
    subtitle: 'Promotional Video',
    description: '產品與服務的視覺化呈現，有效傳達核心訊息。產品介紹、服務說明、教育訓練影片製作。',
    features: ['產品介紹', '服務說明', '教育訓練', '活動宣傳'],
    image: '/images/service-promo-apple.jpg',
    themeColor: 'from-emerald-500 to-teal-500',
  },
];

function ServiceCard({ service, index }: { service: ServiceType; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isReversed = index % 2 === 1;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-16 lg:py-24 ${
        isReversed ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden rounded-3xl ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        } transition-all duration-1000 ${
          isVisible
            ? 'opacity-100 translate-x-0'
            : isReversed
            ? 'opacity-0 translate-x-16'
            : 'opacity-0 -translate-x-16'
        }`}
      >
        <div className="aspect-video relative">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${service.themeColor} opacity-30`} />
        </div>
        
        {/* NEW Badge */}
        {service.isNew && (
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-black flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            最新服務
          </div>
        )}
      </div>

      {/* Content */}
      <div
        className={`${isReversed ? 'lg:order-1' : 'lg:order-2'} transition-all duration-1000 delay-200 ${
          isVisible
            ? 'opacity-100 translate-x-0'
            : isReversed
            ? 'opacity-0 -translate-x-16'
            : 'opacity-0 translate-x-16'
        }`}
      >
        {/* Subtitle */}
        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-2">
          {service.subtitle}
        </p>

        {/* Title */}
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-lg text-gray-400 leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-8">
          {service.features.map((feature, idx) => (
            <span
              key={idx}
              className="px-4 py-2 bg-gray-800 rounded-full text-sm text-gray-300 font-medium border border-gray-700"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button className="group inline-flex items-center gap-2 text-white font-semibold hover:gap-4 transition-all duration-300">
          了解更多
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center mb-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            我們的服務
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            你所想的，幫你完成
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-800 mb-8" />

        {/* Service Cards */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <div key={service.id}>
              <ServiceCard service={service} index={index} />
              {index < services.length - 1 && (
                <div className="w-full h-px bg-gray-800" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
