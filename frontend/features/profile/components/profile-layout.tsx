"use client";

import { useState } from "react";
import ProfileSidebar from "./profile-sidebar";
import "./profile-layout.css";

export default function ProfileLayout() {
  const [activeSection, setActiveSection] = useState("overview");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/";
  };

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return (
          <>
            <h2 className="profile-section-title">Account Overview</h2>
            <p className="profile-section-subtitle">
              Here's a summary of your account.
            </p>

            {/* Account Summary */}
            <div className="profile-stats-grid">
              <div className="profile-stat-card">
                <p className="profile-stat-label">Total Orders</p>
                <h3 className="profile-stat-value">12</h3>
              </div>

              <div className="profile-stat-card">
                <p className="profile-stat-label">Completed Orders</p>
                <h3 className="profile-stat-value">10</h3>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="profile-block">
              <div className="profile-block-header">
                <h3 className="profile-block-title">Recent Orders</h3>
                <button
                  type="button"
                  onClick={() => setActiveSection("orders")}
                  className="profile-link-btn"
                >
                  View All Orders →
                </button>
              </div>

              <div className="profile-orders-list">
                {[
                  {
                    name: "Classic White Oversized",
                    id: "#TH1003",
                    price: "₹899",
                    status: "Delivered",
                  },
                  {
                    name: "Essential Black Oversized",
                    id: "#TH1002",
                    price: "₹1,798",
                    status: "Shipped",
                  },
                  {
                    name: "Navy Blue Regular Fit",
                    id: "#TH1001",
                    price: "₹599",
                    status: "Delivered",
                  },
                ].map((order) => (
                  <div key={order.id} className="profile-order-row">
                    <div>
                      <p className="profile-order-name">{order.name}</p>
                      <p className="profile-order-id">Order ID: {order.id}</p>
                    </div>

                    <div className="profile-order-meta">
                      <p className="profile-order-price">{order.price}</p>
                      <p className="profile-order-status">{order.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary Address */}
            <div>
              <div className="profile-block-header">
                <h3 className="profile-block-title">Primary Address</h3>
                <button
                  type="button"
                  onClick={() => setActiveSection("addresses")}
                  className="profile-link-btn"
                >
                  Manage Addresses →
                </button>
              </div>

              <div className="profile-address-card">
                <div className="profile-address-header">
                  <p className="profile-address-label">Home</p>
                  <span className="profile-address-badge">Primary</span>
                </div>

                <p className="profile-address-line">Customer Name</p>
                <p className="profile-address-muted">
                  Address details, City, State, PIN code
                </p>
                <p className="profile-address-muted profile-address-phone">
                  Mobile number
                </p>
              </div>
            </div>
          </>
        );

      case "personal-info":
        return <h2 className="profile-section-title">Personal Information</h2>;

      case "addresses":
        return <h2 className="profile-section-title">My Addresses</h2>;

      case "orders":
        return <h2 className="profile-section-title">My Orders</h2>;

      case "settings":
        return <h2 className="profile-section-title">Settings</h2>;

      default:
        return null;
    }
  };

  return (
    <main className="profile-page-main">
      <div className="profile-page-container">

        {/* <h1 className="profile-page-title">My Account</h1> */}

        <div className="profile-layout-grid">
          <div className="profile-sidebar-col">
            <ProfileSidebar
              activeSection={activeSection}
              onSectionChange={setActiveSection}
              onLogout={handleLogout}
            />
          </div>

          <section className="profile-content-panel">{renderContent()}</section>
        </div>
      </div>
    </main>
  );
}