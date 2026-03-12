import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Phone, Eye, EyeOff, Gift } from 'lucide-react';
import { register } from '../lib/api';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    phone: '',
    referralCode: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { email, password, username, phone, referralCode } = formData;

    if (!email.trim() || !password.trim()) {
      setError('邮箱和密码为必填项');
      return;
    }

    if (password.length < 6) {
      setError('密码长度至少为6位');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await register({
        email,
        password,
        username: username || undefined,
        phone: phone || undefined,
        referralCode: referralCode || undefined,
      });

      if (result.success) {
        setSuccess(true);
        // 3秒后跳转到登录页面
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } else {
        setError(result.error || '注册失败，请稍后重试');
      }
    } catch (err: any) {
      console.error('注册错误:', err);
      setError(err.message || '网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#f5f8f8] to-white">
        <div className="flex items-center p-4">
          <button className="p-2" onClick={() => navigate(-1)}>
            <div className="w-6 h-6" />
          </button>
          <h1 className="flex-1 text-center text-lg font-bold pr-10">注册</h1>
        </div>

        <main className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-400 rounded-2xl flex items-center justify-center mb-6">
            <div className="text-3xl text-white font-bold">✓</div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">
            注册成功！
          </h2>
          <p className="text-slate-600 text-center mb-8">
            您的账户已创建成功，正在跳转到登录页面...
          </p>
          <button
            onClick={() => navigate('/login')}
            className="px-8 py-3 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] text-white font-medium rounded-xl"
          >
            立即登录
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#f5f8f8] to-white">
      {/* Header */}
      <div className="flex items-center p-4">
        <button className="p-2" onClick={() => navigate(-1)}>
          <div className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">注册</h1>
      </div>

      <main className="flex-1 flex flex-col px-6 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <div className="text-2xl text-white font-bold">元</div>
          </div>
          <h2 className="text-xl font-bold text-center text-slate-800 mb-1">
            创建新账户
          </h2>
          <p className="text-slate-500 text-center text-sm">
            加入元方，开启AI服务之旅
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-700 text-center">{error}</p>
            </div>
          )}

          {/* Email */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              邮箱地址 *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="email"
                name="email"
                placeholder="请输入邮箱"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              密码 (至少6位) *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="请输入密码"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
                required
                minLength={6}
              />
              <button
                type="button"
                className="absolute right-3 top-3"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 text-slate-400" />
                ) : (
                  <Eye className="w-5 h-5 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          {/* Username */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              用户名 (可选)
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

          {/* Phone */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              手机号 (可选)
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

          {/* Referral Code */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">
              邀请码 (可选)
            </label>
            <div className="relative">
              <Gift className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                name="referralCode"
                placeholder="如有邀请码请填写"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                value={formData.referralCode}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-start gap-2 py-2">
            <input
              type="checkbox"
              id="terms"
              className="mt-1"
              required
              disabled={loading}
            />
            <label htmlFor="terms" className="text-xs text-slate-600">
              我已阅读并同意《用户协议》和《隐私政策》
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] text-white font-bold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 mt-2"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                注册中...
              </span>
            ) : (
              '注册账户'
            )}
          </button>
        </form>

        {/* Login Link */}
        <div className="mt-6 text-center">
          <p className="text-slate-600 text-sm">
            已有账户？{' '}
            <Link to="/login" className="text-[#0db9f2] font-medium hover:underline">
              立即登录
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}