import { ArrowLeft, ArrowRight, Layers, ChevronDown, Puzzle, Settings, Share, Headset, ShieldCheck, Loader2, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { cn } from "../lib/utils";
import { getServiceById, ApiResponse } from "../lib/api";

interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  cover_image: string | null;
  category: string;
  delivery_method: string;
  coverage: number;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
}

export function ServiceDetails() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [selectedService, setSelectedService] = useState<"tutorial" | "online" | "onsite">("online");
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchService = async () => {
      if (!id) {
        // 如果没有ID，显示默认的openclaw服务（向后兼容）
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const result = await getServiceById(id);
        if (result.success && result.data) {
          setService(result.data);
        } else {
          setError(result.error || '获取服务详情失败');
        }
      } catch (err: any) {
        console.error('获取服务详情失败:', err);
        setError(err.message || '网络错误');
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);


  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f5f8f8]">
        <Loader2 className="w-8 h-8 text-[#0db9f2] animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#f5f8f8] p-4">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h3 className="text-lg font-bold text-slate-800 mb-2">加载失败</h3>
        <p className="text-slate-600 text-center mb-4">{error}</p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-[#0db9f2] text-white font-medium rounded-lg"
        >
          返回
        </button>
      </div>
    );
  }

  // 使用实际服务数据或默认的openclaw数据
  const displayService = service || {
    id: 'openclaw',
    title: 'OpenClaw服务',
    description: '专业自动化安装服务，为您的高性能企业工作流提供节点配置与环境优化。',
    price: 199,
    cover_image: '/images/openclaw.svg',
    category: 'online',
    delivery_method: 'online',
    coverage: 100,
    status: 'published' as const,
    created_at: new Date().toISOString(),
  };

  // 计算不同服务形式的价格
  const tutorialPrice = displayService.price * 0.25;
  const onlinePrice = displayService.price;
  const onsitePrice = displayService.price * 3;

  return (
    <div className="bg-[#f5f8f8] dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto w-full">
          <button 
            onClick={() => navigate(-1)}
            className="text-slate-900 dark:text-slate-100 flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 ml-4 text-center mr-10">
            服务详情
          </h2>
          <button className="text-slate-900 dark:text-slate-100 flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
            <Share className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto">
        {/* Hero Section */}
        <section className="flex flex-col items-center bg-white dark:bg-slate-900 px-6 pt-6 pb-8">
          <div className="w-full max-w-sm aspect-square rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
            <img
              alt={displayService.title}
              className="w-full h-full object-cover"
              src={displayService.cover_image || '/images/openclaw.svg'}
            />
          </div>
          <div className="mt-6 w-full text-left">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{displayService.title}</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">
              {displayService.description}
            </p>
            <div className="mt-4">
              <span className="text-primary font-bold text-2xl">¥{displayService.price}</span>
              <span className="text-primary text-sm font-medium ml-1">起</span>
            </div>
            
            <div className="mt-6">
              <h3 className="text-slate-900 dark:text-white text-sm font-bold mb-3 flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" /> 服务形式
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {/* 服务教程 */}
                <div
                  onClick={() => setSelectedService("tutorial")}
                  className={cn(
                    "cursor-pointer border-2 rounded-xl p-3 flex flex-col items-center justify-center gap-1 transition-all",
                    selectedService === "tutorial"
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-slate-100 dark:border-slate-800 hover:border-primary/30 bg-white dark:bg-slate-900"
                  )}
                >
                  <span className={cn("text-xs font-bold", selectedService === "tutorial" ? "text-primary" : "text-slate-900 dark:text-white")}>
                    服务教程
                  </span>
                  <span className={cn("text-[10px]", selectedService === "tutorial" ? "text-primary/70" : "text-slate-400")}>
                    ¥{tutorialPrice.toFixed(0)}起
                  </span>
                </div>
                
                {/* 线上安装 */}
                <div
                  onClick={() => setSelectedService("online")}
                  className={cn(
                    "cursor-pointer border-2 rounded-xl p-3 flex flex-col items-center justify-center gap-1 transition-all",
                    selectedService === "online"
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-slate-100 dark:border-slate-800 hover:border-primary/30 bg-white dark:bg-slate-900"
                  )}
                >
                  <span className={cn("text-xs font-bold", selectedService === "online" ? "text-primary" : "text-slate-900 dark:text-white")}>
                    线上安装
                  </span>
                  <span className={cn("text-[10px]", selectedService === "online" ? "text-primary/70" : "text-slate-400")}>
                    ¥{onlinePrice.toFixed(0)}起
                  </span>
                </div>
                
                {/* 上门安装 */}
                <div
                  onClick={() => setSelectedService("onsite")}
                  className={cn(
                    "cursor-pointer border-2 rounded-xl p-3 flex flex-col items-center justify-center gap-1 transition-all",
                    selectedService === "onsite"
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-slate-100 dark:border-slate-800 hover:border-primary/30 bg-white dark:bg-slate-900"
                  )}
                >
                  <span className={cn("text-xs font-bold", selectedService === "onsite" ? "text-primary" : "text-slate-900 dark:text-white")}>
                    上门安装
                  </span>
                  <span className={cn("text-[10px]", selectedService === "onsite" ? "text-primary/70" : "text-slate-400")}>
                    ¥{onsitePrice.toFixed(0)}起
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Overview */}
        <section className="px-6 py-4 bg-white dark:bg-slate-900 mt-2">
          <h3 className="text-slate-900 dark:text-white text-base font-bold mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" /> 服务概览
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
              <Settings className="w-5 h-5 text-primary" />
              <p className="text-slate-700 dark:text-slate-300 text-sm">全环境自动化部署与依赖配置</p>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
              <Puzzle className="w-5 h-5 text-primary" />
              <p className="text-slate-700 dark:text-slate-300 text-sm">核心插件及安全模块完整安装</p>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
              <Headset className="w-5 h-5 text-primary" />
              <p className="text-slate-700 dark:text-slate-300 text-sm">1对1专家远程指导与操作培训</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-6 bg-white dark:bg-slate-900 mt-2 mb-10">
          <h3 className="text-slate-900 dark:text-white text-base font-bold mb-4">常见问题</h3>
          <div className="space-y-4">
            <details className="group rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mb-3" open>
              <summary className="flex cursor-pointer items-center justify-between p-4 list-none">
                <span className="font-medium text-slate-900 dark:text-white text-sm">服务要求是什么？</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="p-4 pt-0 text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                需要纯净的 Linux 环境（推荐 Ubuntu 22.04+）以及管理员权限以完成完整安装。
              </div>
            </details>
            <details className="group rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mb-3">
              <summary className="flex cursor-pointer items-center justify-between p-4 list-none">
                <span className="font-medium text-slate-900 dark:text-white text-sm">安装需要多长时间？</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="p-4 pt-0 text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                标准安装从咨询阶段开始通常需要 2-4 小时。
              </div>
            </details>
            <details className="group rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mb-3">
              <summary className="flex cursor-pointer items-center justify-between p-4 list-none">
                <span className="font-medium text-slate-900 dark:text-white text-sm">是否包含持续的技术支持？</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="p-4 pt-0 text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                本服务包含安装后 7 天的技术支持，涵盖任何与初始设置相关的配置问题。
              </div>
            </details>
          </div>
        </section>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 p-4 z-50 pb-8">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold">总价</span>
            <span className="text-2xl font-bold text-primary">
              {selectedService === "tutorial" ? `¥${tutorialPrice.toFixed(2)}` : selectedService === "online" ? `¥${onlinePrice.toFixed(2)}` : `¥${onsitePrice.toFixed(2)}`}
            </span>
          </div>
          <Link
            to={selectedService === "onsite" ? `/services/${displayService.id}/onsite` : `/services/${displayService.id}/online`}
            className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>立即购买</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
