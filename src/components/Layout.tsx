import React from 'react';
import SideNavBar from './SideNavBar';
import TopNavBar from './TopNavBar';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      <div className="flex h-full min-h-screen">
        <SideNavBar />
        <div className="flex flex-1 flex-col">
          <TopNavBar />
          <main className="flex-1 p-8 lg:p-10">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
