"use client";

import { usePathname } from "next/navigation";
import { UserRound, ChevronDown, Store } from "lucide-react";
import "./admin-header.css";

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/products": "Products",
  "/admin/inventory": "Inventory & Stock",
  "/admin/orders": "Orders",
  "/admin/customers": "Customers",
  "/admin/discounts": "Discounts & Offers",
  "/admin/reviews": "Reviews",
  "/admin/settings": "Settings",
};

export default function AdminHeader() {
  const pathname = usePathname();

  const pageTitle =
    pageTitles[pathname] ??
    (pathname.startsWith("/admin/products/") ? "Product Details" : "Admin");

  return (
    <header className="admin-header">
      {/* Page Title */}
      <div>
        <h1 className="admin-header-title">{pageTitle}</h1>
        <p className="admin-header-breadcrumb">THREADS. & Co / Administration</p>
      </div>

      {/* Right Side */}
      <div className="admin-header-right">
        {/* Store Indicator */}
        <div className="admin-store-indicator">
          <Store size={16} />
          <span>Online Store</span>
          <span className="admin-status-dot" />
        </div>

        {/* Admin Profile */}
        <button type="button" className="admin-profile-btn">
          <div className="admin-avatar">
            <UserRound size={19} />
          </div>

          <div className="admin-profile-info">
            <p className="admin-profile-name">Store Admin</p>
            <p className="admin-profile-role">Administrator</p>
          </div>

          <ChevronDown size={16} className="admin-chevron" />
        </button>
      </div>
    </header>
  );
}