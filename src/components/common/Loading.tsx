import React from 'react';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

export function Loading({
  size = 'md',
  text = '加载中...',
  fullScreen = false,
  className = '',
}: LoadingProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 border-3',
    md: 'w-12 h-12 border-4',
    lg: 'w-16 h-16 border-4',
    xl: 'w-20 h-20 border-4',
  };

  const spinner = (
    <div className={`inline-block ${sizeClasses[size]} border-[#0db9f2] border-t-transparent rounded-full animate-spin`} />
  );

  if (fullScreen) {
    return (
      <div className={`flex flex-col items-center justify-center min-h-screen ${className}`}>
        {spinner}
        {text && <p className="mt-4 text-slate-600">{text}</p>}
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {spinner}
      {text && <p className="mt-2 text-sm text-slate-600">{text}</p>}
    </div>
  );
}

// 内联加载组件（适合按钮内使用）
export function InlineLoading({ text = '处理中...' }: { text?: string }) {
  return (
    <span className="flex items-center justify-center gap-2">
      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
      {text}
    </span>
  );
}

// 骨架屏加载
export function SkeletonLoader({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-slate-100 rounded-xl h-20 animate-pulse"
        />
      ))}
    </div>
  );
}