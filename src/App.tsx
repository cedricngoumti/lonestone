import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import News from "./pages/News";
import Education from "./pages/Education";
import Opportunities from "./pages/Opportunities";
import Simulator from "./pages/Simulator";
import Lexique from "./pages/Lexique";
import Notifications from "./pages/Notifications";
import Premium from "./pages/Premium";

const App = () => {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-accent">
        <Sidebar />
        <main className="flex-grow overflow-y-auto p-8">
          <Routes>
            <Route path="/" element={<Navigate to="/news" replace />} />
            <Route path="/news" element={<News />} />
            <Route path="/education" element={<Education />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/simulator" element={<Simulator />} />
            <Route path="/lexique" element={<Lexique />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/premium" element={<Premium />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
