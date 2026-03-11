import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { createService, ServiceData } from "../lib/api";

type FormData = {
  title: string;
  category: 'tutorial' | 'online' | 'onsite' | '';
  description: string;
  price: string;
  coverImage: string;
  deliveryMethod: 'tutorial' | 'online' | 'onsite';
  coverage: number;
};

type FormErrors = {
  [key in keyof FormData]?: string;
};

export default function PublishService() {
  const navigate = useNavigate();

  // 表单状态
  const [formData, setFormData] = useState<FormData>({
    title: "",
    category: "",
    description: "",
    price: "",
    coverImage: "",
    deliveryMethod: "tutorial",
    coverage: 20,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // 处理输入变化
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // 清除该字段的错误
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  // 处理滑块变化
  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setFormData((prev) => ({
      ...prev,
      coverage: value,
    }));
  };

  // 处理交付方式变化
  const handleDeliveryMethodChange = (method: 'tutorial' | 'online' | 'onsite') => {
    setFormData((prev) => ({
      ...prev,
      deliveryMethod: method,
    }));
  };

  // 表单验证
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "服务标题不能为空";
    } else if (formData.title.length > 100) {
      newErrors.title = "标题不能超过100个字符";
    }

    if (!formData.category) {
      newErrors.category = "请选择服务类目";
    }

    if (!formData.description.trim()) {
      newErrors.description = "服务描述不能为空";
    } else if (formData.description.length > 2000) {
      newErrors.description = "描述不能超过2000个字符";
    }

    if (!formData.price) {
      newErrors.price = "服务价格不能为空";
    } else {
      const priceNum = parseFloat(formData.price);
      if (isNaN(priceNum) || priceNum < 0) {
        newErrors.price = "请输入有效的价格（大于等于0）";
      }
    }

    // 交付方式已有默认值，不需要验证

    if (formData.coverage < 0 || formData.coverage > 100) {
      newErrors.coverage = "覆盖范围必须在0-100之间";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      // 准备API数据
      const serviceData: ServiceData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category as 'tutorial' | 'online' | 'onsite',
        price: parseFloat(formData.price),
        coverImage: formData.coverImage.trim() || undefined,
        deliveryMethod: formData.deliveryMethod as 'tutorial' | 'online' | 'onsite',
        coverage: formData.coverage,
      };

      const result = await createService(serviceData);

      if (result.success) {
        setSubmitSuccess(true);
        // 3秒后跳转到服务管理页面
        setTimeout(() => {
          navigate("/management");
        }, 3000);
      } else {
        setSubmitError(result.error || "发布服务失败，请稍后重试");
        if (result.details) {
          console.error("API错误详情:", result.details);
        }
      }
    } catch (error) {
      console.error("提交服务错误:", error);
      setSubmitError("网络错误，请检查网络连接");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 重置表单
  const handleReset = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      price: "",
      coverImage: "",
      deliveryMethod: "tutorial",
      coverage: 20,
    });
    setErrors({});
    setSubmitError("");
    setSubmitSuccess(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f6f6]">
      {/* Header */}
      <div className="flex items-center p-4 sticky top-0 bg-[#f8f6f6]/80 backdrop-blur-md z-10 border-b border-slate-200">
        <button className="p-2" onClick={() => navigate("/management")}>
          <ArrowLeft className="w-6 h-6 text-slate-800" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">
          发布AI服务
        </h1>
      </div>

      <div className="px-4 py-4 flex-1 overflow-y-auto pb-32">
        {submitSuccess ? (
          <div className="flex flex-col items-center justify-center h-full py-12">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <h2 className="text-xl font-bold text-slate-800 mb-2">发布成功！</h2>
            <p className="text-slate-600 text-center mb-6">
              您的服务已成功创建，正在跳转到服务管理页面...
            </p>
            <button
              onClick={() => navigate("/management")}
              className="px-6 py-2 bg-[#ec5b13] text-white font-medium rounded-lg"
            >
              立即前往
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 成功/错误消息 */}
            {submitError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{submitError}</p>
              </div>
            )}

            {/* Title */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                服务标题
              </label>
              <input
                type="text"
                name="title"
                placeholder="给你的AI服务起个响亮的名字"
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.title ? "border-red-300" : "border-slate-200"
                } bg-white focus:ring-2 focus:ring-[#ec5b13] focus:border-transparent outline-none`}
                value={formData.title}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {errors.title && (
                <p className="text-xs text-red-600">{errors.title}</p>
              )}
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                服务类目
              </label>
              <div className="relative">
                <select
                  name="category"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.category ? "border-red-300" : "border-slate-200"
                  } bg-white appearance-none focus:ring-2 focus:ring-[#ec5b13] outline-none text-slate-700`}
                  value={formData.category}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                >
                  <option value="">请选择服务类目</option>
                  <option value="tutorial">AI 教程指导</option>
                  <option value="online">在线 AI 服务</option>
                  <option value="onsite">线下上门安装</option>
                </select>
                <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
              </div>
              {errors.category && (
                <p className="text-xs text-red-600">{errors.category}</p>
              )}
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
                name="description"
                rows={4}
                placeholder="请详细描述您的服务内容、流程以及预期效果..."
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.description ? "border-red-300" : "border-slate-200"
                } bg-white focus:ring-2 focus:ring-[#ec5b13] focus:border-transparent outline-none resize-none`}
                value={formData.description}
                onChange={handleInputChange}
                disabled={isSubmitting}
              ></textarea>
              {errors.description && (
                <p className="text-xs text-red-600">{errors.description}</p>
              )}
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
                  name="price"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                    errors.price ? "border-red-300" : "border-slate-200"
                  } bg-white focus:ring-2 focus:ring-[#ec5b13] outline-none`}
                  value={formData.price}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                />
              </div>
              {errors.price && (
                <p className="text-xs text-red-600">{errors.price}</p>
              )}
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
              <input
                type="text"
                name="coverImage"
                placeholder="或输入图片URL（可选）"
                className="w-full px-4 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:ring-1 focus:ring-[#ec5b13] outline-none"
                value={formData.coverImage}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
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
                    checked={formData.deliveryMethod === "tutorial"}
                    onChange={() => handleDeliveryMethodChange("tutorial")}
                    disabled={isSubmitting}
                  />
                  <div
                    className={`flex flex-col items-center p-3 rounded-xl border transition-all ${
                      formData.deliveryMethod === "tutorial"
                        ? "border-[#ec5b13] bg-[#ec5b13]/5"
                        : "border-slate-200"
                    }`}
                  >
                    <BookOpen
                      className={`w-6 h-6 mb-1 ${
                        formData.deliveryMethod === "tutorial"
                          ? "text-[#ec5b13]"
                          : "text-slate-600"
                      }`}
                    />
                    <span
                      className={`text-xs ${
                        formData.deliveryMethod === "tutorial"
                          ? "text-[#ec5b13] font-medium"
                          : "text-slate-600"
                      }`}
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
                    checked={formData.deliveryMethod === "online"}
                    onChange={() => handleDeliveryMethodChange("online")}
                    disabled={isSubmitting}
                  />
                  <div
                    className={`flex flex-col items-center p-3 rounded-xl border transition-all ${
                      formData.deliveryMethod === "online"
                        ? "border-[#ec5b13] bg-[#ec5b13]/5"
                        : "border-slate-200"
                    }`}
                  >
                    <Cloud
                      className={`w-6 h-6 mb-1 ${
                        formData.deliveryMethod === "online"
                          ? "text-[#ec5b13]"
                          : "text-slate-600"
                      }`}
                    />
                    <span
                      className={`text-xs ${
                        formData.deliveryMethod === "online"
                          ? "text-[#ec5b13] font-medium"
                          : "text-slate-600"
                      }`}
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
                    checked={formData.deliveryMethod === "onsite"}
                    onChange={() => handleDeliveryMethodChange("onsite")}
                    disabled={isSubmitting}
                  />
                  <div
                    className={`flex flex-col items-center p-3 rounded-xl border transition-all ${
                      formData.deliveryMethod === "onsite"
                        ? "border-[#ec5b13] bg-[#ec5b13]/5"
                        : "border-slate-200"
                    }`}
                  >
                    <Briefcase
                      className={`w-6 h-6 mb-1 ${
                        formData.deliveryMethod === "onsite"
                          ? "text-[#ec5b13]"
                          : "text-slate-600"
                      }`}
                    />
                    <span
                      className={`text-xs ${
                        formData.deliveryMethod === "onsite"
                          ? "text-[#ec5b13] font-medium"
                          : "text-slate-600"
                      }`}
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
                  value={formData.coverage}
                  onChange={handleRangeChange}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  disabled={isSubmitting}
                />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>覆盖: {formData.coverage}%</span>
                  <span>预计触达: {Math.floor(formData.coverage * 10)} 人</span>
                </div>
              </div>
              {errors.coverage && (
                <p className="text-xs text-red-600">{errors.coverage}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 py-3 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors"
                disabled={isSubmitting}
              >
                重置
              </button>
              <button
                type="submit"
                className="flex-1 py-3 bg-[#ec5b13] text-white font-bold rounded-xl hover:bg-[#d64a0a] transition-colors flex items-center justify-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    发布中...
                  </>
                ) : (
                  "发布服务"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
