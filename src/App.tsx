/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Home } from "./pages/Home";
import { OnlineInstall } from "./pages/OnlineInstall";
import { OnsiteInstall } from "./pages/OnsiteInstall";
import { ServiceDetails } from "./pages/ServiceDetails";
import { Chat } from "./pages/Chat";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import InviteCenter from "./pages/invite/InviteCenter";
import InviteRecord from "./pages/invite/InviteRecord";
import MyReferrer from "./pages/invite/MyReferrer";
import ServiceManagement from "./pages/management/ServiceManagement";
import PublishService from "./pages/PublishService";
import ConfirmPayment from "./pages/ConfirmPayment";
import SponsorshipSuccess from "./pages/SponsorshipSuccess";
import AccountSettings from "./pages/settings/AccountSettings";
import ChangePassword from "./pages/settings/ChangePassword";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/openclaw" element={<ServiceDetails />} />
          <Route path="/services/openclaw/online" element={<OnlineInstall />} />
          <Route path="/services/openclaw/onsite" element={<OnsiteInstall />} />
          <Route path="/chat" element={<Chat />} />

          {/* 需要认证的路由 */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />

          {/* 不需要认证的路由（已认证用户无法访问） */}
          <Route path="/login" element={
            <ProtectedRoute requireAuth={false}>
              <Login />
            </ProtectedRoute>
          } />
          <Route path="/register" element={
            <ProtectedRoute requireAuth={false}>
              <Register />
            </ProtectedRoute>
          } />
          <Route path="/forgot-password" element={
            <ProtectedRoute requireAuth={false}>
              <ForgotPassword />
            </ProtectedRoute>
          } />

          {/* 邀请功能路由 - 需要认证 */}
          <Route path="/invite" element={
            <ProtectedRoute>
              <InviteCenter />
            </ProtectedRoute>
          } />
          <Route path="/invite/record" element={
            <ProtectedRoute>
              <InviteRecord />
            </ProtectedRoute>
          } />
          <Route path="/invite/referrer" element={
            <ProtectedRoute>
              <MyReferrer />
            </ProtectedRoute>
          } />

          {/* 服务管理路由 - 需要认证 */}
          <Route path="/management" element={
            <ProtectedRoute>
              <ServiceManagement />
            </ProtectedRoute>
          } />
          <Route path="/management/publish" element={
            <ProtectedRoute>
              <PublishService />
            </ProtectedRoute>
          } />

          {/* 设置相关路由 - 需要认证 */}
          <Route path="/settings/account" element={
            <ProtectedRoute>
              <AccountSettings />
            </ProtectedRoute>
          } />
          <Route path="/settings/change-password" element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          } />

          {/* 支付相关路由 - 需要认证 */}
          <Route path="/payment/confirm/:amount" element={
            <ProtectedRoute>
              <ConfirmPayment />
            </ProtectedRoute>
          } />
          <Route path="/payment/success" element={
            <ProtectedRoute>
              <SponsorshipSuccess />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
