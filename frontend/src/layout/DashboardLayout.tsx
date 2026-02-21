import React from "react";

interface Props {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: Props) => {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-5">
        <h1 className="text-2xl font-bold mb-8">FleetFlow</h1>
        <nav className="space-y-4">
          <div className="hover:text-blue-400 cursor-pointer">Dashboard</div>
          <div className="hover:text-blue-400 cursor-pointer">Vehicles</div>
          <div className="hover:text-blue-400 cursor-pointer">Trips</div>
          <div className="hover:text-blue-400 cursor-pointer">Drivers</div>
          <div className="hover:text-blue-400 cursor-pointer">Maintenance</div>
          <div className="hover:text-blue-400 cursor-pointer">Analytics</div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-gray-900">
        {children}
      </main>

    </div>
  );
};

export default DashboardLayout;