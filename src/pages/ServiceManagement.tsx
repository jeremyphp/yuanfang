import React from "react";
import {
  ArrowLeft,
  Sparkles,
  Home,
  FileText,
  Wrench,
  User,
} from "lucide-react";

export default function ServiceManagementPage({
  onNavigate,
}: {
  onNavigate: (screen: string, params?: any) => void;
}) {
  const sponsorshipOptions = [
    { amount: 5, label: "微光支持" },
    { amount: 10, label: "给力支持" },
    { amount: 50, label: "深度伙伴" },
    { amount: 100, label: "尊享赞助" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f8f8]">
      {/* Header */}
      <div className="flex items-center p-4 sticky top-0 bg-[#f5f8f8] z-10">
        <button className="p-2" onClick={() => {}}>
          <ArrowLeft className="w-6 h-6 text-slate-800" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">服务管理</h1>
      </div>

      <div className="px-4 py-2 flex-1 overflow-y-auto pb-24">
        {/* Publish Service Card */}
        <div className="bg-white rounded-3xl p-5 mb-8 shadow-sm border border-slate-100">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 bg-[#e6f7fd] rounded-2xl flex items-center justify-center shrink-0">
              <Sparkles className="w-8 h-8 text-[#0db9f2]" />
            </div>
            <div>
              <h2 className="text-lg font-bold mb-1">发布服务</h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                发布您的专业AI服务，获取更多精准订单
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate("publishService")}
            className="w-full py-3 rounded-full border border-[#0db9f2] text-[#0db9f2] font-bold text-base hover:bg-[#e6f7fd] transition-colors"
          >
            立即发布
          </button>
        </div>

        {/* Sponsorship Section */}
        <div>
          <h2 className="text-lg font-bold mb-1">赞助与支持</h2>
          <p className="text-sm text-slate-500 mb-4">
            您的支持是我们持续优化的动力
          </p>

          <div className="grid grid-cols-2 gap-3">
            {sponsorshipOptions.map((option) => (
              <button
                key={option.amount}
                onClick={() =>
                  onNavigate("confirmPayment", { amount: option.amount })
                }
                className="bg-white rounded-3xl p-6 flex flex-col items-center justify-center shadow-sm border border-slate-100 hover:border-[#0db9f2] transition-colors"
              >
                <div className="text-[#0db9f2] font-bold text-2xl mb-1">
                  {option.amount}元
                </div>
                <div className="text-sm text-slate-500">{option.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-100 flex justify-around items-center py-2 pb-6 px-2">
        <button className="flex flex-col items-center p-2 text-slate-400">
          <Home className="w-6 h-6 mb-1" />
          <span className="text-[10px]">首页</span>
        </button>
        <button className="flex flex-col items-center p-2 text-slate-400">
          <FileText className="w-6 h-6 mb-1" />
          <span className="text-[10px]">订单</span>
        </button>
        <button className="flex flex-col items-center p-2 text-[#0db9f2]">
          <Wrench className="w-6 h-6 mb-1" />
          <span className="text-[10px]">服务</span>
        </button>
        <button className="flex flex-col items-center p-2 text-slate-400">
          <User className="w-6 h-6 mb-1" />
          <span className="text-[10px]">我的</span>
        </button>
      </div>
    </div>
  );
}
