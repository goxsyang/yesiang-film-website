import { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  FileText,
  Palette,
  Camera,
  Wand2,
  CheckCircle,
  Zap,
  Clock,
  Sparkles,
  BatteryCharging,
} from 'lucide-react';

interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  glowColor: string;
}

const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: '需求聚焦',
    description: '深入了解您的品牌理念與視覺需求',
    icon: <MessageSquare className="w-6 h-6" />,
    gradient: 'from-rose-500 to-pink-600',
    glowColor: 'shadow-rose-500/50',
  },
  {
    id: 2,
    title: '報價簽約',
    description: '制定專屬方案並提供透明報價',
    icon: <FileText className="w-6 h-6" />,
    gradient: 'from-orange-500 to-amber-600',
    glowColor: 'shadow-orange-500/50',
  },
  {
    id: 3,
    title: '前期製作',
    description: '腳本撰寫、場地勘景與拍攝規劃',
    icon: <Palette className="w-6 h-6" />,
    gradient: 'from-yellow-400 to-orange-500',
    glowColor: 'shadow-yellow-400/50',
  },
  {
    id: 4,
    title: '拍攝',
    description: '專業團隊現場執行拍攝作業',
    icon: <Camera className="w-6 h-6" />,
    gradient: 'from-emerald-400 to-teal-500',
    glowColor: 'shadow-emerald-400/50',
  },
  {
    id: 5,
    title: '後期製作',
    description: '剪輯、調色、音效與特效製作',
    icon: <Wand2 className="w-6 h-6" />,
    gradient: 'from-blue-500 to-indigo-600',
    glowColor: 'shadow-blue-500/50',
  },
  {
    id: 6,
    title: '修改交付',
    description: '根據回饋調整並完成最終成品',
    icon: <CheckCircle className="w-6 h-6" />,
    gradient: 'from-violet-500 to-purple-600',
    glowColor: 'shadow-violet-500/50',
  },
];

