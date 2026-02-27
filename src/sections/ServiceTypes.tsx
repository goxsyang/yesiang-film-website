import { useState } from 'react';
import { ArrowRight, Image, Building2, Music, Film, Megaphone, Video } from 'lucide-react';

interface ServiceType {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
}

const serviceTypes: ServiceType[] = [
  {
    id: 'portrait',
    title: '形象片',
    icon: <Image className="w-6 h-6" />,
    description: '企業品牌形象影片製作',
  },
  {
    id: 'commercial',
    title: '廣告',
    icon: <Megaphone className="w-6 h-6" />,
    description: '創意廣告與行銷影片',
  },
  {
    id: 'mv',
    title: 'MV',
    icon: <Music className="w-6 h-6" />,
    description: '音樂錄影帶製作',
  },
  {
    id: 'film',
    title: '微電影',
    icon: <Film className="w-6 h-6" />,
    description: '故事性影像創作',
  },
  {
    id: 'corporate',
    title: '簡介/宣傳片',
    icon: <Video className="w-6 h-6" />,
    description: '產品與服務介紹影片',
  },
  {
    id: 'documentary',
    title: '紀錄片',
    icon: <Building2 className="w-6 h-6" />,
    description: '活動紀錄與專題紀錄',
  },
];

export default function ServiceTypes() {
  const [hoveredType, setHoveredType] = useState<string | null>(null);

  return (
    <section className="py-24 bg-[#F0F0F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#333333] mb-4">
              服務類型
            </h2>
            <p className="text-gray-500 max-w-xl">
              引人入勝的創意元素，帶來全新影片製作體驗
            </p>
          </div>

          <button className="hidden sm:inline-flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg text-sm font-medium text-[#333333] hover:bg-black hover:text-white hover:border-black transition-all duration-200 group">
            查看全部
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        {/* Service Types Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {serviceTypes.map((type) => (
            <div
              key={type.id}
              className="group relative bg-white rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              onMouseEnter={() => setHoveredType(type.id)}
              onMouseLeave={() => setHoveredType(null)}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors duration-300 ${
                  hoveredType === type.id
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-[#333333]'
                }`}
              >
                {type.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-[#333333] mb-2">
                {type.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500">{type.description}</p>

              {/* Hover Arrow */}
              <div
                className={`absolute top-4 right-4 transition-all duration-300 ${
                  hoveredType === type.id
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 -translate-x-2'
                }`}
              >
                <ArrowRight className="w-5 h-5 text-black" />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 sm:hidden">
          <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 rounded-lg text-sm font-medium text-[#333333] hover:bg-black hover:text-white hover:border-black transition-all duration-200">
            查看全部
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
