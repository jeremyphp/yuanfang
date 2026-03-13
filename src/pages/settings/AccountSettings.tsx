import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, ArrowLeft } from 'lucide-react';
import { useAuthContext } from '../../contexts/AuthContext';
import { updateUserProfile } from '../../lib/api';

export default function AccountSettings() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // 构建更新数据对象
      const updateData = {
        username: formData.username || undefined,
        phone: formData.phone || undefined,
      };

      // 调用更新用户资料API
      const result = await updateUserProfile(updateData);

      if (result.success) {
        setSuccess(true);
        // 刷新用户信息
        refreshUser();
      } else {
        setError(result.error || '更新失败，请稍后重试');
      }
    } catch (err: any) {
      console.error('更新账号设置失败:', err);
      setError(err.message || '网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f8f8]">
      {/* Header */}
      <div className="flex items-center p-4 sticky top-0 bg-[#f5f8f8] z-10">
        <button className="p-2" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">账号设置</h1>
      </div>

      <main className="flex-1 px-4 py-6">
        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
            <p className="text-sm text-emerald-700 text-center">
              账号信息更新成功
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl">
            <p className="text-sm text-red-700 text-center">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                用户名
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  name="username"
                  placeholder="请输入用户名"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                  value={formData.username}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                邮箱地址
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="请输入邮箱地址"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  readOnly
                />
              </div>
              <p className="text-xs text-slate-500">
                邮箱地址为账户唯一标识，不可修改
              </p>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                手机号
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="请输入手机号"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] text-white font-bold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 mt-4"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  保存中...
                </span>
              ) : (
                '保存更改'
              )}
            </button>
          </form>
        </div>

        {/* Danger Zone */}
        <div className="mt-6 bg-white rounded-2xl p-5 shadow-sm border border-red-100">
          <h3 className="text-base font-bold text-red-700 mb-3">危险操作</h3>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/settings/change-password')}
              className="w-full text-left p-3 rounded-xl border border-red-100 hover:bg-red-50 transition-colors text-red-600"
            >
              <div className="font-medium">修改密码</div>
              <div className="text-sm text-red-500">定期修改密码以确保账户安全</div>
            </button>
            <button
              onClick={() => navigate('/settings/delete-account')}
              className="w-full text-left p-3 rounded-xl border border-red-100 hover:bg-red-50 transition-colors text-red-600"
            >
              <div className="font-medium">注销账户</div>
              <div className="text-sm text-red-500">永久删除您的账户和所有数据</div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}