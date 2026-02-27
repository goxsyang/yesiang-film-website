import { useState } from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import MotionAbout from './sections/MotionAbout';
import Services from './sections/Services';
import Works from './sections/Works';
import About from './sections/About';
import Team from './sections/Team';
import Process from './sections/Process';
import PriceCalculator from './sections/PriceCalculator';
import Blog from './sections/Blog';
import Footer from './sections/Footer';
import { MessageCircle, Calculator, ArrowRight } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar currentPage={currentPage} onPageChange={handlePageChange} />

      <main>
        {currentPage === 'home' && (
          <>
            <Hero />
            <MotionAbout />
            <Services />
            <Works />
            <About />
            <Team />
            <Process />
            <PriceCalculator />
          </>
        )}

        {currentPage === 'works' && (
          <>
            <div className="pt-24 pb-12 bg-black">
              <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <span className="inline-block px-4 py-2 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full mb-4 border border-blue-500/20">
                  Portfolio
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">作品案例</h1>
                <p className="text-gray-400 max-w-xl">精選影片作品展示，點擊觀看完整影片</p>
              </div>
            </div>
            <Works />
          </>
        )}

        {currentPage === 'services' && (
          <>
            <div className="pt-24 pb-12 bg-black">
              <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <span className="inline-block px-4 py-2 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full mb-4 border border-blue-500/20">
                  Services
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">服務介紹</h1>
                <p className="text-gray-400 max-w-xl">提供專業的影像製作服務，滿足您的各種需求</p>
              </div>
            </div>
            <Services />
            <Process />
            <PriceCalculator />
          </>
        )}

        {currentPage === 'blog' && (
          <Blog onPageChange={handlePageChange} />
        )}

        {currentPage === 'calculator' && (
          <>
            <div className="pt-24 pb-12 bg-black">
              <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full mb-4 border border-blue-500/20">
                  <Calculator className="w-4 h-4" />
                  Price Calculator
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">影片製作預算估算</h1>
                <p className="text-gray-400 max-w-xl mx-auto">快速估算您的影片製作預算，取得初步報價</p>
              </div>
            </div>
            <PriceCalculator />
          </>
        )}

        {currentPage === 'about' && (
          <>
            <div className="pt-24 pb-12 bg-black">
              <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <span className="inline-block px-4 py-2 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full mb-4 border border-blue-500/20">
                  About Us
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">關於我們</h1>
                <p className="text-gray-400 max-w-xl">了解野象映畫的故事、團隊與理念</p>
              </div>
            </div>
            <MotionAbout />
            <About />
            <Team />
          </>
        )}

        {currentPage === 'contact' && (
          <div className="pt-24 pb-24 min-h-screen bg-black">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <span className="inline-block px-4 py-2 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full mb-4 border border-blue-500/20">
                Contact
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">聯繫我們</h1>
              <p className="text-gray-400 mb-12 max-w-xl">有任何問題或合作意向，歡迎與我們聯繫</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Contact Info Cards */}
                <div className="space-y-4">
                  <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">📍</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-1">地址</h3>
                        <p className="text-gray-400">台北市南港區南港路二段38巷37號3樓</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">📧</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-1">Email</h3>
                        <p className="text-gray-400">info@yesiangfilm.com</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-1">LINE</h3>
                        <p className="text-gray-400">@yesiang</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">☎️</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-1">電話</h3>
                        <p className="text-gray-400">02-8292-3425</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Card */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
                  <h3 className="text-2xl font-bold text-white mb-4">準備好開始了嗎？</h3>
                  <p className="text-gray-400 mb-8">
                    無論您有明確的製作需求，或只是想先聊聊想法，我們都很樂意與您交流。
                  </p>
                  <div className="space-y-4">
                    <a
                      href="https://line.me/ti/p/@yesiang"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white font-medium rounded-xl hover:from-green-500 hover:to-green-400 transition-all"
                    >
                      <MessageCircle className="w-5 h-5" />
                      LINE 立即諮詢
                    </a>
                    <button
                      onClick={() => handlePageChange('calculator')}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-gray-800 text-white font-medium rounded-xl hover:bg-gray-700 transition-all border border-gray-600"
                    >
                      <Calculator className="w-5 h-5" />
                      預算估算
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
