import React, { useState, useEffect } from 'react';
import { Sparkles, Package, Edit, Trash2, Eye, AlertCircle, X, ExternalLink, Archive, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../../components/BottomNav';
import {
  getUserServices,
  getServiceById,
  updateService,
  deleteService,
  publishService,
  archiveService,
  unarchiveService
} from '../../lib/api';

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

type ModalType = 'view' | 'edit' | 'delete' | 'publish' | 'archive' | null;

export default function ServiceManagementPage() {
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<{
    title: string;
    description: string;
    price: number;
    category: string;
    delivery_method: string;
    coverage: number;
  }>({
    title: '',
    description: '',
    price: 0,
    category: '',
    delivery_method: '',
    coverage: 100,
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getUserServices();
      if (result.success && result.data) {
        setServices(result.data);
      } else {
        // 如果返回401未授权，清除token
        if (result.error?.includes('401') || result.error?.includes('认证')) {
          localStorage.removeItem('token');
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

  const handleOpenModal = (service: Service, modalType: ModalType) => {
    setSelectedService(service);
    setActiveModal(modalType);
    setActionError(null);
    setActionSuccess(null);
  };

  const handleCloseModal = () => {
    setSelectedService(null);
    setActiveModal(null);
    setActionError(null);
    setActionSuccess(null);
  };

  const handleViewService = (service: Service) => {
    handleOpenModal(service, 'view');
  };

  const handleEditService = (service: Service) => {
    setEditFormData({
      title: service.title,
      description: service.description,
      price: service.price,
      category: service.category,
      delivery_method: service.delivery_method,
      coverage: service.coverage,
    });
    handleOpenModal(service, 'edit');
  };

  const handleDeleteService = (service: Service) => {
    handleOpenModal(service, 'delete');
  };

  const handleEditFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleUpdateService = async () => {
    if (!selectedService) return;

    // 表单验证
    if (!editFormData.title.trim()) {
      setActionError('服务标题不能为空');
      return;
    }
    if (!editFormData.description.trim()) {
      setActionError('服务描述不能为空');
      return;
    }
    if (editFormData.price <= 0) {
      setActionError('价格必须大于0');
      return;
    }
    if (!editFormData.category) {
      setActionError('请选择服务分类');
      return;
    }
    if (!editFormData.delivery_method) {
      setActionError('请选择交付方式');
      return;
    }
    if (editFormData.coverage < 0 || editFormData.coverage > 100) {
      setActionError('覆盖范围必须在0-100之间');
      return;
    }

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      // 转换数据格式以匹配API期望的字段名
      const updateData = {
        title: editFormData.title,
        description: editFormData.description,
        price: editFormData.price,
        category: editFormData.category as 'tutorial' | 'online' | 'onsite',
        deliveryMethod: editFormData.delivery_method as 'tutorial' | 'online' | 'onsite',
        coverage: editFormData.coverage,
      };

      const result = await updateService(selectedService.id, updateData);
      if (result.success) {
        setActionSuccess('服务更新成功');
        // 刷新服务列表
        fetchServices();
        // 3秒后关闭模态框
        setTimeout(() => {
          handleCloseModal();
        }, 3000);
      } else {
        setActionError(result.error || '更新失败，请重试');
      }
    } catch (err: any) {
      console.error('更新服务失败:', err);
      setActionError(err.message || '网络错误，请稍后重试');
    } finally {
      setActionLoading(false);
    }
  };

  const handlePublishService = async (service: Service) => {
    if (service.status === 'published') {
      setActionError('服务已经发布，无需重复发布');
      return;
    }

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      const result = await publishService(service.id);
      if (result.success) {
        setActionSuccess('服务发布成功');
        // 刷新服务列表
        fetchServices();
        // 3秒后关闭模态框
        setTimeout(() => {
          handleCloseModal();
        }, 3000);
      } else {
        setActionError(result.error || '发布失败，请重试');
      }
    } catch (err: any) {
      console.error('发布服务失败:', err);
      setActionError(err.message || '网络错误，请稍后重试');
    } finally {
      setActionLoading(false);
    }
  };

  const handleArchiveService = async (service: Service) => {
    if (service.status === 'archived') {
      setActionError('服务已经归档，无需重复归档');
      return;
    }

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      const result = await archiveService(service.id);
      if (result.success) {
        setActionSuccess('服务归档成功');
        // 刷新服务列表
        fetchServices();
        // 3秒后关闭模态框
        setTimeout(() => {
          handleCloseModal();
        }, 3000);
      } else {
        setActionError(result.error || '归档失败，请重试');
      }
    } catch (err: any) {
      console.error('归档服务失败:', err);
      setActionError(err.message || '网络错误，请稍后重试');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUnarchiveService = async (service: Service) => {
    if (service.status !== 'archived') {
      setActionError('服务未归档，无法取消归档');
      return;
    }

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      const result = await unarchiveService(service.id);
      if (result.success) {
        setActionSuccess('服务取消归档成功');
        // 刷新服务列表
        fetchServices();
        // 3秒后关闭模态框
        setTimeout(() => {
          handleCloseModal();
        }, 3000);
      } else {
        setActionError(result.error || '取消归档失败，请重试');
      }
    } catch (err: any) {
      console.error('取消归档服务失败:', err);
      setActionError(err.message || '网络错误，请稍后重试');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedService) return;

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      const result = await deleteService(selectedService.id);
      if (result.success) {
        setActionSuccess('服务删除成功');
        // 刷新服务列表
        fetchServices();
        // 3秒后关闭模态框
        setTimeout(() => {
          handleCloseModal();
        }, 3000);
      } else {
        setActionError(result.error || '删除失败，请重试');
      }
    } catch (err: any) {
      console.error('删除服务失败:', err);
      setActionError(err.message || '网络错误，请稍后重试');
    } finally {
      setActionLoading(false);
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
                            onClick={() => handleViewService(service)}
                            className="p-2 text-slate-500 hover:text-[#0db9f2] hover:bg-[#e6f7fd] rounded-lg transition-colors"
                            title="查看"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleEditService(service)}
                            className="p-2 text-slate-500 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-colors"
                            title="编辑"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteService(service)}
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

      {/* 模态框 */}
      {activeModal === 'view' && selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-5 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-lg font-bold">服务详情</h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-slate-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {selectedService.cover_image && (
                <div className="w-full h-48 rounded-xl overflow-hidden">
                  <img
                    src={selectedService.cover_image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div>
                <h4 className="font-bold text-slate-800 mb-1">{selectedService.title}</h4>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(selectedService.status)}`}>
                    {getStatusText(selectedService.status)}
                  </span>
                  <span className="text-xs text-slate-500">
                    创建于: {new Date(selectedService.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-slate-600">{selectedService.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-sm text-slate-500">价格</div>
                  <div className="font-bold text-emerald-500">¥{selectedService.price.toFixed(2)}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-sm text-slate-500">分类</div>
                  <div className="font-medium">{selectedService.category}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-sm text-slate-500">交付方式</div>
                  <div className="font-medium">{selectedService.delivery_method}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-sm text-slate-500">覆盖范围</div>
                  <div className="font-medium">{selectedService.coverage}%</div>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => handleEditService(selectedService)}
                  className="flex-1 py-3 bg-amber-500 text-white font-medium rounded-xl hover:bg-amber-600"
                >
                  编辑服务
                </button>
                <button
                  onClick={() => navigate(`/services/${selectedService.id}`)}
                  className="flex-1 py-3 border border-[#0db9f2] text-[#0db9f2] font-medium rounded-xl hover:bg-[#e6f7fd] flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  查看公开页
                </button>
              </div>
              {selectedService.status === 'draft' && (
                <button
                  onClick={() => handlePublishService(selectedService)}
                  className="w-full py-3 bg-gradient-to-r from-[#0db9f2] to-emerald-500 text-white font-bold rounded-xl hover:opacity-90"
                >
                  <Upload className="w-4 h-4 inline mr-2" />
                  立即发布
                </button>
              )}
              {selectedService.status === 'published' && (
                <button
                  onClick={() => handleArchiveService(selectedService)}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-red-500 text-white font-bold rounded-xl hover:opacity-90"
                >
                  <Archive className="w-4 h-4 inline mr-2" />
                  归档服务
                </button>
              )}
              {selectedService.status === 'archived' && (
                <button
                  onClick={() => handleUnarchiveService(selectedService)}
                  className="w-full py-3 bg-gradient-to-r from-slate-500 to-blue-500 text-white font-bold rounded-xl hover:opacity-90"
                >
                  <Upload className="w-4 h-4 inline mr-2" />
                  取消归档
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {activeModal === 'delete' && selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-red-600">删除服务</h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-slate-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-500" />
              </div>
              <h4 className="text-center font-bold text-slate-800 mb-2">确认删除服务？</h4>
              <p className="text-center text-slate-600 mb-2">
                您确定要删除 <span className="font-bold">"{selectedService.title}"</span> 吗？
              </p>
              <p className="text-center text-sm text-slate-500">
                此操作不可恢复，所有相关数据将被永久删除。
              </p>
            </div>
            {actionError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-700 text-center">{actionError}</p>
              </div>
            )}
            {actionSuccess && (
              <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                <p className="text-sm text-emerald-700 text-center">{actionSuccess}</p>
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={handleCloseModal}
                className="flex-1 py-3 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50"
                disabled={actionLoading}
              >
                取消
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 py-3 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 disabled:opacity-50"
                disabled={actionLoading}
              >
                {actionLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    删除中...
                  </span>
                ) : (
                  '确认删除'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'edit' && selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-5 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-lg font-bold">编辑服务</h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-slate-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {actionError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-sm text-red-700 text-center">{actionError}</p>
                </div>
              )}
              {actionSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <p className="text-sm text-emerald-700 text-center">{actionSuccess}</p>
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    服务标题 *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={editFormData.title}
                    onChange={handleEditFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                    placeholder="请输入服务标题"
                    disabled={actionLoading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    服务描述 *
                  </label>
                  <textarea
                    name="description"
                    value={editFormData.description}
                    onChange={handleEditFormChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                    placeholder="请详细描述您的服务内容"
                    disabled={actionLoading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    价格 (元) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={editFormData.price}
                    onChange={handleEditFormChange}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                    placeholder="0.00"
                    disabled={actionLoading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    服务分类 *
                  </label>
                  <select
                    name="category"
                    value={editFormData.category}
                    onChange={handleEditFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                    disabled={actionLoading}
                  >
                    <option value="">请选择分类</option>
                    <option value="tutorial">教程/培训</option>
                    <option value="online">在线服务</option>
                    <option value="onsite">上门服务</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    交付方式 *
                  </label>
                  <select
                    name="delivery_method"
                    value={editFormData.delivery_method}
                    onChange={handleEditFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                    disabled={actionLoading}
                  >
                    <option value="">请选择交付方式</option>
                    <option value="tutorial">教程/培训</option>
                    <option value="online">在线服务</option>
                    <option value="onsite">上门服务</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    覆盖范围 (%) *
                  </label>
                  <input
                    type="number"
                    name="coverage"
                    value={editFormData.coverage}
                    onChange={handleEditFormChange}
                    min="0"
                    max="100"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                    placeholder="0-100"
                    disabled={actionLoading}
                  />
                  <p className="text-xs text-slate-500 mt-1">表示您的服务可以覆盖的目标客户百分比</p>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  onClick={handleCloseModal}
                  className="flex-1 py-3 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50"
                  disabled={actionLoading}
                >
                  取消
                </button>
                <button
                  onClick={handleUpdateService}
                  className="flex-1 py-3 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] text-white font-bold rounded-xl hover:opacity-90 disabled:opacity-50"
                  disabled={actionLoading}
                >
                  {actionLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      保存中...
                    </span>
                  ) : (
                    '保存更改'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}