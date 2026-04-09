import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Mainlayout"
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Application";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import "./App.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);

   const [mobileOpen,  setMobileOpen]  = useState(false)

  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-bs-theme",
      dark ? "dark" : "light",
    );
  }, [dark]);

    const handleToggleSidebar = () => {
    if (window.innerWidth < 992) {
      setMobileOpen(prev => !prev)   
    } else {
      setCollapsed(prev => !prev)   
    }
  }

   const handleMobileClose = () => setMobileOpen(false)

  return (
    <>
      <BrowserRouter>
        <Layout
         collapsed={collapsed}
        mobileOpen={mobileOpen}
        dark={dark}
        onToggleSidebar={handleToggleSidebar}
        onToggleDark={() => setDark(prev => !prev)}
        onMobileClose={handleMobileClose}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </>
  );
}

export default App;
