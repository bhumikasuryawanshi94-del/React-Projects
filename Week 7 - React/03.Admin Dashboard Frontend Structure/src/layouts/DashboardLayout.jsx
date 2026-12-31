import React from 'react'

import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function DashboardLayout() {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      {showSidebar && (
        <>
          <div
            onClick={() => setShowSidebar(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          ></div>

          <Sidebar onClose={() => setShowSidebar(false)} />
        </>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        <Navbar
          onOpenSidebar={() => setShowSidebar(true)}
          showSidebar={showSidebar}
        />

        <main className="flex-1 min-w-0 w-full overflow-x-hidden">
          <Outlet />
        </main>

        <Footer />

      </div>
    </div>
  );
}

export default DashboardLayout;
