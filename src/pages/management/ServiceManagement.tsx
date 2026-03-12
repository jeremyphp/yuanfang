import React, { useState, useEffect } from 'react';
import { Sparkles, Package, Edit, Trash2, Eye, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../../components/BottomNav';
import { getUserServices } from '../../lib/api';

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

export default function ServiceManagementPage() {
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 检查是否有token
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchServices();
  }, [navigate]);

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getUserServices();
      if (result.success && result.data) {
        setServices(result.data);
      } else {
        // 如果返回401未授权，清除token并跳转到登录
        if (result.error?.includes('401') || result.error?.includes('认证')) {
          localStorage.removeItem('token');
          navigate('/login');
          return;
        }
        setError(result.error || '获取服务列表失败');
      }
    } catch (err: any) {
      console.error('获取服务失败:', err);
      setError(err.message || '网络错误');
    } finally {
      setLoading(false);
    }
  };

  const sponsorshipOptions = [
    { amount: 5, label: '微光支持' },
    { amount: 10, label: '给力支持' },
    { amount: 50, label: '深度伙伴' },
    { amount: 100, label: '尊享赞助' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-emerald-500 bg-emerald-50';
      case 'draft': return 'text-amber-500 bg-amber-50';
      case 'archived': return 'text-slate-500 bg-slate-100';
      default: return 'text-slate-500 bg-slate-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published': return '已发布';
      case 'draft': return '草稿';
      case 'archived': return '已归档';
      default: return status;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f8f8]">
      {/* Header */}
      <div className="flex items-center p-4 sticky top-0 bg-[#f5f8f8] z-10">
        <button className="p-2" onClick={() => navigate(-1)}>
          <Sparkles className="w-6 h-6 text-slate-800" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">服务管理</h1>
      </div>

      <div className="px-4 py-2 flex-1 overflow-y-auto pb-24">
        {/* Publish Service Card */}
        <div className="bg-white rounded-3xl p-5 mb-6 shadow-sm border border-slate-100">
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
            onClick={() => navigate('/management/publish')}
            className="w-full py-3 rounded-full border border-[#0db9f2] text-[#0db9f2] font-bold text-base hover:bg-[#e6f7fd] transition-colors"
          >
            立即发布
          </button>
        </div>

        {/* My Services Section */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-3">我的服务</h2>

          {loading ? (
            <div className="flex justify-center py-8">
              <div className="w-8 h-8 border-3 border-[#0db9f2] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-red-700">{error}</p>
                <button
                  onClick={fetchServices}
                  className="mt-2 text-sm text-red-600 font-medium hover:underline"
                >
                  重试
                </button>
              </div>
            </div>
          ) : services.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-medium text-slate-700 mb-1">暂无服务</h3>
              <p className="text-sm text-slate-500 mb-4">您还没有发布任何服务</p>
              <button
                onClick={() => navigate('/management/publish')}
                className="px-6 py-2 bg-[#0db9f2] text-white font-medium rounded-lg"
              >
                发布第一个服务
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
                >
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                      {service.cover_image ? (
                        <img
                          src={service.cover_image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-8 h-8 text-slate-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-slate-800 truncate">
                          {service.title}
                        </h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(service.status)}`}>
                          {getStatusText(service.status)}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-2 mb-2">
                        {service.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <div className="text-sm">
                          <span className="text-slate-500">价格：</span>
                          <span className="font-bold text-emerald-500">¥{service.price.toFixed(2)}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            className="p-2 text-slate-500 hover:text-[#0db9f2] hover:bg-[#e6f7fd] rounded-lg transition-colors"
                            title="查看"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            className="p-2 text-slate-500 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-colors"
                            title="编辑"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="删除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sponsorship Section */}
        <div>
          <h2 className="text-lg font-bold mb-1">赞助与支持</h2>
          <p className="text-sm text-slate-500 mb-4">您的支持是我们持续优化的动力</p>

          <div className="grid grid-cols-2 gap-3">
            {sponsorshipOptions.map((option) => (
              <button
                key={option.amount}
                onClick={() => navigate(`/payment/confirm/${option.amount}`)}
                className="bg-white rounded-3xl p-6 flex flex-col items-center justify-center shadow-sm border border-slate-100 hover:border-[#0db9f2] transition-colors"
              >
                <div className="text-[#0db9f2] font-bold text-2xl mb-1">{option.amount}元</div>
                <div className="text-sm text-slate-500">{option.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}