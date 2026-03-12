import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { login, setAuthToken } from '../lib/api';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('请输入邮箱和密码');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await login({ email, password });

      if (result.success && result.data?.token) {
        // 存储token
        setAuthToken(result.data.token);

        // 跳转到首页
        navigate('/');
      } else {
        setError(result.error || '登录失败');
      }
    } catch (err: any) {
      console.error('登录错误:', err);
      setError(err.message || '网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#f5f8f8] to-white">
      {/* Header */}
      <div className="flex items-center p-4">
        <button className="p-2" onClick={() => navigate(-1)}>
          <div className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">登录</h1>
      </div>

      <main className="flex-1 flex flex-col px-6 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="w-20 h-20 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] rounded-2xl flex items-center justify-center mx-auto mb-6">
            <div className="text-3xl text-white font-bold">元</div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">
            欢迎回到元方
          </h2>
          <p className="text-slate-500 text-center">
            登录您的账户，继续使用AI服务
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-700 text-center">{error}</p>
            </div>
          )}

          {/* Email */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              邮箱地址
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="email"
                placeholder="请输入邮箱"
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-medium text-slate-700">
                密码
              </label>
              <button
                type="button"
                className="text-xs text-[#0db9f2] font-medium"
                onClick={() => navigate('/forgot-password')}
              >
                忘记密码？
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="请输入密码"
                className="w-full pl-12 pr-12 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
              <button
                type="button"
                className="absolute right-4 top-3.5"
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

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] text-white font-bold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                登录中...
              </span>
            ) : (
              '登录'
            )}
          </button>
        </form>

        {/* Register Link */}
        <div className="mt-8 text-center">
          <p className="text-slate-600">
            还没有账户？{' '}
            <Link to="/register" className="text-[#0db9f2] font-medium hover:underline">
              立即注册
            </Link>
          </p>
        </div>

        {/* Social Login (Optional) */}
        <div className="mt-8">
          <div className="flex items-center mb-4">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="px-4 text-sm text-slate-500">或使用</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="py-3 rounded-xl border border-slate-200 bg-white flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
              disabled={loading}
            >
              <div className="w-5 h-5 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-slate-700">微信</span>
            </button>
            <button
              type="button"
              className="py-3 rounded-xl border border-slate-200 bg-white flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
              disabled={loading}
            >
              <div className="w-5 h-5 bg-black rounded-full"></div>
              <span className="text-sm font-medium text-slate-700">Apple</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}