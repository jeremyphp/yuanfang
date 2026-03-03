import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  CheckCircle2,
  Circle,
  Zap,
  MessageSquare,
} from "lucide-react";

export default function ConfirmPayment() {
  const navigate = useNavigate();
  const { amount } = useParams<{ amount: string }>();
  const amountNumber = amount ? parseInt(amount, 10) : 50;
  const [paymentMethod, setPaymentMethod] = useState("wechat");

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f8f8]">
      {/* Header */}
      <div className="flex items-center p-4 sticky top-0 bg-[#f5f8f8] z-10">
        <button className="p-2" onClick={() => navigate("/management")}>
          <ArrowLeft className="w-6 h-6 text-slate-800" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">确认支付</h1>
      </div>

      <div className="px-4 py-2 flex-1 overflow-y-auto pb-32">
        {/* Project Card */}
        <div className="bg-white rounded-3xl p-6 mb-8 shadow-sm border border-slate-100 flex justify-between items-center">
          <div>
            <div className="text-[#0db9f2] text-sm font-medium mb-1">
              赞助项目
            </div>
            <h2 className="text-xl font-bold mb-3">爱心赞助</h2>
            <div className="text-slate-500 text-sm flex items-baseline gap-1">
              金额:{" "}
              <span className="text-[#0db9f2] text-2xl font-bold">
                ¥{amountNumber.toFixed(2)}
              </span>
            </div>
          </div>
          <div className="w-20 h-20 bg-[#e6f7fd] rounded-2xl flex items-center justify-center">
            <Heart className="w-10 h-10 text-[#0db9f2] fill-[#0db9f2]" />
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <h3 className="text-base font-bold mb-3">选择支付方式</h3>
          <div className="space-y-3">
            {/* WeChat Pay */}
            <label
              className={`flex items-center p-4 rounded-3xl border ${paymentMethod === "wechat" ? "border-[#0db9f2] bg-[#f0faff]" : "border-slate-100 bg-white"} cursor-pointer transition-colors`}
            >
              <div className="w-10 h-10 bg-[#e6f7fd] rounded-full flex items-center justify-center mr-3">
                <MessageSquare className="w-5 h-5 text-[#0db9f2]" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm">微信支付</div>
                <div className="text-xs text-slate-500">推荐使用，安全便捷</div>
              </div>
              <div className="ml-2">
                {paymentMethod === "wechat" ? (
                  <CheckCircle2 className="w-6 h-6 text-[#0db9f2] fill-[#0db9f2] text-white" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-300" />
                )}
              </div>
              <input
                type="radio"
                name="payment"
                value="wechat"
                className="hidden"
                checked={paymentMethod === "wechat"}
                onChange={() => setPaymentMethod("wechat")}
              />
            </label>

            {/* Alipay */}
            <label
              className={`flex items-center p-4 rounded-3xl border ${paymentMethod === "alipay" ? "border-[#0db9f2] bg-[#f0faff]" : "border-slate-100 bg-white"} cursor-pointer transition-colors`}
            >
              <div className="w-10 h-10 bg-[#eef2ff] rounded-full flex items-center justify-center mr-3">
                <span className="text-blue-500 font-bold text-lg">支</span>
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm">支付宝</div>
                <div className="text-xs text-slate-500">
                  支持余额、银行卡支付
                </div>
              </div>
              <div className="ml-2">
                {paymentMethod === "alipay" ? (
                  <CheckCircle2 className="w-6 h-6 text-[#0db9f2] fill-[#0db9f2] text-white" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-300" />
                )}
              </div>
              <input
                type="radio"
                name="payment"
                value="alipay"
                className="hidden"
                checked={paymentMethod === "alipay"}
                onChange={() => setPaymentMethod("alipay")}
              />
            </label>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-400">
          点击"立即支付"即代表您同意{" "}
          <a href="#" className="text-[#0db9f2]">
            《赞助协议》
          </a>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-100 p-4 pb-8 flex justify-between items-center">
        <div>
          <div className="text-xs text-slate-500">实付款</div>
          <div className="text-[#0db9f2] text-2xl font-bold">
            ¥{amountNumber.toFixed(2)}
          </div>
        </div>
        <button
          onClick={() => navigate("/payment/success", { state: { amount: amountNumber } })}
          className="bg-[#0db9f2] text-white px-8 py-3 rounded-full font-bold flex items-center gap-1 hover:bg-[#0ca8dc] transition-colors"
        >
          立即支付 <Zap className="w-4 h-4 fill-current" />
        </button>
      </div>
    </div>
  );
}
