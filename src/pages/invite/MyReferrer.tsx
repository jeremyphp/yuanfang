import { ArrowLeft, PartyPopper, Quote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../../components/BottomNav';

export default function MyReferrer() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#f8fbfc]">
      <header className="sticky top-0 z-50 flex items-center p-4">
        <button onClick={() => navigate(-1)} className="text-slate-800">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold mr-6 text-slate-800">我的推荐人</h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 px-4">
        <div className="flex flex-col items-center mt-6 mb-8">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full border-4 border-[#0db9f2]/20 p-1">
              <img
                src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                alt="Referrer"
                className="w-full h-full rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-[#0db9f2] text-white p-1 rounded-full border-2 border-white">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-1">TechMaster_AI</h2>
          <p className="text-[#0db9f2] text-sm font-medium mb-3">已认证用户</p>
          <div className="bg-slate-100 text-slate-500 text-xs px-4 py-1.5 rounded-full">
            已成功推荐 100+ 用户
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-[#0db9f2]/10 flex items-center justify-center shrink-0">
            <PartyPopper className="w-6 h-6 text-[#0db9f2]" />
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">加入时间</p>
            <p className="text-sm text-slate-800 font-medium leading-snug">
              他于 2023年10月24日 邀请你加入元方 AI
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8 relative">
          <div className="h-24 bg-gradient-to-r from-blue-100 to-cyan-50 relative overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')] bg-cover bg-center mix-blend-overlay"></div>
          </div>
          <div className="p-6 pt-8 relative">
            <div className="absolute top-0 left-6 -translate-y-1/2 bg-white rounded-full p-1">
              <Quote className="w-8 h-8 text-[#0db9f2] fill-[#0db9f2]/20" />
            </div>
            <p className="text-slate-800 font-medium text-lg italic leading-relaxed mb-4">
              “探索人工智能的无限可能，很高兴能在元方与你相遇。让我们一起开启 AI 创作之旅！”
            </p>
            <p className="text-[#0db9f2] text-sm font-medium">—— 元方 AI 社区合作伙伴</p>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-slate-800 text-lg mb-4">入驻记录</h3>
          <div className="ml-2 border-l-2 border-slate-100 pl-6 relative space-y-6">
            <div className="relative">
              <div className="absolute -left-[29px] top-1 w-3 h-3 bg-[#0db9f2] rounded-full ring-4 ring-white"></div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">成功入驻元方社区</h4>
              <p className="text-xs text-slate-400">2023-10-24 14:20</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[29px] top-1 w-3 h-3 bg-slate-200 rounded-full ring-4 ring-white"></div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">接受邀请链接</h4>
              <p className="text-xs text-slate-400">2023-10-24 14:15</p>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}