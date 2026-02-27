import { useState, useEffect, useRef } from 'react';

// Client list from the document
const clientList = [
  { name: '台灣中油', subtitle: 'CPC Corporation' },
  { name: 'BenQ', subtitle: '' },
  { name: 'Qisda', subtitle: '' },
  { name: '文化部', subtitle: 'Ministry of Culture' },
  { name: '教育部', subtitle: '' },
  { name: '公視', subtitle: '' },
  { name: '司法院', subtitle: 'Judicial Yuan' },
  { name: '臺北市政府', subtitle: '' },
  { name: '高雄市政府', subtitle: '' },
  { name: 'Undiscovered Taipei', subtitle: '臺北市觀光品牌' },
  { name: '臺北市觀光傳播局', subtitle: '' },
  { name: '臺中市政府觀光旅遊局', subtitle: '' },
  { name: 'NCDR', subtitle: '國家災害防救科技中心' },
  { name: '新北市政府新聞局', subtitle: '' },
  { name: '臺北市政府教育局', subtitle: '' },
  { name: '原住民族電視台', subtitle: 'TITV 16 / Alian 96.3' },
  { name: '新北市政府經濟發展局', subtitle: '' },
  { name: '苗栗縣政府', subtitle: '' },
  { name: '南臺科技大學', subtitle: '' },
  { name: 'TAITRA', subtitle: '中華民國對外貿易發展協會' },
  { name: '台灣精品', subtitle: 'Taiwan Excellence' },
  { name: 'JOHNSON', subtitle: '喬山健康科技' },
  { name: '臺北市政府地政局', subtitle: '' },
  { name: '嘉義縣政府', subtitle: '' },
  { name: 'Rakuten Monkeys', subtitle: '樂天桃猿' },
  { name: '屏東縣政府', subtitle: '' },
  { name: '國立臺灣師範大學', subtitle: '' },
  { name: '國立臺北護理健康大學', subtitle: '' },
  { name: '臺北市政府消防局', subtitle: '' },
  { name: '新北市政府文化局', subtitle: '' },
  { name: '輔仁大學', subtitle: '' },
  { name: '國立成功大學', subtitle: '' },
  { name: '臺北市立大學', subtitle: '' },
  { name: '臺中市政府', subtitle: '' },
  { name: '花蓮縣政府', subtitle: '' },
  { name: '國立教育廣播電臺', subtitle: '' },
  { name: '中國文化大學', subtitle: '' },
  { name: '國立高雄師範大學', subtitle: '' },
  { name: '勞動部勞動力發展署', subtitle: '' },
  { name: '中華奧林匹克委員會', subtitle: '' },
  { name: '高雄市政府教育局', subtitle: '' },
  { name: '彰化縣政府', subtitle: '' },
  { name: '南部科學園區管理局', subtitle: '' },
  { name: '國立臺灣科學教育館', subtitle: '' },
  { name: '桃園市政府社會局', subtitle: '' },
  { name: '新北市政府社會局', subtitle: '' },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [clientVisible, setClientVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          setTimeout(() => setClientVisible(true), 300);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="relative py-24 bg-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
            Trusted By
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            合作品牌單位
          </h2>
        </div>

        {/* Client List - Apple Style */}
        <div className={`transition-all duration-1000 delay-300 ${clientVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Client Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {clientList.map((client, index) => (
              <div
                key={index}
                className={`group relative bg-gray-900/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-800 hover:border-gray-600 hover:bg-gray-800/80 transition-all duration-500 ${
                  clientVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 30}ms` }}
              >
                {/* Client Name */}
                <div className="text-center">
                  <p className="font-semibold text-gray-200 text-sm leading-tight group-hover:text-white transition-colors">
                    {client.name}
                  </p>
                  {client.subtitle && (
                    <p className="text-xs text-gray-500 mt-1 leading-tight">
                      {client.subtitle}
                    </p>
                  )}
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 rounded-2xl -z-10 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
