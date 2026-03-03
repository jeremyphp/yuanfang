import { Menu, Search, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { BottomNav } from "../components/BottomNav";

export function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-32">
      {/* Header Section */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto">
          <button className="text-slate-900 dark:text-slate-100 flex size-10 items-center justify-center rounded-full bg-primary/10">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold tracking-tight text-center flex-1">AI助理服务</h1>
          <button className="flex size-10 items-center justify-end">
            <Search className="w-6 h-6 text-slate-900 dark:text-slate-100" />
          </button>
        </div>
        
        {/* Tab Navigation */}
        <div className="max-w-2xl mx-auto overflow-x-auto no-scrollbar">
          <div className="flex px-4">
            <a
              className="flex flex-col items-center justify-center border-b-2 border-primary text-primary pb-3 pt-4 px-2 whitespace-nowrap"
              href="#install"
            >
              <p className="text-sm font-bold leading-normal">安装服务</p>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto">
        {/* Section: 安装服务 */}
        <div className="p-4" id="install">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">安装服务</h3>
            <span className="text-xs text-primary font-medium cursor-pointer">查看全部</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {/* OpenClaw Card */}
            <Link to="/services/openclaw" className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm block">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBa5cSQPGE3qi88xB8A03R2ge3TPl6RhPpRER_sOeceyZ_TVL3f7i-yI6rrY3cpNs5eA0j8hjzgqTrGYIqCdVdUnzKJikOarZmFchOKaQsdgHo0ta4_DMCvlwpSl7NHnoq8I8tQLGaqcZlQaXMdwFMZKYeP-bZToA2GTbnCr1wdt6_5bnYoEok9WekYYo-zIAqYEE1I6feCf49YWvkD_tr2r0V1tfqqolaLmjI1NkTWN6LIb0wpvF57DSHoQnsEAhtaPNRNOFDvtTNP")',
                }}
              ></div>
              <div className="p-3 relative">
                <p className="text-sm font-bold mb-1">
                  OpenClaw服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥199起</p>
              </div>
            </Link>

            {/* 大模型 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCmjnB3nKtvJyyK5MEvc7kf04t_jjXK8jij8wblydcZS_sWepVtJnPP5hL0vEI3vTiicTlf3PDgJRZVrJXF-C83yI2kC7DTSqV_dfOqDoHTRS7_MhxCAZSIWb3qPA0_c-ROdNbrFQTgAw3VqPJ3DSaRYhdQZNw1g2z9hIzPqvPvyFrKp5UYQ3VUQaypqMaTypyhdEDcvG_tqSwFEj0I1Tjpb4pTwkjfGZ_iBHA9qZbRya_Na1Q90UawGpHMkrX-VMsPqZsOP89cSdFD")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  大模型服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥299起</p>
              </div>
            </div>

            {/* 技能服务 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC7Z2397ODwUxennRPWHK5D1Xm0MbkS_Yd8VNJErd39VOdUY4fbYUXgV6CJ3LkVwxuXVNX8xjzw8lHjWFp9AxfGNoC-O1_qIn1KE_D9FvvlBbsyqx4-s17yF4JXj783z7QZl4VdkI8uzh_XekS__yHDhVFeBPqtNo6hBA1GloL6J52N--sfFWyPDA1p0KuZaTEdnr1yKF92BpoGY-AS76u9vOyk-dT7nqN6BaJscCX8e_c1OJNCrCnJXkyOf14asR2eXHvN7gR0yKCJ")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  技能服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥99起</p>
              </div>
            </div>

            {/* 办公服务 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBIoDsPBksxShpJpT0cvh9DbEcEfOE8C8H6P2qoMHDzoOgG6eUmWNDXi0aFmLcf3tDnI3JaLOWv9cyCmCXl3cyq50OUTV1Y5_-F53nko4r4NbUr-7Gj-JgpOrggFdBLQALs_AnKApkzTA1K6ICZM-H6ea5wdblUgnVtVmelV0gtjusH0QvJklnvDbJV-TwU0onVakrQ883EBppu-xhQ84VfuR04Fyi2soqXyDnWCcfafbibAVQtXgzGyku1mZlMit_DMjb3252r_hcl")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  办公服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥149起</p>
              </div>
            </div>

            {/* 炒股服务 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC_O-1POekBmrkOqGkYF4cElx-WW17A-nSy4dTbmEql_B9x3Qvb8bw07cflFXMuK0Z-MQZsVbX7_1IsLoC1WGhHkpOg0xwT814YoSyAzXGcP7yMzgsFRM_u8Pnpv0nINB4BrRrsgREDOdOdLDCCczi6EEax0uSzYZbxJpZZinzbxzHIbdqwUhFSJdaYFO3g6LxyqcugtQ98HP6Ov7zOROk7SMKmeqy6fTzExsNfLJi3k2i0V3UAeQFJxcp-OAIHu4kESrYT_7oPF2uT")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  炒股服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥399起</p>
              </div>
            </div>

            {/* 写作服务 Card */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <div
                className="w-full aspect-square bg-slate-100 dark:bg-slate-800 bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1gWzQVN-DO0SULiZwh8QhVCBvacbbxmMr4-NZMw3JX2TnX_glATvc95B3h2I_Z5dsBSNzbraLYThdbtnVpWswiOVydomVdnuJUI7NQWmXUe0Y-iyo7hNJFuM3PVVJJBsk8VImoNBmlEFlMTduZLyo2B6N5Lbwzuc-LJbetpeg2L5DZTPjJfmbpkSSzbMIIOO7iQOWimfaZqKBlfSaxq9wohyA5YIXEs9bQzbCyYwtHkpc6OJkshU-BBMFeZTzpoEFfkYbX4WYLpN-")',
                }}
              ></div>
              <div className="p-3">
                <p className="text-sm font-bold mb-1">
                  写作服务 <span className="text-[#007AFF] text-xs ml-1 font-medium">元方</span>
                </p>
                <p className="text-primary text-xs font-bold text-right">¥199起</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-primary/5" id="service-market">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">服务市场</h3>
            <div className="flex items-center gap-4">
              <span className="text-xs text-primary font-medium cursor-pointer">发布服务</span>
              <span className="text-xs text-primary font-medium cursor-pointer">查看全部</span>
            </div>
          </div>

          <div className="space-y-4">
            {/* Service Card 1 */}
            <div className="flex bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm p-3 gap-3">
              <div className="w-24 h-24 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img alt="Service thumbnail" className="w-full h-full object-cover" src="https://placeholder.pics/svg/300" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold line-clamp-1">专业电脑清灰与系统重装</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-500">极客张</span>
                    <span className="text-[10px] text-slate-400">|</span>
                    <span className="text-[10px] text-slate-500">北京·朝阳·望京SOHO</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-bold text-amber-500">4.9</span>
                    <span className="text-[10px] text-slate-400 ml-1">128次服务</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] rounded font-medium">上门安装</span>
                  <p className="text-primary font-bold text-sm">
                    ¥50<span className="text-[10px] font-normal">起</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="flex bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden border border-primary/5 shadow-sm p-3 gap-3">
              <div className="w-24 h-24 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img alt="Service thumbnail" className="w-full h-full object-cover" src="https://placeholder.pics/svg/300" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold line-clamp-1">AI大模型私有化部署咨询</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-500">技术大牛</span>
                    <span className="text-[10px] text-slate-400">|</span>
                    <span className="text-[10px] text-slate-500">上海·浦东·张江高科</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-bold text-amber-500">5.0</span>
                    <span className="text-[10px] text-slate-400 ml-1">86次服务</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] rounded font-medium">线上安装</span>
                  <p className="text-primary font-bold text-sm">
                    ¥200<span className="text-[10px] font-normal">起</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
