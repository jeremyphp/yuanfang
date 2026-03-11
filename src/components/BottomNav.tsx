import { Home, Grid, Cpu, Gift, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

export function BottomNav() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 z-50">
      <div className="max-w-2xl mx-auto flex items-end justify-between px-2 pb-2 pt-1">
        <Link
          to="/"
          className={cn(
            "flex flex-1 flex-col items-center gap-1",
            path === "/" ? "text-primary" : "text-slate-500 dark:text-slate-400"
          )}
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium leading-none">首页</span>
        </Link>
        <Link
          to="/management"
          className={cn(
            "flex flex-1 flex-col items-center gap-1",
            path.startsWith("/management") ? "text-primary" : "text-slate-500 dark:text-slate-400"
          )}
        >
          <Grid className="w-6 h-6" />
          <span className="text-[10px] font-medium leading-none">服务</span>
        </Link>
        
        {/* Central Enhanced Button */}
        <Link to="/chat" className="flex flex-1 flex-col items-center gap-1 relative -top-4">
          <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/40 border-4 border-white dark:border-slate-900">
            <Cpu className="w-8 h-8 text-white" />
          </div>
        </Link>
        
        <Link
          to="/invite"
          className={cn(
            "flex flex-1 flex-col items-center gap-1",
            path.startsWith("/invite") ? "text-primary" : "text-slate-500 dark:text-slate-400"
          )}
        >
          <Gift className="w-6 h-6" />
          <span className="text-[10px] font-medium leading-none">邀请</span>
        </Link>
        <Link
          to="/profile"
          className={cn(
            "flex flex-1 flex-col items-center gap-1",
            path === "/profile" ? "text-primary" : "text-slate-500 dark:text-slate-400"
          )}
        >
          <User className="w-6 h-6" />
          <span className="text-[10px] font-medium leading-none">我的</span>
        </Link>
      </div>
      {/* Safe area padding for mobile */}
      <div className="h-5"></div>
    </nav>
  );
}
