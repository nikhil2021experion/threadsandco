"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import Header from "./header";
import Footer from "./footer";
import LoginModal from "../auth/login-modal";

type SiteShellProps = {
  children: React.ReactNode;
};

export default function SiteShell({ children }: SiteShellProps) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const router = useRouter();

  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    if (
      pathname === "/profile" &&
      localStorage.getItem("isLoggedIn") !== "true"
    ) {
      setIsLoginOpen(true);
      router.replace("/");
    }
  }, [pathname, router]);

  const handleProfileClick = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (isLoggedIn) {
      router.push("/profile");
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoginOpen(false);
    router.push("/profile");
  };

  return (
    <>
      {!isAdminRoute && <Header onOpenLogin={handleProfileClick} />}

      {children}

      {!isAdminRoute && <Footer />}

      {!isAdminRoute && isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}
