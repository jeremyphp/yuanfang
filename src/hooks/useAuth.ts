import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getCurrentUser,
  login as apiLogin,
  logout as apiLogout,
  register as apiRegister,
  UserProfile,
  LoginData,
  RegisterData
} from '../lib/api';
import { setAuthToken, removeAuthToken } from '../lib/api';

interface AuthState {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
}

interface UseAuthReturn extends AuthState {
  isAuthenticated: boolean;
  login: (credentials: LoginData) => Promise<boolean>;
  logout: () => void;
  register: (userData: RegisterData) => Promise<boolean>;
  refreshUser: () => Promise<void>;
  clearError: () => void;
}

export function useAuth(): UseAuthReturn {
  const navigate = useNavigate();
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  });

  // 检查初始认证状态
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setState(prev => ({ ...prev, loading: false }));
        return;
      }

      try {
        const result = await getCurrentUser();
        if (result.success && result.data) {
          setState({
            user: result.data,
            loading: false,
            error: null,
          });
        } else {
          // 清除无效token
          removeAuthToken();
          setState({
            user: null,
            loading: false,
            error: null,
          });
        }
      } catch (error: any) {
        console.error('检查认证状态失败:', error);
        removeAuthToken();

        let errorMessage = '认证检查失败';
        if (error.message?.includes('网络') || error.message?.includes('Network') || error.name === 'TypeError') {
          errorMessage = '网络连接失败，请检查网络设置';
        }

        setState({
          user: null,
          loading: false,
          error: errorMessage,
        });
      }
    };

    checkAuth();
  }, []);

  const login = useCallback(async (credentials: LoginData): Promise<boolean> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const result = await apiLogin(credentials);

      if (result.success && result.data?.token && result.data?.user) {
        // 存储token
        setAuthToken(result.data.token);

        // 更新用户状态
        setState({
          user: result.data.user,
          loading: false,
          error: null,
        });

        return true;
      } else {
        // 提供更具体的错误消息
        let errorMessage = result.error || '登录失败';
        if (result.error?.includes('401') || result.error?.includes('认证') || result.error?.includes('密码')) {
          errorMessage = '邮箱或密码错误，请重试';
        } else if (result.error?.includes('网络') || result.error?.includes('超时')) {
          errorMessage = '网络连接失败，请检查网络后重试';
        }

        setState(prev => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
        return false;
      }
    } catch (error: any) {
      console.error('登录错误:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: error.message || '网络错误',
      }));
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    // 调用后端登出API（如果存在）
    apiLogout().catch(console.error);

    // 清除本地存储
    removeAuthToken();

    // 重置状态
    setState({
      user: null,
      loading: false,
      error: null,
    });

    // 跳转到登录页
    navigate('/login');
  }, [navigate]);

  const register = useCallback(async (userData: RegisterData): Promise<boolean> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const result = await apiRegister(userData);

      if (result.success) {
        // 注册成功后自动登录
        const loginResult = await apiLogin({
          email: userData.email,
          password: userData.password,
        });

        if (loginResult.success && loginResult.data?.token && loginResult.data?.user) {
          setAuthToken(loginResult.data.token);
          setState({
            user: loginResult.data.user,
            loading: false,
            error: null,
          });
          return true;
        }
      }

      // 提供更具体的错误消息
      let errorMessage = result.error || '注册失败';
      if (result.error?.includes('邮箱') || result.error?.includes('email') || result.error?.includes('已存在')) {
        errorMessage = '该邮箱已被注册，请使用其他邮箱或尝试登录';
      } else if (result.error?.includes('密码') || result.error?.includes('password')) {
        errorMessage = '密码不符合要求，请确保密码长度足够';
      } else if (result.error?.includes('网络') || result.error?.includes('超时')) {
        errorMessage = '网络连接失败，请检查网络后重试';
      }

      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
      return false;
    } catch (error: any) {
      console.error('注册错误:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: error.message || '网络错误',
      }));
      return false;
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      return;
    }

    setState(prev => ({ ...prev, loading: true }));

    try {
      const result = await getCurrentUser();
      if (result.success && result.data) {
        setState({
          user: result.data,
          loading: false,
          error: null,
        });
      } else {
        // 清除无效token
        removeAuthToken();
        setState({
          user: null,
          loading: false,
          error: result.error || '获取用户信息失败',
        });
      }
    } catch (error: any) {
      console.error('刷新用户信息失败:', error);

      let errorMessage = '刷新失败';
      if (error.message?.includes('网络') || error.message?.includes('Network') || error.name === 'TypeError') {
        errorMessage = '网络连接失败，请检查网络设置';
      }

      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
    }
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    isAuthenticated: !!state.user,
    login,
    logout,
    register,
    refreshUser,
    clearError,
  };
}