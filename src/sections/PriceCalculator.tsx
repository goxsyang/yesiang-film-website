import { useState } from 'react';
import { Calculator, MessageCircle, ArrowRight, Clock, Users, Film, Palette, Mic } from 'lucide-react';

// Video types with pricing
const videoTypes = [
  { id: 'ai-video', name: 'AI 影片製作', basePrice: 80000, minPrice: 60000, maxPrice: 150000 },
  { id: 'commercial', name: '商業廣告影片', basePrice: 120000, minPrice: 80000, maxPrice: 300000 },
  { id: 'corporate', name: '企業形象影片', basePrice: 100000, minPrice: 70000, maxPrice: 250000 },
  { id: 'documentary', name: '活動紀錄影片', basePrice: 60000, minPrice: 40000, maxPrice: 150000 },
  { id: 'shortvideo', name: '短影音製作', basePrice: 50000, minPrice: 30000, maxPrice: 120000 },
  { id: 'promo', name: '簡介/宣傳影片', basePrice: 80000, minPrice: 50000, maxPrice: 200000 },
];

// Duration options
const durationOptions = [
  { value: 30, label: '30 秒', multiplier: 0.7 },
  { value: 60, label: '1 分鐘', multiplier: 1 },
  { value: 120, label: '2 分鐘', multiplier: 1.3 },
  { value: 180, label: '3 分鐘', multiplier: 1.6 },
  { value: 300, label: '5 分鐘', multiplier: 2 },
  { value: 600, label: '10 分鐘以上', multiplier: 3 },
];

// Service addons
const serviceAddons = [
  { id: 'script', name: '腳本撰寫', price: 15000, icon: <Palette className="w-4 h-4" /> },
  { id: 'voiceover', name: '專業配音', price: 8000, icon: <Mic className="w-4 h-4" /> },
  { id: 'animation', name: '動畫特效', price: 25000, icon: <Film className="w-4 h-4" /> },
  { id: 'multilingual', name: '多語言版本', price: 12000, icon: <Users className="w-4 h-4" /> },
  { id: 'rush', name: '急件處理', price: 20000, icon: <Clock className="w-4 h-4" /> },
];

export default function PriceCalculator() {
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedDuration, setSelectedDuration] = useState<number>(60);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const selectedVideo = videoTypes.find((v) => v.id === selectedType);
  const durationOption = durationOptions.find((d) => d.value === selectedDuration);

  // Calculate total price
  const calculatePrice = () => {
    if (!selectedVideo || !durationOption) return 0;
    
    const basePrice = selectedVideo.basePrice;
    const durationMultiplier = durationOption.multiplier;
    const addonsPrice = selectedAddons.reduce((sum, addonId) => {
      const addon = serviceAddons.find((a) => a.id === addonId);
      return sum + (addon?.price || 0);
    }, 0);
    
    return Math.round(basePrice * durationMultiplier + addonsPrice);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('zh-TW', {
      style: 'currency',
      currency: 'TWD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const totalPrice = calculatePrice();

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6 border border-white/20">
            <Calculator className="w-4 h-4" />
            影片製作預算估算
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            快速估算您的影片製作預算
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            選擇影片類型、時長與所需服務，立即獲得初步報價
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Panel - Options */}
          <div className="lg:col-span-3 space-y-8">
            {/* Video Type Selection */}
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Film className="w-5 h-5" />
                選擇影片類型
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {videoTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-xl text-left transition-all duration-300 border ${
                      selectedType === type.id
                        ? 'bg-white text-black border-white'
                        : 'bg-gray-800/50 text-white border-gray-700 hover:bg-gray-800 hover:border-gray-600'
                    }`}
                  >
                    <p className="font-medium">{type.name}</p>
                    <p className="text-sm opacity-60 mt-1">
                      {formatPrice(type.minPrice)} 起
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Selection */}
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                選擇影片時長
              </h3>
              <div className="flex flex-wrap gap-2">
                {durationOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedDuration(option.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                      selectedDuration === option.value
                        ? 'bg-white text-black border-white'
                        : 'bg-gray-800/50 text-white border-gray-700 hover:bg-gray-800 hover:border-gray-600'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Addons Selection */}
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Palette className="w-5 h-5" />
                加值服務（選填）
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {serviceAddons.map((addon) => (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 border ${
                      selectedAddons.includes(addon.id)
                        ? 'bg-white text-black border-white'
                        : 'bg-gray-800/50 text-white border-gray-700 hover:bg-gray-800 hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {addon.icon}
                      <span className="font-medium">{addon.name}</span>
                    </div>
                    <span className={`text-sm ${selectedAddons.includes(addon.id) ? 'text-black/60' : 'text-white/60'}`}>
                      +{formatPrice(addon.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 bg-gray-900/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-800">
              <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                預算估算
              </h3>

              {selectedType ? (
                <>
                  {/* Selected Items */}
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center pb-3 border-b border-gray-800">
                      <span className="text-gray-500">影片類型</span>
                      <span className="font-medium text-white">{selectedVideo?.name}</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-gray-800">
                      <span className="text-gray-500">影片時長</span>
                      <span className="font-medium text-white">{durationOption?.label}</span>
                    </div>
                    {selectedAddons.length > 0 && (
                      <div className="pb-3 border-b border-gray-800">
                        <span className="text-gray-500 block mb-2">加值服務</span>
                        <div className="flex flex-wrap gap-2">
                          {selectedAddons.map((addonId) => {
                            const addon = serviceAddons.find((a) => a.id === addonId);
                            return (
                              <span key={addonId} className="px-2 py-1 bg-gray-800 rounded text-sm text-gray-300">
                                {addon?.name}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Price Display */}
                  <div className="bg-gray-800/50 rounded-2xl p-6 mb-6 border border-gray-700">
                    <p className="text-gray-500 text-sm mb-1">預估費用</p>
                    <p className="text-4xl font-black text-white">
                      {formatPrice(totalPrice)}
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                      * 此為參考價格，實際報價依專案複雜度調整
                    </p>
                  </div>

                  {/* Price Range */}
                  {selectedVideo && (
                    <div className="mb-6 text-sm text-gray-500">
                      <p>價格區間：{formatPrice(selectedVideo.minPrice)} - {formatPrice(selectedVideo.maxPrice)}</p>
                    </div>
                  )}

                  {/* CTA */}
                  <a
                    href="https://line.me/ti/p/@yesiang"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-black rounded-xl font-medium hover:bg-gray-200 transition-all duration-300 hover:scale-[1.02]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    聯繫我們取得詳細報價
                  </a>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calculator className="w-8 h-8 text-gray-500" />
                  </div>
                  <p className="text-gray-500">
                    請選擇左側選項
                    <br />
                    開始估算您的影片預算
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">
            需要更詳細的報價或有特殊需求？
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:info@yesiangfilm.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-all duration-300 hover:scale-105 border border-gray-700"
            >
              發送 Email 詢問
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:02-8292-3425"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-all duration-300 hover:scale-105 border border-gray-700"
            >
              撥打電話 02-8292-3425
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
