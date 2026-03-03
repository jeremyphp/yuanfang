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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/openclaw" element={<ServiceDetails />} />
        <Route path="/services/openclaw/online" element={<OnlineInstall />} />
        <Route path="/services/openclaw/onsite" element={<OnsiteInstall />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
}
