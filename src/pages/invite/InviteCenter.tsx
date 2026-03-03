import { ArrowLeft, Image as ImageIcon, Trophy, List, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../../components/BottomNav';

export default function InviteCenter() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <header className="sticky top-0 z-50 flex items-center bg-white/90 backdrop-blur-md p-4 border-b border-slate-100">
        <button className="text-slate-800" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold mr-6">邀请中心</h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        <div className="p-4 pb-0">
          <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-2 text-slate-800">分享 AI 的力量</h2>
              <p className="text-slate-500 text-sm mb-6">通过多级邀请系统，获取持续的奖励与推荐金</p>

              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">您的专属邀请码</p>
                      <p className="text-2xl font-mono font-bold text-[#0db9f2]">AI8888</p>
                    </div>
                    <button className="bg-[#0db9f2] text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg shadow-[#0db9f2]/20">
                      复制
                    </button>
                  </div>
                  <div className="h-px bg-slate-200/50 w-full"></div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="truncate">
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">邀请链接</p>
                      <p className="text-xs truncate text-slate-500">https://ai.service/invite/u123456</p>
                    </div>
                    <button className="text-[#0db9f2] bg-[#0db9f2]/10 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap">
                      分享
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#0db9f2]/5 rounded-full blur-3xl"></div>
          </div>
        </div>

        <section className="px-4 py-6">
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 active:bg-slate-50 transition-colors text-left">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500 shrink-0">
                <ImageIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-800">邀请海报</h3>
                <p className="text-[10px] text-slate-500">生成专属推广图</p>
              </div>
            </button>
            <button className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 active:bg-slate-50 transition-colors text-left">
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-800">收益排行</h3>
                <p className="text-[10px] text-slate-500">查看达人榜单</p>
              </div>
            </button>
            <button
              onClick={() => navigate('/invite/record')}
              className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 active:bg-slate-50 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                <List className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-800">邀请记录</h3>
                <p className="text-[10px] text-slate-500">明细与状态</p>
              </div>
            </button>
            <button
              onClick={() => navigate('/invite/referrer')}
              className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 active:bg-slate-50 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-800">我的推荐人</h3>
                <p className="text-[10px] text-slate-500">查看上级信息</p>
              </div>
            </button>
          </div>
        </section>

        <section className="px-4 py-2">
          <h3 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-[0.2em] px-1">邀请奖励规则</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#0db9f2]/10 flex items-center justify-center text-[#0db9f2] font-bold shrink-0">1</div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">一级奖励：10% 佣金</h4>
                <p className="text-xs text-slate-500 mt-0.5">直接邀请的好友下单，您可获 10% 奖励</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#0db9f2]/10 flex items-center justify-center text-[#0db9f2] font-bold shrink-0">2</div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">二级奖励：1% 佣金</h4>
                <p className="text-xs text-slate-500 mt-0.5">间接邀请的用户下单，您可获 1% 奖励</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-24 left-0 right-0 px-6 pointer-events-none z-40 max-w-md mx-auto">
        <button className="w-full h-14 bg-[#0db9f2] text-white font-bold rounded-full shadow-xl shadow-[#0db9f2]/30 flex items-center justify-center gap-2 pointer-events-auto transform transition active:scale-95">
          <span>立即邀请好友</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}