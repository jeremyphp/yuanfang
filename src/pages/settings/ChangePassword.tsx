import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useAuthContext } from '../../contexts/AuthContext';
import { changePassword } from '../../lib/api';

export default function ChangePassword() {
  const navigate = useNavigate();
  const { refreshUser } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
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

    const { currentPassword, newPassword, confirmPassword } = formData;

    // 验证输入
    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('请填写所有密码字段');
      return;
    }

    if (newPassword.length < 6) {
      setError('新密码长度至少为6位');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('新密码和确认密码不一致');
      return;
    }

    if (currentPassword === newPassword) {
      setError('新密码不能与当前密码相同');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // 调用修改密码API
      const result = await changePassword({
        currentPassword,
        newPassword,
      });

      if (result.success) {
        setSuccess(true);
        // 刷新用户信息（可能包含token刷新）
        refreshUser();
        // 3秒后返回上一页
        setTimeout(() => {
          navigate(-1);
        }, 3000);
      } else {
        setError(result.error || '修改密码失败，请检查当前密码是否正确');
      }
    } catch (err: any) {
      console.error('修改密码失败:', err);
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
        <h1 className="flex-1 text-center text-lg font-bold pr-10">修改密码</h1>
      </div>

      <main className="flex-1 px-4 py-6">
        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
            <p className="text-sm text-emerald-700 text-center">
              密码修改成功！3秒后返回上一页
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
            {/* Current Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                当前密码
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  name="currentPassword"
                  placeholder="请输入当前密码"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-3"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? (
                    <EyeOff className="w-5 h-5 text-slate-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-slate-400" />
                  )}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                新密码 (至少6位)
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  name="newPassword"
                  placeholder="请输入新密码"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                  value={formData.newPassword}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="absolute right-3 top-3"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? (
                    <EyeOff className="w-5 h-5 text-slate-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-slate-400" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                确认新密码
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="请再次输入新密码"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="absolute right-3 top-3"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5 text-slate-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-slate-400" />
                  )}
                </button>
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
                  修改中...
                </span>
              ) : (
                '确认修改密码'
              )}
            </button>
          </form>
        </div>

        {/* Password Tips */}
        <div className="mt-6 bg-blue-50 rounded-2xl p-5 border border-blue-100">
          <h3 className="text-base font-bold text-blue-700 mb-2">密码安全提示</h3>
          <ul className="space-y-1 text-sm text-blue-600">
            <li>• 密码长度至少为6位</li>
            <li>• 建议使用字母、数字和特殊字符组合</li>
            <li>• 避免使用生日、电话号码等简单密码</li>
            <li>• 定期修改密码以提高账户安全性</li>
          </ul>
        </div>
      </main>
    </div>
  );
}