const API_BASE_URL = 'http://localhost:5000/api';

export interface ServiceData {
  title: string;
  description: string;
  category: 'tutorial' | 'online' | 'onsite';
  price: number;
  coverImage?: string;
  deliveryMethod: 'tutorial' | 'online' | 'onsite';
  coverage: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  details?: any;
}

/**
 * 获取认证token（从localStorage）
 */
function getAuthToken(): string | null {
  return localStorage.getItem('token');
}

/**
 * 设置认证token
 */
export function setAuthToken(token: string): void {
  localStorage.setItem('token', token);
}

/**
 * 移除认证token
 */
export function removeAuthToken(): void {
  localStorage.removeItem('token');
}

/**
 * 通用API请求
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = getAuthToken();

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      // 尝试解析错误响应
      try {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.error || `HTTP error ${response.status}`,
          details: errorData.details,
        };
      } catch {
        return {
          success: false,
          error: `HTTP error ${response.status}: ${response.statusText}`,
        };
      }
    }

    const data = await response.json();
    return {
      success: true,
      ...data,
    };
  } catch (error) {
    console.error('API request error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}

/**
 * 创建新服务
 */
export async function createService(serviceData: ServiceData): Promise<ApiResponse> {
  return apiRequest('/services', {
    method: 'POST',
    body: JSON.stringify(serviceData),
  });
}

/**
 * 发布服务（将服务状态改为published）
 */
export async function publishService(serviceId: string): Promise<ApiResponse> {
  return apiRequest(`/services/${serviceId}/publish`, {
    method: 'POST',
  });
}

/**
 * 获取所有服务
 */
export async function getServices(params?: {
  category?: string;
  deliveryMethod?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<ApiResponse> {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
  }

  const queryString = queryParams.toString();
  const url = `/services${queryString ? `?${queryString}` : ''}`;
  return apiRequest(url);
}

/**
 * 获取服务分类
 */
export async function getCategories(): Promise<ApiResponse> {
  return apiRequest('/services/categories');
}

/**
 * 搜索服务
 */
export async function searchServices(query: string, limit = 10): Promise<ApiResponse> {
  return apiRequest(`/services/search?q=${encodeURIComponent(query)}&limit=${limit}`);
}

// ==================== 用户认证相关 ====================

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  username?: string;
  phone?: string;
  referralCode?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  username: string | null;
  phone: string | null;
  avatar: string | null;
  membership: string;
  balance: number;
  points: number;
  referralCode: string;
  referrerId: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  statistics?: {
    services: number;
    orders: number;
    invites: number;
  };
  invitedBy?: {
    referrerId: string;
    status: string;
  } | null;
}

export interface UpdateProfileData {
  username?: string;
  phone?: string;
  avatar?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export interface BalanceData {
  balance: number;
  points: number;
  transactions: Array<{
    id: string;
    order_number: string;
    amount: number;
    payment_method: string;
    status: string;
    payment_status: string;
    created_at: string;
    service_title: string;
  }>;
}

/**
 * 用户注册
 */
export async function register(userData: RegisterData): Promise<ApiResponse> {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}

/**
 * 用户登录
 */
export async function login(credentials: LoginData): Promise<ApiResponse<{ user: UserProfile; token: string }>> {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

/**
 * 获取当前用户信息
 */
export async function getCurrentUser(): Promise<ApiResponse<UserProfile>> {
  return apiRequest('/auth/me');
}

/**
 * 获取用户个人资料
 */
export async function getUserProfile(): Promise<ApiResponse<UserProfile>> {
  return apiRequest('/users/profile');
}

/**
 * 更新用户个人资料
 */
export async function updateUserProfile(profileData: UpdateProfileData): Promise<ApiResponse<UserProfile>> {
  return apiRequest('/users/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  });
}

/**
 * 修改密码
 */
export async function changePassword(passwordData: ChangePasswordData): Promise<ApiResponse> {
  return apiRequest('/users/password', {
    method: 'PUT',
    body: JSON.stringify(passwordData),
  });
}

/**
 * 获取用户余额和交易记录
 */
export async function getUserBalance(): Promise<ApiResponse<BalanceData>> {
  return apiRequest('/users/balance');
}

/**
 * 获取用户的服务列表
 */
export async function getUserServices(params?: {
  status?: string;
}): Promise<ApiResponse> {
  const queryParams = new URLSearchParams();
  if (params?.status) {
    queryParams.append('status', params.status);
  }

  const queryString = queryParams.toString();
  const url = `/users/services${queryString ? `?${queryString}` : ''}`;
  return apiRequest(url);
}

/**
 * 获取用户的订单列表
 */
export async function getUserOrders(params?: {
  status?: string;
}): Promise<ApiResponse> {
  const queryParams = new URLSearchParams();
  if (params?.status) {
    queryParams.append('status', params.status);
  }

  const queryString = queryParams.toString();
  const url = `/users/orders${queryString ? `?${queryString}` : ''}`;
  return apiRequest(url);
}

/**
 * 获取用户的邀请记录
 */
export async function getUserInvites(params?: {
  status?: string;
}): Promise<ApiResponse> {
  const queryParams = new URLSearchParams();
  if (params?.status) {
    queryParams.append('status', params.status);
  }

  const queryString = queryParams.toString();
  const url = `/users/invites${queryString ? `?${queryString}` : ''}`;
  return apiRequest(url);
}