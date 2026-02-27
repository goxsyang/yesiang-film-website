import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';

interface WorkItem {
  id: number;
  title: string;
  category: string;
  duration: string;
  image: string;
  videoUrl: string;
}

const works: WorkItem[] = [
  {
    id: 1,
    title: '2025 高雄市政府教育局數位學習展宣傳影片《數位大玩家》',
    category: 'AI 動畫',
    duration: '00:40',
    image: '/images/work1.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=hvECTYnxrKg',
  },
  {
    id: 2,
    title: '2025 茱麗葉診所高階乳房醫學中心《安心，是專業最溫柔的樣子》',
    category: '形象片',
    duration: '01:06',
    image: '/images/work2.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=7LhzBDu4ylY',
  },
  {
    id: 3,
    title: '2025 第三屆首惜廚師賽事宣傳影片｜從看見，到參與',
    category: '活動紀錄',
    duration: '02:07',
    image: '/images/work3.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=n3TXfK2Sqsc',
  },
  {
    id: 4,
    title: '2025 高雄市政府新聞局大型活動宣傳影片《秋之慶典，高雄盛大開場》',
    category: '活動紀錄',
    duration: '00:25',
    image: '/images/work4.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=cBsfvXO36-U',
  },
  {
    id: 5,
    title: '2025 第三屆首席廚賽事全紀錄',
    category: '活動紀錄',
    duration: '01:43',
    image: '/images/work5.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=2JoXW4X6CCM',
  },
  {
    id: 6,
    title: '2025 新北群眾募資輔導計畫成果發表暨宣傳影片',
    category: '宣傳片',
    duration: '01:31',
    image: '/images/work6.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=aPnJ50u0w2E',
  },
];

export default function Works() {
  const [hoveredWork, setHoveredWork] = useState<number | null>(null);

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              作品案例
            </h2>
            <p className="text-gray-400 max-w-xl">
              精選影片作品展示，點擊觀看完整影片
            </p>
          </div>

          <a
            href="https://www.youtube.com/@yesiangfilm/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-6 py-3 border border-gray-700 rounded-lg text-sm font-medium text-white hover:bg-white hover:text-black hover:border-white transition-all duration-200 group"
          >
            查看全部
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((work) => (
            <a
              key={work.id}
              href={work.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              onMouseEnter={() => setHoveredWork(work.id)}
              onMouseLeave={() => setHoveredWork(null)}
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    hoveredWork === work.id ? 'scale-110' : 'scale-100'
                  }`}
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Play Button */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                  hoveredWork === work.id ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Play className="w-7 h-7 text-black ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute top-4 right-4 px-2 py-1 bg-black/70 text-white text-xs font-medium rounded">
                {work.duration}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="inline-block px-2 py-1 bg-white/20 text-white text-xs font-medium rounded mb-2">
                  {work.category}
                </span>
                <h3 className="text-white font-bold leading-snug line-clamp-2">
                  {work.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 sm:hidden">
          <a
            href="https://www.youtube.com/@yesiangfilm/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-700 rounded-lg text-sm font-medium text-white hover:bg-white hover:text-black hover:border-white transition-all duration-200"
          >
            查看全部
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
