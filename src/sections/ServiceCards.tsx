import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ServiceCard {
  id: number;
  title: string;
  description: string;
  image: string;
}

const services: ServiceCard[] = [
  {
    id: 1,
    title: '形象片',
    description: '為企業打造專業形象，傳遞品牌核心價值與願景',
    image: '/images/card1-bg.jpg',
  },
  {
    id: 2,
    title: '簡介/宣傳片',
    description: '產品與服務的視覺化呈現，提升商業傳播效果',
    image: '/images/card2-bg.jpg',
  },
  {
    id: 3,
    title: '微電影',
    description: '用故事打動人心，創造深刻的品牌印象',
    image: '/images/card3-bg.jpg',
  },
];

export default function ServiceCards() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-24 bg-[#F0F0F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#333333] mb-4">
            我們的服務
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            著重創意與影像間的對話，以一條龍的影像製作方式服務超過數十家公私部門
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Background Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    hoveredCard === service.id ? 'scale-110' : 'scale-100'
                  }`}
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Arrow Icon */}
                <div
                  className={`flex items-center gap-1 text-white text-sm font-medium transition-all duration-300 ${
                    hoveredCard === service.id
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-2'
                  }`}
                >
                  了解更多
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Hover Border Effect */}
              <div
                className={`absolute inset-0 rounded-2xl border-2 border-white/20 transition-opacity duration-300 ${
                  hoveredCard === service.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
