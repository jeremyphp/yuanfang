import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Receipt,
} from "lucide-react";
import { BottomNav } from "../components/BottomNav";

export default function SponsorshipSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  // 从路由状态或默认值获取 amount
  const amount = location.state?.amount || 50;
  // Format date like 2023-10-27 14:30
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const orderNo = `YF${Math.floor(Math.random() * 1000000000000)
    .toString()
    .padStart(12, "0")}`;

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f8f8]">
      {/* Header */}
      <div className="flex items-center p-4 sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-slate-100">
        <button className="p-2" onClick={() => navigate("/management")}>
          <ArrowLeft className="w-6 h-6 text-slate-800" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">赞助成功</h1>
      </div>

      <div className="px-6 py-10 flex-1 overflow-y-auto pb-24 flex flex-col items-center">
        {/* Success Icon */}
        <div className="mb-6 relative">
          <div className="absolute inset-0 bg-[#0db9f2]/20 blur-3xl rounded-full"></div>
          <div className="relative flex items-center justify-center w-24 h-24 bg-[#0db9f2] text-white rounded-full shadow-lg shadow-[#0db9f2]/30">
            <Heart className="w-12 h-12 fill-white" />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-3 text-slate-900">感谢您的赞助</h2>
        <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto text-center mb-8">
          感谢您的赞助与支持！您的每一份贡献都在帮助'元方'变得更好。
        </p>

        {/* Details Card */}
        <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-8">
          <div className="flex items-center gap-3 mb-4 border-b border-slate-50 pb-3">
            <Receipt className="w-5 h-5 text-[#0db9f2]" />
            <span className="text-base font-bold">赞助详情</span>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm">支付金额</span>
              <span className="text-[#0db9f2] font-bold text-lg">
                ¥{amount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm">支付时间</span>
              <span className="text-slate-800 text-sm">{dateStr}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm">交易单号</span>
              <span className="text-slate-800 text-sm font-mono">
                {orderNo}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/management")}
          className="w-full py-3.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl transition-colors"
        >
          返回首页
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
