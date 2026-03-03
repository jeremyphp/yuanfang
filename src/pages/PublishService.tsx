import React, { useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  Image as ImageIcon,
  BookOpen,
  Cloud,
  Briefcase,
  Home,
  Compass,
  MessageSquare,
  User,
} from "lucide-react";

export default function PublishService({
  onNavigate,
}: {
  onNavigate: (screen: string, params?: any) => void;
}) {
  const [deliveryMethod, setDeliveryMethod] = useState("tutorial");
  const [coverage, setCoverage] = useState(20);

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f6f6]">
      {/* Header */}
      <div className="flex items-center p-4 sticky top-0 bg-[#f8f6f6]/80 backdrop-blur-md z-10 border-b border-slate-200">
        <button className="p-2" onClick={() => onNavigate("serviceManagement")}>
          <ArrowLeft className="w-6 h-6 text-slate-800" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">
          发布AI服务
        </h1>
      </div>

      <div className="px-4 py-4 flex-1 overflow-y-auto pb-32">
        <form className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              服务标题
            </label>
            <input
              type="text"
              placeholder="给你的AI服务起个响亮的名字"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#ec5b13] focus:border-transparent outline-none"
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              服务类目
            </label>
            <div className="relative">
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white appearance-none focus:ring-2 focus:ring-[#ec5b13] outline-none text-slate-700">
                <option value="">请选择服务类目</option>
                <option value="tutorial">AI 教程指导</option>
                <option value="online">在线 AI 服务</option>
                <option value="onsite">线下上门安装</option>
              </select>
              <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <label className="block text-sm font-semibold text-slate-700">
                服务详情描述
              </label>
              <span className="text-[10px] text-[#ec5b13] bg-[#ec5b13]/10 px-2 py-0.5 rounded-full font-medium italic">
                提示：必须为AI相关项目
              </span>
            </div>
            <textarea
              rows={4}
              placeholder="请详细描述您的服务内容、流程以及预期效果..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#ec5b13] focus:border-transparent outline-none resize-none"
            ></textarea>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              服务定价
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-500 font-bold">
                ¥
              </span>
              <input
                type="number"
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#ec5b13] outline-none"
              />
            </div>
          </div>

          {/* Cover Image */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              上传服务封面
            </label>
            <div className="w-full h-48 border-2 border-dashed border-slate-200 rounded-xl bg-white flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
              <ImageIcon className="w-10 h-10 text-slate-400 mb-2" />
              <p className="text-xs text-slate-500">
                点击上传封面图片 (建议尺寸 16:9)
              </p>
            </div>
          </div>

          {/* Delivery Method */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              交付方式
            </label>
            <div className="grid grid-cols-3 gap-3">
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="delivery"
                  value="tutorial"
                  className="peer sr-only"
                  checked={deliveryMethod === "tutorial"}
                  onChange={() => setDeliveryMethod("tutorial")}
                />
                <div
                  className={`flex flex-col items-center p-3 rounded-xl border transition-all ${deliveryMethod === "tutorial" ? "border-[#ec5b13] bg-[#ec5b13]/5" : "border-slate-200"}`}
                >
                  <BookOpen
                    className={`w-6 h-6 mb-1 ${deliveryMethod === "tutorial" ? "text-[#ec5b13]" : "text-slate-600"}`}
                  />
                  <span
                    className={`text-xs ${deliveryMethod === "tutorial" ? "text-[#ec5b13] font-medium" : "text-slate-600"}`}
                  >
                    教程文档
                  </span>
                </div>
              </label>
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="delivery"
                  value="online"
                  className="peer sr-only"
                  checked={deliveryMethod === "online"}
                  onChange={() => setDeliveryMethod("online")}
                />
                <div
                  className={`flex flex-col items-center p-3 rounded-xl border transition-all ${deliveryMethod === "online" ? "border-[#ec5b13] bg-[#ec5b13]/5" : "border-slate-200"}`}
                >
                  <Cloud
                    className={`w-6 h-6 mb-1 ${deliveryMethod === "online" ? "text-[#ec5b13]" : "text-slate-600"}`}
                  />
                  <span
                    className={`text-xs ${deliveryMethod === "online" ? "text-[#ec5b13] font-medium" : "text-slate-600"}`}
                  >
                    线上服务
                  </span>
                </div>
              </label>
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="delivery"
                  value="onsite"
                  className="peer sr-only"
                  checked={deliveryMethod === "onsite"}
                  onChange={() => setDeliveryMethod("onsite")}
                />
                <div
                  className={`flex flex-col items-center p-3 rounded-xl border transition-all ${deliveryMethod === "onsite" ? "border-[#ec5b13] bg-[#ec5b13]/5" : "border-slate-200"}`}
                >
                  <Briefcase
                    className={`w-6 h-6 mb-1 ${deliveryMethod === "onsite" ? "text-[#ec5b13]" : "text-slate-600"}`}
                  />
                  <span
                    className={`text-xs ${deliveryMethod === "onsite" ? "text-[#ec5b13] font-medium" : "text-slate-600"}`}
                  >
                    线下上门
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Coverage Range */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-slate-700">
              服务覆盖范围
            </label>
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max="100"
                value={coverage}
                onChange={(e) => setCoverage(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>覆盖: {coverage}%</span>
                <span>预计触达: {Math.floor(coverage * 10)} 人</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="button"
              className="w-full py-4 bg-[#ec5b13] text-white font-bold rounded-xl hover:bg-[#d64a0a] transition-colors"
            >
              发布服务
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
