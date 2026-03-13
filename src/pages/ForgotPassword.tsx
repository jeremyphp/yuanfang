import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { forgotPassword } from '../lib/api';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setError('请输入邮箱地址');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('请输入有效的邮箱地址');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 调用忘记密码API
      const result = await forgotPassword({ email });

      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error || '发送重置密码邮件失败，请稍后重试');
      }
    } catch (err: any) {
      console.error('发送重置密码邮件失败:', err);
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
            <ArrowLeft className="w-6 h-6 text-slate-700" />
          </button>
          <h1 className="flex-1 text-center text-lg font-bold pr-10">忘记密码</h1>
        </div>

        <main className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-400 rounded-2xl flex items-center justify-center mb-6">
            <div className="text-3xl text-white font-bold">✓</div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">
            邮件已发送！
          </h2>
          <p className="text-slate-600 text-center mb-4">
            重置密码链接已发送至您的邮箱
          </p>
          <p className="text-slate-500 text-sm text-center mb-8">
            {email}
          </p>
          <p className="text-slate-500 text-sm text-center mb-8">
            请检查您的邮箱并按照邮件指示重置密码
          </p>
          <button
            onClick={() => navigate('/login')}
            className="px-8 py-3 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] text-white font-medium rounded-xl"
          >
            返回登录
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
          <ArrowLeft className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">忘记密码</h1>
      </div>

      <main className="flex-1 flex flex-col px-6 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-[#0db9f2] to-[#ec5b13] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <div className="text-2xl text-white font-bold">?</div>
          </div>
          <h2 className="text-xl font-bold text-center text-slate-800 mb-1">
            重置密码
          </h2>
          <p className="text-slate-500 text-center text-sm">
            输入您的邮箱地址，我们将发送重置密码链接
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
                placeholder="请输入注册时使用的邮箱"
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0db9f2] focus:border-transparent outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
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
                发送中...
              </span>
            ) : (
              '发送重置密码链接'
            )}
          </button>
        </form>

        {/* Back to Login Link */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/login')}
            className="text-[#0db9f2] font-medium hover:underline"
          >
            ← 返回登录
          </button>
        </div>
      </main>
    </div>
  );
}