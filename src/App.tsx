/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { OnlineInstall } from "./pages/OnlineInstall";
import { OnsiteInstall } from "./pages/OnsiteInstall";
import { ServiceDetails } from "./pages/ServiceDetails";
import { Chat } from "./pages/Chat";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import InviteCenter from "./pages/invite/InviteCenter";
import InviteRecord from "./pages/invite/InviteRecord";
import MyReferrer from "./pages/invite/MyReferrer";
import ServiceManagement from "./pages/management/ServiceManagement";
import PublishService from "./pages/PublishService";
import ConfirmPayment from "./pages/ConfirmPayment";
import SponsorshipSuccess from "./pages/SponsorshipSuccess";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/openclaw" element={<ServiceDetails />} />
        <Route path="/services/openclaw/online" element={<OnlineInstall />} />
        <Route path="/services/openclaw/onsite" element={<OnsiteInstall />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 邀请功能路由 */}
        <Route path="/invite" element={<InviteCenter />} />
        <Route path="/invite/record" element={<InviteRecord />} />
        <Route path="/invite/referrer" element={<MyReferrer />} />

        {/* 服务管理路由 */}
        <Route path="/management" element={<ServiceManagement />} />
        <Route path="/management/publish" element={<PublishService />} />

        {/* 支付相关路由 */}
        <Route path="/payment/confirm/:amount" element={<ConfirmPayment />} />
        <Route path="/payment/success" element={<SponsorshipSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}
