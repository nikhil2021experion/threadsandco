import type { ReactNode } from "react";
import AdminSidebar from "./admin-sidebar";
import AdminHeader from "./admin-header";
import "./admin-layout.css";

type AdminLayoutProps = {
  children: ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="admin-main-wrapper">
        <AdminHeader />

        <main className="admin-main-content">{children}</main>
        {/* <main className="flex min-h-0 flex-1 flex-col overflow-hidden p-6 sm:p-8">
            {children}
        </main> */}
      </div>
    </div>
  );
}
