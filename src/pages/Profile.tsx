import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { getUserProfile, getUserBalance, UserProfile, BalanceData } from '../lib/api';
import { User, Wallet, Package, Gift } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [balance, setBalance] = useState<BalanceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 检查是否有token
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // 获取用户资料
        const profileResponse = await getUserProfile();
        if (profileResponse.success && profileResponse.data) {
          setProfile(profileResponse.data);
        } else {
          // 如果返回401未授权，清除token并跳转到登录
          if (profileResponse.error?.includes('401') || profileResponse.error?.includes('认证')) {
            localStorage.removeItem('token');
            navigate('/login');
            return;
          }
          throw new Error(profileResponse.error || '获取用户资料失败');
        }

        // 获取用户余额
        const balanceResponse = await getUserBalance();
        if (balanceResponse.success && balanceResponse.data) {
          setBalance(balanceResponse.data);
        } else {
          // 余额获取失败不是致命错误，可以继续显示
          console.warn('获取余额失败:', balanceResponse.error);
        }
      } catch (err: any) {
        console.error('获取用户数据失败:', err);
        setError(err.message || '加载用户数据失败');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-[#f5f8f8]">
        <header className="flex items-center p-4 sticky top-0 bg-[#f5f8f8] z-10">
          <button className="p-2" onClick={() => navigate(-1)}>
            <div className="w-6 h-6" />
          </button>
          <h1 className="flex-1 text-center text-lg font-bold pr-10">我的</h1>
        </header>
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-[#0db9f2] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">加载中...</p>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col min-h-screen bg-[#f5f8f8]">
        <header className="flex items-center p-4 sticky top-0 bg-[#f5f8f8] z-10">
          <button className="p-2" onClick={() => navigate(-1)}>
            <div className="w-6 h-6" />
          </button>
          <h1 className="flex-1 text-center text-lg font-bold pr-10">我的</h1>
        </header>
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">加载失败</h3>
            <p className="text-slate-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-[#0db9f2] text-white font-medium rounded-lg"
            >
              重试
            </button>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f8f8]">
      <header className="flex items-center p-4 sticky top-0 bg-[#f5f8f8] z-10">
        <button className="p-2" onClick={() => navigate(-1)}>
          <div className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10">我的</h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-32 px-4 py-6">
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 flex items-center justify-center mb-4">
            {profile?.avatar ? (
              <img src={profile.avatar} alt="头像" className="w-full h-full rounded-full object-cover" />
            ) : (
              <div className="text-3xl text-[#0db9f2] font-bold">
                {profile?.username?.[0] || profile?.email?.[0]?.toUpperCase() || '元'}
              </div>
            )}
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {profile?.username || profile?.email || '用户'}
          </h2>
          <p className="text-slate-500 text-sm">ID: {profile?.id ? profile.id.substring(0, 8) : '未知'}</p>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-3">账户信息</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">会员等级</span>
                <span className="text-[#0db9f2] font-medium">
                  {profile?.membership === 'vip' ? 'VIP会员' :
                   profile?.membership === 'premium' ? '高级会员' : '普通会员'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">账户余额</span>
                <span className="text-emerald-500 font-medium">
                  ¥{(profile?.balance ?? 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">积分</span>
                <span className="text-amber-500 font-medium">
                  {profile?.points ?? 0} 分
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-3">我的服务</h3>
            <div className="space-y-3">
              <Link to="/management" className="w-full text-left p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors block">
                <div className="font-medium text-slate-800">已发布服务</div>
                <div className="text-sm text-slate-500">查看和管理您发布的服务</div>
              </Link>
              <Link to="/management" className="w-full text-left p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors block">
                <div className="font-medium text-slate-800">订单记录</div>
                <div className="text-sm text-slate-500">查看历史订单和交易</div>
              </Link>
              <Link to="/invite/record" className="w-full text-left p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors block">
                <div className="font-medium text-slate-800">邀请记录</div>
                <div className="text-sm text-slate-500">查看邀请好友详情</div>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-3">设置</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="font-medium text-slate-800">账号设置</div>
              </button>
              <button className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="font-medium text-slate-800">通知设置</div>
              </button>
              <button className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="font-medium text-slate-800">隐私政策</div>
              </button>
              <button className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="font-medium text-slate-800">关于元方</div>
              </button>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}