export default function Process() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hours, setHours] = useState(0);
  const [batteryLevel, setBatteryLevel] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  // Auto-progress animation
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isVisible]);

  // Battery charging animation - 0 to 72 hours (slower speed)
  useEffect(() => {
    if (!isVisible) return;

    const timer = setInterval(() => {
      setHours((prev) => {
        if (prev >= 72) return 0;
        return prev + 0.5;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [isVisible]);

  // Update battery level based on hours (0-72)
  useEffect(() => {
    setBatteryLevel((hours / 72) * 100);
  }, [hours]);

  // Calculate which step should be active based on progress
  useEffect(() => {
    const stepIndex = Math.floor((progress / 100) * processSteps.length);
    setActiveStep(stepIndex < processSteps.length ? stepIndex + 1 : null);
  }, [progress]);

  // Get battery color based on level
  const getBatteryColor = (level: number) => {
    if (level < 20) return 'from-red-500 to-red-600';
    if (level < 50) return 'from-yellow-500 to-orange-500';
    if (level < 80) return 'from-blue-500 to-cyan-500';
    return 'from-green-400 to-emerald-500';
  };

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900" />
      
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            製作流程
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            標準化的服務流程，確保每個專案都能高效高品質完成
          </p>
        </div>

        {/* Apple-style Battery Banner - 72 Hours */}
        <div className={`mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-gray-800 via-gray-900 to-black p-1 border border-gray-700">
            {/* Animated battery fill background */}
            <div 
              className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-emerald-500/15 to-green-400/10 transition-all duration-300"
              style={{ 
                width: `${batteryLevel}%`,
                transition: 'width 0.3s ease-out'
              }}
            />
            
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '30px 30px',
              }} />
            </div>
            
            {/* Main content */}
            <div className="relative bg-black/40 backdrop-blur-sm rounded-[30px] p-8 md:p-12 overflow-hidden">
              {/* Top glow line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />
              
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
                {/* Left: Title and description */}
                <div className="text-center lg:text-left flex-1">
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
                    <BatteryCharging className="w-5 h-5 text-green-400" />
                    <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">極速製作</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3">
                    一個專案
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
                      72小時
                    </span>
                    完成
                  </h3>
                  <p className="text-gray-400 text-lg">
                    品質不打折，讓您的專案快速上線
                  </p>
                </div>
                
                {/* Right: Battery indicator */}
                <div className="flex-shrink-0">
                  {/* Apple-style battery */}
                  <div className="relative">
                    {/* Battery body */}
                    <div className="w-48 h-24 md:w-56 md:h-28 rounded-2xl border-4 border-gray-600 p-1.5 relative overflow-hidden bg-gray-900/50">
                      {/* Battery fill */}
                      <div 
                        className={`h-full rounded-xl bg-gradient-to-r ${getBatteryColor(batteryLevel)} transition-all duration-300 relative overflow-hidden`}
                        style={{ width: `${Math.max(batteryLevel, 3)}%` }}
                      >
                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
                        {/* Animated pulse when charging */}
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </div>
                      
                      {/* Grid lines on battery */}
                      <div className="absolute inset-0 flex">
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className="flex-1 border-r border-gray-700/50 last:border-r-0" />
                        ))}
                      </div>
                    </div>
                    
                    {/* Battery terminal (positive) */}
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-3 h-10 md:h-12 bg-gray-600 rounded-r-lg" />
                    
                    {/* Hours display overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl md:text-5xl font-black text-white drop-shadow-lg tabular-nums">
                          {Math.floor(hours)}
                        </span>
                        <span className="text-lg text-gray-400 font-medium">HRS</span>
                      </div>
                    </div>
                    
                    {/* Charging indicator */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 bg-green-500 rounded-full">
                      <Zap className="w-3 h-3 text-white" />
                      <span className="text-xs font-bold text-white">充電中</span>
                    </div>
                  </div>
                  
                  {/* Percentage below */}
                  <div className="mt-4 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full border border-gray-700">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getBatteryColor(batteryLevel)} animate-pulse`} />
                      <span className="text-white font-semibold">{Math.floor(batteryLevel)}%</span>
                      <span className="text-gray-500 text-sm">已完成</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Bottom stats */}
              <div className="mt-8 pt-6 border-t border-gray-800 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span className="text-white text-sm">24/7 待命</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span className="text-white text-sm">品質保證</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className={`mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-rose-500 via-orange-500 via-yellow-400 via-emerald-400 via-blue-500 to-violet-500 rounded-full transition-all duration-300 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Process Steps */}
        <div className="relative">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={step.id}
                className={`relative transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
                onMouseEnter={() => setActiveStep(step.id)}
                onMouseLeave={() => setActiveStep(null)}
              >
                <div
                  className={`bg-gray-900/90 backdrop-blur-sm rounded-xl p-6 text-center transition-all duration-500 cursor-pointer h-full border border-gray-800 ${
                    activeStep === step.id
                      ? `shadow-2xl ${step.glowColor} scale-105 -translate-y-2 border-gray-600`
                      : 'shadow-lg hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  {/* Step Number with Gradient */}
                  <div 
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center transition-all duration-500 ${
                      activeStep === step.id
                        ? `bg-gradient-to-br ${step.gradient} text-white scale-125 shadow-lg ${step.glowColor}`
                        : 'bg-gray-800 text-gray-500'
                    }`}
                  >
                    {step.id}
                  </div>

                  {/* Icon with Gradient Background */}
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-500 ${
                      activeStep === step.id
                        ? `bg-gradient-to-br ${step.gradient} text-white shadow-lg ${step.glowColor} scale-110`
                        : 'bg-gray-800 text-gray-500'
                    }`}
                  >
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className={`text-base font-bold mb-2 transition-colors duration-300 ${
                    activeStep === step.id ? 'text-white' : 'text-gray-300'
                  }`}>
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Active Indicator */}
                  <div 
                    className={`mt-4 h-1 rounded-full transition-all duration-500 bg-gradient-to-r ${step.gradient} ${
                      activeStep === step.id ? 'opacity-100 w-full' : 'opacity-0 w-0'
                    }`}
                  />
                </div>

                {/* Connection Arrow (except last item) */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <div 
                      className={`w-6 h-0.5 transition-all duration-500 ${
                        activeStep && activeStep > step.id
                          ? `bg-gradient-to-r ${step.gradient}`
                          : 'bg-gray-800'
                      }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Flow Animation */}
        <div className={`mt-12 flex justify-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse delay-100" />
            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-200" />
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse delay-300" />
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-400" />
            <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse delay-500" />
            <span className="ml-2">流程自動演示中</span>
          </div>
        </div>
      </div>
    </section>
  );
}
