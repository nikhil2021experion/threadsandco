"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Shirt,
  Boxes,
  ShoppingBag,
  Users,
  TicketPercent,
  Star,
  Settings,
  Store,
  LogOut,
} from "lucide-react";
import "./admin-sidebar.css";

const adminMenu = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Shirt },
  { label: "Inventory & Stock", href: "/admin/inventory", icon: Boxes },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Discounts & Offers", href: "/admin/discounts", icon: TicketPercent },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="admin-sidebar">
      {/* Brand */}
      <div className="admin-sidebar-header">
        <h2 className="admin-sidebar-brand">THREADS. & Co</h2>
        <p className="admin-sidebar-subtitle">STORE ADMINISTRATION</p>
      </div>

      {/* Navigation */}
      <nav className="admin-sidebar-nav" aria-label="Admin navigation">
        {adminMenu.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`admin-sidebar-link ${
                isActive ? "admin-sidebar-link-active" : ""
              }`}
            >
              <Icon size={18} strokeWidth={1.7} className="admin-sidebar-icon" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="admin-sidebar-footer">
        <Link href="/" className="admin-sidebar-link">
          <Store size={18} strokeWidth={1.7} className="admin-sidebar-icon" />
          <span>View Store</span>
        </Link>

        <button
          type="button"
          onClick={() =>
            alert("Admin logout will be connected with Firebase Authentication.")
          }
          className="admin-sidebar-link admin-sidebar-logout"
        >
          <LogOut size={18} strokeWidth={1.7} className="admin-sidebar-icon" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}