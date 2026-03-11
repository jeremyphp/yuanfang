import { Menu, Search, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { BottomNav } from "../components/BottomNav";

export function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-32">
      {/* Header Section */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto">
          <button className="text-slate-900 dark:text-slate-100 flex size-10 items-center justify-center rounded-full bg-primary/10">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold tracking-tight text-center flex-1">AI助理服务</h1>
          <button className="flex size-10 items-center justify-end">
            <Search className="w-6 h-6 text-slate-900 dark:text-slate-100" />
          </button>
        </div>
        
        {/* Tab Navigation */}
        <div className="max-w-2xl mx-auto overflow-x-auto no-scrollbar">
          <div className="flex px-4">
            <a
              className="flex flex-col items-center justify-center border-b-2 border-primary text-primary pb-3 pt-4 px-2 whitespace-nowrap"
              href="#install"
            >
              <p className="text-sm font-bold leading-normal">安装服务</p>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto">
        {/* Section: 安装服务 */}
        <div className="p-4" id="install">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">安装服务</h3>
            <Link to="/management" className="text-xs text-primary font-medium cursor-pointer">查看全部</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {/* OpenClaw Card */}
            <Link to="/services/openclaw" className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm block">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("/images/openclaw.svg")',
                }}
              ></div>
              <div className="p-3 relative">
                <p className="text-sm font-bold mb-1">
                  OpenClaw服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥199起</p>
              </div>
            </Link>

            {/* 大模型 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("/images/bigmodel.svg")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  大模型服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥299起</p>
              </div>
            </div>

            {/* 技能服务 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("/images/skill.svg")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  技能服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥99起</p>
              </div>
            </div>

            {/* 办公服务 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("/images/office.svg")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  办公服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥149起</p>
              </div>
            </div>

            {/* 炒股服务 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("/images/stock.svg")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  炒股服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥399起</p>
              </div>
            </div>

            {/* 写作服务 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("/images/writing.svg")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  写作服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥199起</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-primary/5" id="service-market">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">服务市场</h3>
            <div className="flex items-center gap-4">
              <Link to="/management/publish" className="text-xs text-primary font-medium cursor-pointer">发布服务</Link>
              <Link to="/management" className="text-xs text-primary font-medium cursor-pointer">查看全部</Link>
            </div>
          </div>

          <div className="space-y-4">
            {/* Service Card 1 */}
            <div className="flex bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm p-3 gap-3">
              <div className="w-24 h-24 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img alt="Service thumbnail" className="w-full h-full object-cover" src="/images/placeholder.svg" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold line-clamp-1">专业电脑清灰与系统重装</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-500">极客张</span>
                    <span className="text-[10px] text-slate-400">|</span>
                    <span className="text-[10px] text-slate-500">北京·朝阳·望京SOHO</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-bold text-amber-500">4.9</span>
                    <span className="text-[10px] text-slate-400 ml-1">128次服务</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] rounded font-medium">上门安装</span>
                  <p className="text-primary font-bold text-sm">
                    ¥50<span className="text-[10px] font-normal">起</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="flex bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm p-3 gap-3">
              <div className="w-24 h-24 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img alt="Service thumbnail" className="w-full h-full object-cover" src="/images/placeholder.svg" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold line-clamp-1">AI大模型私有化部署咨询</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-500">技术大牛</span>
                    <span className="text-[10px] text-slate-400">|</span>
                    <span className="text-[10px] text-slate-500">上海·浦东·张江高科</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-bold text-amber-500">5.0</span>
                    <span className="text-[10px] text-slate-400 ml-1">86次服务</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] rounded font-medium">线上安装</span>
                  <p className="text-primary font-bold text-sm">
                    ¥200<span className="text-[10px] font-normal">起</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
