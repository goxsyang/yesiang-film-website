import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Facebook, Youtube, Instagram, ArrowUpRight } from 'lucide-react';

const socialLinks = [
  { name: 'Facebook', icon: <Facebook className="w-5 h-5" />, url: 'https://www.facebook.com/YesiangFilm', color: 'hover:bg-blue-600' },
  { name: 'YouTube', icon: <Youtube className="w-5 h-5" />, url: 'https://www.youtube.com/@yesiangfilm', color: 'hover:bg-red-600' },
  { name: 'Instagram', icon: <Instagram className="w-5 h-5" />, url: 'https://www.instagram.com/yesiang_film/', color: 'hover:bg-pink-600' },
];

const quickLinks = [
  { name: '首頁', href: '#home' },
  { name: '作品案例', href: '#works' },
  { name: '服務介紹', href: '#services' },
  { name: '預算估算', href: '#calculator' },
  { name: '關於我們', href: '#about' },
  { name: '聯繫我們', href: '#contact' },
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="relative bg-[#1a1a1a] text-white overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className={`absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20 rounded-full blur-3xl transition-all duration-3000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
          style={{ animation: isVisible ? 'pulse 8s ease-in-out infinite' : 'none' }}
        />
        <div 
          className={`absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-amber-900/20 via-transparent to-rose-900/20 rounded-full blur-3xl transition-all duration-3000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
          style={{ animation: isVisible ? 'pulse 10s ease-in-out infinite reverse' : 'none' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Section */}
          <div className={`lg:col-span-2 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Logo with glow effect */}
            <div className="relative inline-block mb-8 group">
              <div className="absolute inset-0 bg-white/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img 
                src="/images/logo.png" 
                alt="野象映畫" 
                className="relative h-14 w-auto brightness-0 invert hover:brightness-100 hover:invert-0 transition-all duration-500"
              />
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mb-8">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white transition-all duration-300 ${social.color} hover:scale-110 hover:shadow-lg ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${index * 100 + 200}ms` }}
                  onMouseEnter={() => setHoveredLink(social.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <a 
                href="https://maps.google.com/?q=台北市南港區南港路二段38巷37號3樓"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-300 group"
              >
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:translate-x-1 transition-transform">台北市南港區南港路二段38巷37號3樓</span>
              </a>
              <a 
                href="mailto:info@yesiangfilm.com"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300 group"
              >
                <Mail className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:translate-x-1 transition-transform">info@yesiangfilm.com</span>
              </a>
              <a 
                href="https://line.me/ti/p/@yesiang"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-[#06C755] transition-colors duration-300 group"
              >
                <MessageCircle className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:translate-x-1 transition-transform">@yesiang</span>
              </a>
              <a 
                href="tel:02-8292-3425"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300 group"
              >
                <Phone className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:translate-x-1 transition-transform">02-8292-3425</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-white to-transparent" />
              快速連結
            </h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`group flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                  style={{ transitionDelay: `${index * 50 + 400}ms` }}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <ArrowUpRight className={`w-4 h-4 transition-all duration-300 ${hoveredLink === link.name ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`} />
                  <span className="group-hover:translate-x-2 transition-transform">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-white to-transparent" />
              開始合作
            </h4>
            <p className="text-gray-400 mb-6 leading-relaxed">
              準備好打造您的專屬影片了嗎？
              <br />
              立即聯繫我們，獲取專業建議與報價。
            </p>
            <a
              href="https://line.me/ti/p/@yesiang"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-medium hover:bg-gray-100 transition-all duration-300 hover:scale-105 group"
            >
              <MessageCircle className="w-5 h-5" />
              立即諮詢
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Divider with gradient */}
        <div className="relative my-12">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-700 to-transparent h-px" />
        </div>

        {/* Bottom Bar */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-gray-500 text-sm">
            Copyright © {new Date().getFullYear()} 野象映畫有限公司. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/privacy-policy"
              className="text-gray-500 hover:text-white text-sm transition-colors duration-200"
            >
              隱私政策
            </a>
            <a
              href="/terms-of-service"
              className="text-gray-500 hover:text-white text-sm transition-colors duration-200"
            >
              服務條款
            </a>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.1); opacity: 0.3; }
        }
      `}</style>
    </footer>
  );
}
