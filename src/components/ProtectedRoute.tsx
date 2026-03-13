import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '../contexts/AuthContext';
import { Loading } from './common/Loading';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
}

/**
 * 受保护的路由组件
 *
 * @param children - 要渲染的子组件
 * @param requireAuth - 是否需要认证（默认为true）
 * @param redirectTo - 未认证时重定向的路径（默认为'/login'）
 */
export function ProtectedRoute({
  children,
  requireAuth = true,
  redirectTo = '/login',
}: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuthContext();
  const location = useLocation();

  // 显示加载状态
  if (loading) {
    return <Loading fullScreen text="加载中..." />;
  }

  // 如果需要认证但用户未认证，重定向到登录页
  if (requireAuth && !isAuthenticated) {
    // 保存当前路径，以便登录后可以跳转回来
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />;
  }

  // 如果不需要认证但用户已认证，重定向到首页（用于登录/注册页）
  if (!requireAuth && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

/**
 * 用于需要认证的页面的高阶组件
 */
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  options?: Omit<ProtectedRouteProps, 'children'>
) {
  return function WithAuthComponent(props: P) {
    return (
      <ProtectedRoute {...options}>
        <Component {...props} />
      </ProtectedRoute>
    );
  };
}