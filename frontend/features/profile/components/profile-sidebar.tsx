"use client";

import {
  LayoutDashboard,
  UserRound,
  MapPin,
  Package,
  Settings,
  LogOut,
} from "lucide-react";
import "./profile-sidebar.css";

const profileMenu = [
  { label: "Account Overview", icon: LayoutDashboard, value: "overview" },
  { label: "Personal Information", icon: UserRound, value: "personal-info" },
  { label: "My Addresses", icon: MapPin, value: "addresses" },
  { label: "My Orders", icon: Package, value: "orders" },
  { label: "Settings", icon: Settings, value: "settings" },
];

type ProfileSidebarProps = {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onLogout: () => void;
};

export default function ProfileSidebar({
  activeSection,
  onSectionChange,
  onLogout,
}: ProfileSidebarProps) {
  return (
    <aside className="profile-sidebar">
      <div className="profile-sidebar-header">
        <h1 className="profile-sidebar-title">MY ACCOUNT</h1>
        <p className="profile-sidebar-subtitle">Manage your account</p>
      </div>

      <nav className="profile-sidebar-nav" aria-label="Account sections">
        {profileMenu.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.value;

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => onSectionChange(item.value)}
              aria-current={isActive ? "page" : undefined}
              className={`profile-sidebar-item ${
                isActive ? "profile-sidebar-item-active" : ""
              }`}
            >
              <Icon size={18} strokeWidth={1.5} className="profile-sidebar-icon" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="profile-sidebar-footer">
        <button
          type="button"
          onClick={onLogout}
          className="profile-sidebar-item profile-logout-btn"
        >
          <LogOut size={18} strokeWidth={1.5} className="profile-sidebar-icon" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}