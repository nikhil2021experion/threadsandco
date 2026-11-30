
import type { ReactNode } from "react";
import AdminLayout from "@/features/admin/components/admin-layout";

type AdminRootLayoutProps = {
  children: ReactNode;
};

export default function AdminRootLayout({
  children,
}: AdminRootLayoutProps) {
  return <AdminLayout>{children}</AdminLayout>;
}
