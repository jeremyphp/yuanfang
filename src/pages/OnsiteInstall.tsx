import { ArrowLeft, ChevronDown, MessageSquare, Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { BottomNav } from "../components/BottomNav";

export function OnsiteInstall() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pb-32">
      {/* Top Navigation Bar */}
      <div className="flex items-center bg-white dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 p-4 sticky top-0 z-10 max-w-2xl mx-auto w-full">
        <div 
          onClick={() => navigate(-1)}
          className="flex size-10 shrink-0 items-center justify-start cursor-pointer"
        >
          <ArrowLeft className="w-6 h-6 text-slate-900 dark:text-slate-100" />
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">
          OpenClaw 上门安装
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto max-w-2xl mx-auto w-full">
        {/* Filter Tabs */}
        <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-1 rounded-xl bg-primary text-white px-4 text-sm font-medium">
            综合排序
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 text-sm font-medium">
            距离最近
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 text-sm font-medium">
            价格优先
          </button>
        </div>

        {/* Service Provider List */}
        <div className="flex flex-col gap-4 px-4 pb-4">
          {/* Card 1 */}
          <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-900/50 p-4 border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex gap-4">
              <div className="size-20 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="Technical professional in a uniform working"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAdg59v_RefyvsikJAa3wL_7w-JdP1kk04hR-XDNanPehugaMeO5HnefvKPvAE1IzdXUekAL328ozC5eJznE4VJbrXD96YYEUHCUZ_QUlHkQYkPrIWHvqhTMneoOQrk3Hjv9sPDGmN7pWP5aX5sKMZKuWGMJp9gqCLDJLVJ3XuWY9RIfCjA7gjaHbfrn4W024WAdMV4Z3vhhBwsfdtApD8rRkFwBXZ5R1LQkCxxRRNstD7Wb64j3qyX42yEzpgBIDz1q4ZTgIcY_AH"
                />
              </div>
              <div className="flex flex-col justify-between flex-1">
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">认证安装中心</h3>
                    <span className="inline-flex items-center rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                      已认证
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-orange-500 font-bold flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-orange-500" /> 4.9
                    </span>
                    <span>|</span>
                    <span>销量 1200+</span>
                    <span>|</span>
                    <span>2.5km</span>
                  </div>
                </div>
                <div className="flex items-center text-xs text-slate-400">服务：全屋净水、智能锁、卫浴安装</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-1 border-t border-slate-50 dark:border-slate-800 pt-3">
              <div className="flex items-baseline gap-0.5">
                <span className="text-primary text-xs font-bold">¥</span>
                <span className="text-primary text-xl font-bold">199</span>
                <span className="text-slate-400 text-xs ml-1">起</span>
              </div>
              <Link to="/chat" className="flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20">
                <MessageSquare className="w-4 h-4" />
                <span>在线沟通</span>
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-900/50 p-4 border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex gap-4">
              <div className="size-20 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="Electrical technician holding tools"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIOLTVYzvGhQsRCCmFLOYA4-wpIhZmSkhByO3MQRuxTiv3R0bGEThLYZVcs8skuwubowQCmEXbcXfXRnv_nC0-kSbshQJrjrrKgzzbvpnsBu_hPZqjj6gjh49VduvJ68XRqTRp52FtO6nAn4ZddsAs6mzi1X88JJ3KrSIeFTPUxofwv0sAWIji4rPdJalviTWVpBaDG1LiWoGBHGZzbgaeyUGMJzTvKxFqd2BeKp52l1rIxo74M_c8K1YdgL11Uwl6Aym67Qtsgphk"
                />
              </div>
              <div className="flex flex-col justify-between flex-1">
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">极客小王</h3>
                    <span className="inline-flex items-center rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                      已认证
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-orange-500 font-bold flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-orange-500" /> 4.8
                    </span>
                    <span>|</span>
                    <span>销量 800+</span>
                    <span>|</span>
                    <span>1.2km</span>
                  </div>
                </div>
                <div className="flex items-center text-xs text-slate-400">服务：电脑维修、网络搭建、软装</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-1 border-t border-slate-50 dark:border-slate-800 pt-3">
              <div className="flex items-baseline gap-0.5">
                <span className="text-primary text-xs font-bold">¥</span>
                <span className="text-primary text-xl font-bold">129</span>
                <span className="text-slate-400 text-xs ml-1">起</span>
              </div>
              <Link to="/chat" className="flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20">
                <MessageSquare className="w-4 h-4" />
                <span>在线沟通</span>
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-900/50 p-4 border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex gap-4">
              <div className="size-20 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="Interior lighting installation service"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRdK02Fm8cVjtjzF9vxVNeQDNglnPq0t3aG9zc6CcPnZn7fCAGf6GEcFxj8U-q78Bx40_1AYyEeZBhkWzELHhOpW2Ru3jWbd_vUpVBvhDKpwM-oEfB3eYz2FTRpgIosH5ICFAGXrF9T070HHnWt2ORNOKNIvgA8vhdEKKYwSedvcfy8Pyk3C8NJyor1FSPH_aL_jBWQhaR1OfLRoPrnDyXvYFduhX_SpLm8TodCwWQ2W33WaUqPL9T0mjsYw0TNgv78yD3K9-yHeMN"
                />
              </div>
              <div className="flex flex-col justify-between flex-1">
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">灯具达人老李</h3>
                    <span className="inline-flex items-center rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                      已认证
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-orange-500 font-bold flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-orange-500" /> 4.9
                    </span>
                    <span>|</span>
                    <span>销量 2100+</span>
                    <span>|</span>
                    <span>3.8km</span>
                  </div>
                </div>
                <div className="flex items-center text-xs text-slate-400">服务：各类吊灯、智能灯光系统</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-1 border-t border-slate-50 dark:border-slate-800 pt-3">
              <div className="flex items-baseline gap-0.5">
                <span className="text-primary text-xs font-bold">¥</span>
                <span className="text-primary text-xl font-bold">88</span>
                <span className="text-slate-400 text-xs ml-1">起</span>
              </div>
              <Link to="/chat" className="flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20">
                <MessageSquare className="w-4 h-4" />
                <span>在线沟通</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
