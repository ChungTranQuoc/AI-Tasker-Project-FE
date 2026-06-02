
import { AppSidebar } from '@/components/SideBar';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

function UserLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />

      <main className="w-full">
        <SidebarTrigger className="!h-15 !w-15 [&_svg]:!h-8 [&_svg]:!w-8" />
        <Outlet />
      </main>
    </SidebarProvider>
  );
}

export default UserLayout
