import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar.jsx';
import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';

/**
 * Shell Architecture organizing global components around the primary router context window.
 */
export const Layout = () => {
  return (
    <div className="flex h-screen w-screen bg-slate-50 overflow-hidden font-sans antialiased text-slate-900">
      {/* Navigation Drawer Menu Block */}
      <Sidebar />

      {/* Interactive Desktop Context Content Column */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Dynamic Global Action Banner Bar */}
        <Navbar />

        {/* Scalable Visual Viewport Component */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar bg-slate-50/50">
          <Outlet />
        </main>

        {/* Global Structural Copyright Footnotes Footer */}
        <Footer />
      </div>
    </div>
  );
};