import { ArrowLeft, Search, Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { BottomNav } from "../components/BottomNav";

export function OnlineInstall() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pb-32">
      {/* Header Section */}
      <header className="sticky top-0 z-10 flex items-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 border-b border-slate-200 dark:border-slate-800 justify-between max-w-2xl mx-auto w-full">
        <div 
          onClick={() => navigate(-1)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">OpenClaw 线上安装</h2>
        <div className="flex size-10 items-center justify-end">
          <button className="flex items-center justify-center rounded-full size-10 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Search className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Filter Tabs */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 max-w-2xl mx-auto w-full">
        <div className="flex px-4 overflow-x-auto no-scrollbar gap-8">
          <a className="flex flex-col items-center justify-center border-b-2 border-primary text-primary pb-3 pt-4 whitespace-nowrap" href="#">
            <p className="text-sm font-bold">综合排序</p>
          </a>
          <a className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 dark:text-slate-400 pb-3 pt-4 whitespace-nowrap" href="#">
            <p className="text-sm font-medium">距离最近</p>
          </a>
          <a className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 dark:text-slate-400 pb-3 pt-4 whitespace-nowrap" href="#">
            <p className="text-sm font-medium">价格优先</p>
          </a>
        </div>
      </nav>

      {/* Service Providers List */}
      <main className="flex-1 p-4 space-y-4 max-w-2xl mx-auto w-full">
        {/* Card 1 */}
        <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1 flex-1">
              <div className="flex items-center gap-2">
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded">已认证</span>
                <p className="text-base font-bold leading-tight">极客安装服务中心</p>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="flex items-center text-primary">
                  <Star className="w-3.5 h-3.5 fill-primary" />
                  <span className="text-xs font-bold ml-0.5">4.9</span>
                </span>
                <span className="text-slate-400 dark:text-slate-500 text-xs">|</span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">销量 1200+</p>
                <span className="text-slate-400 dark:text-slate-500 text-xs">|</span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">距离 2.5km</p>
              </div>
            </div>
            <div
              className="w-24 h-18 bg-center bg-no-repeat bg-cover rounded-lg shrink-0"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDUdWwfX14Td6FUiI_djffxnKRUN6uJ0MO6bFYN6T4zwDIuJ7v9al8sp2qBHw-JOTUHXeRB0Eo1HMkT-0wS4HzD4MQ-5Yye3dALeW7wsS6D2MAFdbPgoenlTZXpDEGkLY8zZTL2MhlCgAu-kA3Algi9U3VhIYuMJJCdLCeRRzEZiLIBLbXlJQCyErPl2BOxCqOjvlOLJGas6i2pjRSw9z3BYhVQsW4x5xjynCcoP_u1xDEBVDXYCzA9Q3ohxi_S_Qm4DN7jPaBkOkeW")',
              }}
            ></div>
          </div>
          <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-50 dark:border-slate-800">
            <div className="text-primary font-bold text-lg">
              <span className="text-xs font-medium">¥</span>199<span className="text-xs font-medium">起</span>
            </div>
            <div className="flex gap-2">
              <Link to="/chat" className="flex items-center justify-center rounded-lg h-9 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold">
                在线沟通
              </Link>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1 flex-1">
              <div className="flex items-center gap-2">
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded">已认证</span>
                <p className="text-base font-bold leading-tight">蓝影云端科技</p>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="flex items-center text-primary">
                  <Star className="w-3.5 h-3.5 fill-primary" />
                  <span className="text-xs font-bold ml-0.5">4.8</span>
                </span>
                <span className="text-slate-400 dark:text-slate-500 text-xs">|</span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">销量 850+</p>
                <span className="text-slate-400 dark:text-slate-500 text-xs">|</span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">距离 5.1km</p>
              </div>
            </div>
            <div
              className="w-24 h-18 bg-center bg-no-repeat bg-cover rounded-lg shrink-0"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDzh5D3cf5iI_5i4LVWEpK9Mtk1jQNLX2dQDUFpCteAmtLxRb_qvtLkcvlujH4TYqIIAmEwc4I9GnU-jM-72msIksdyhm2XBu6b_Ba_aaVOPyTZN1q6FFTjFNzzG9Ar2nJA86uZ4gDR5l02_gGee0EYpUK9RsqRGDn0_qHutkN0dHrr1fZrsJerYaqyaF83_R3SoqarAWx1ylXZztBRwoI82X7krY9yTp_14ORyuNJHZd_2sMcIJNRSvoOeWdKwMDbo3YHh3nZfWj9A")',
              }}
            ></div>
          </div>
          <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-50 dark:border-slate-800">
            <div className="text-primary font-bold text-lg">
              <span className="text-xs font-medium">¥</span>258<span className="text-xs font-medium">起</span>
            </div>
            <div className="flex gap-2">
              <Link to="/chat" className="flex items-center justify-center rounded-lg h-9 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold">
                在线沟通
              </Link>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1 flex-1">
              <div className="flex items-center gap-2">
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded">官方合作</span>
                <p className="text-base font-bold leading-tight">OpenClaw 交付中心</p>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="flex items-center text-primary">
                  <Star className="w-3.5 h-3.5 fill-primary" />
                  <span className="text-xs font-bold ml-0.5">5.0</span>
                </span>
                <span className="text-slate-400 dark:text-slate-500 text-xs">|</span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">销量 3400+</p>
                <span className="text-slate-400 dark:text-slate-500 text-xs">|</span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">距离 8.9km</p>
              </div>
            </div>
            <div
              className="w-24 h-18 bg-center bg-no-repeat bg-cover rounded-lg shrink-0"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD-H9MBIxsYFZEUT03Tql3CHy6dDhgthfZ8Tjn8m2Wa62-yEGLF54c-fMO4-VIwfpmCSvDr4ZZtxQY7WWMT8PtznqccIsEMHQGvgZLByBA8liyWlJnDVGR4BLa2wMtp5MbmpZuyLG8Y_5T2HOfym5R3lgRLES6TGGdNclud220TkwsdA6sfRt9sk_eQBNZrTgfAjHAzExr-N1gItLyzvvT2CEwF6APzTkYM0GCL3eXaKp4e9TLMKP6IcBYKjJaXTtjml2ujvaf1TSuA")',
              }}
            ></div>
          </div>
          <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-50 dark:border-slate-800">
            <div className="text-primary font-bold text-lg">
              <span className="text-xs font-medium">¥</span>399<span className="text-xs font-medium">起</span>
            </div>
            <div className="flex gap-2">
              <Link to="/chat" className="flex items-center justify-center rounded-lg h-9 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold">
                在线沟通
              </Link>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
