import { ArrowLeft, HelpCircle, Filter, Users, Banknote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../../components/BottomNav';

export default function InviteRecord() {
  const navigate = useNavigate();

  const list = [
    { id: 1, phone: '138****8888', date: '2023-10-24 14:20 注册', status: '已认证服务者', amount: '+¥100.00', statusColor: 'bg-blue-100 text-[#0db9f2]', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo1vzrzq87PS8A2rMmR71S15kT6KMV92Wi8uw5ZsyFswZdcBnG0pxsHMxxHt5FuQO18Ve5i6pYCmEx994e8fRa61gFvmqqihbsAEQzxMaHEKicg5WUkV59MlSgtAQuCHiZIrjZdWa31JkwpAmv4NBKSqp6uWOHt8vcPKSxDr7_emLTeA062ppRKVVmY07625UOyyZi5qRFpjaJ6ZfFMTWyaU5gyEdlRkH0FowdX5oi9Nb6Xkp4B8dqMfSD5k2NcR1DxISCENGGLD4p' },
    { id: 2, phone: '用户_k9a2', date: '2023-10-22 09:15 注册', status: '已下单', amount: '+¥50.00', statusColor: 'bg-emerald-100 text-emerald-500', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsxqJ-dccnY5aNMBX5GOVEExTLYHDunc96cBoDKfwQGaSnHa-beU2gpHFcOVibWn0SobMZuDL_xggiI-JG1gMg-qnVQtJbAx4JaVwVntwIUkIiTyedi_rmrZLaLuuntDW7IcsbcyVP8cceUb5uHUVIE4-k05KWH76lIKXBsOtzW9M1VMizt2_YMhByws6oheHRaKG9SOwT8hJqi9TUXM7stBs7zKl5LHji0NgsWv2Y-VpjWvOvoG40vX7OLtMTvnrBFviptgxgit_Y' },
    { id: 3, phone: '155****0921', date: '2023-10-21 18:45 注册', status: '已注册', amount: '+¥0.00', statusColor: 'bg-slate-100 text-slate-500', amountColor: 'text-slate-400', subAmount: '待完成任务', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy9SUJLH_3vKxgZK1ZU9W_a00xGcmlrsqsiLUmfGIl05lIoenujOWInZl38CJ2T5VzNbFMvEImrdaUUgdX6L6YN73ML-MR3zv1AfXptUP8ONk5nthWDn9jeuvp8Low9_CmDgIiLFiP06RCsLQsZirtJaZ3DfZJVs0TKP2jRPGqnIvc4YrHgX2_Aff24xxfQCLaip9Xa1zyh3ZHbikb_1ToenaIuguQH2Xzf2Wj7tyrU7ASXLvI0SUqLlJgp8FT1PUjSLc7ppfn62HX' },
    { id: 4, phone: '阿强老师', date: '2023-10-20 11:30 注册', status: '已认证服务者', amount: '+¥120.00', statusColor: 'bg-blue-100 text-[#0db9f2]', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiMMC-JApXql2D92s2eOIT6sZmz7e_oRXQezyL5Mm_nuKchseStOEU81kwBegJjwk21jJkoTmtr2T5eCyw88FnjnaOzd76gT6cbGglV1NAX8b8fbrsOr4HUGrNI1HOiFAbF0UUawBOxcR3QrVPgovoE9GPS-FQm2W4tc1ANCHB0t2MkLlu2eyQTqUO_BU9i_qDdNatlFGZ4YdxIYTK-_y6uCyizPlngJNq8B2ldTOw2ER7r_WaR2vPYsE0WZgFR_LMEyimriJmBDb9' },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#f8fbfc]">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-[#f8fbfc] p-4">
        <button onClick={() => navigate(-1)} className="text-slate-800">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-slate-800">邀请记录详情</h1>
        <button className="text-slate-500">
          <HelpCircle className="w-5 h-5" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 px-4">
        <div className="flex gap-3 mb-6">
          <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0db9f2] rounded-l-2xl"></div>
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <Users className="w-4 h-4 text-[#0db9f2]" />
              <span className="text-xs font-medium">累计邀请人数</span>
            </div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-bold text-slate-800">128</span>
              <span className="text-xs text-slate-500">人</span>
            </div>
            <div className="text-xs text-emerald-500 font-medium flex items-center gap-1">
              <span>↗+12%</span>
              <span className="text-slate-400">较上月</span>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0db9f2] rounded-l-2xl"></div>
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <Banknote className="w-4 h-4 text-[#0db9f2]" />
              <span className="text-xs font-medium">累计收益总额</span>
            </div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-sm font-bold text-slate-800">¥</span>
              <span className="text-2xl font-bold text-slate-800">12,850.00</span>
            </div>
            <div className="text-xs text-emerald-500 font-medium flex items-center gap-1">
              <span>↗+8.4%</span>
              <span className="text-slate-400">较上月</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-[#0db9f2] rounded-full"></div>
            <h2 className="font-bold text-slate-800 text-lg">被邀请人明细</h2>
          </div>
          <button className="flex items-center gap-1 text-[#0db9f2] text-sm font-medium">
            筛选 <Filter className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {list.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-3">
              <div className="relative">
                <img
                  src={item.avatar}
                  alt="avatar"
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-50"
                  referrerPolicy="no-referrer"
                />
                {item.id === 1 && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-800 text-sm mb-0.5">{item.phone}</h3>
                <p className="text-xs text-slate-400 mb-1.5">{item.date}</p>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${item.statusColor}`}>
                  {item.status}
                </span>
              </div>
              <div className="text-right">
                <div className={`font-bold text-lg ${item.amountColor || 'text-[#0db9f2]'}`}>
                  {item.amount}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">{item.subAmount || '奖励已到账'}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-xs text-slate-400 mt-6 pb-6">没有更多数据了</div>
      </main>

      <BottomNav />
    </div>
  );
}