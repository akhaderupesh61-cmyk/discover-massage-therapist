import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Flower2,
  MessageCircle,
  Settings,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  UserRound,
  ChevronRight,
} from "lucide-react";

import ContactMessages from "./ContactMessages";
import ManageServices from "./ManageServices";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState(
    location.pathname === "/admin/services" ? "services" : "enquiries",
  );

  useEffect(() => {
    setActiveTab(
      location.pathname === "/admin/services" ? "services" : "enquiries",
    );
  }, [location.pathname]);

  function handleTabChange(tab) {
    setActiveTab(tab);
    navigate(tab === "services" ? "/admin/services" : "/admin");
  }

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/admin-login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Premium Admin Navbar */}
      <header className="sticky top-0 z-40 bg-[#594333] text-white shadow-lg shadow-[#594333]/10">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="min-h-[82px] flex items-center justify-between gap-4">

            {/* Brand */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#E8D2B5] to-[#B98D5C] flex items-center justify-center shadow-md">
                <Flower2 size={27} className="text-[#594333]" />
              </div>

              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl font-serif font-bold tracking-wide leading-tight">
                  Discover
                </h2>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[2.5px] text-[#D6B58E] mt-1">
                  Massage Therapist
                </p>
              </div>

              <div className="hidden md:block h-10 w-px bg-white/15 mx-3" />

              <div className="hidden md:block">
                <div className="flex items-center gap-2">
                  <LayoutDashboard size={16} className="text-[#D6B58E]" />
                  <p className="text-sm font-semibold tracking-wide">
                    Admin Dashboard
                  </p>
                </div>
                <p className="text-[11px] text-white/50 mt-1">
                  Manage your wellness business
                </p>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:flex items-center gap-2.5 bg-white/[0.07] border border-white/10 rounded-xl px-3 py-2">
                <div className="w-9 h-9 rounded-full bg-[#D6B58E]/20 flex items-center justify-center">
                  <UserRound size={18} className="text-[#E6C69F]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Administrator
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <ShieldCheck size={11} className="text-[#A9C99A]" />
                    <p className="text-[10px] text-white/50">
                      Secure Access
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="group flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 hover:bg-[#A17C52] hover:border-[#A17C52] text-xs sm:text-sm font-semibold transition-all duration-300"
              >
                <LogOut
                  size={16}
                  className="group-hover:-translate-x-0.5 transition-transform"
                />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-8">

        {/* Dashboard Heading */}
        <div className="mb-7">
          <div className="inline-flex items-center gap-2 bg-[#EFE6DB] text-[#806342] px-3 py-2 rounded-full mb-3">
            <LayoutDashboard size={14} />
            <span className="text-[10px] font-bold tracking-[1.5px]">
              MANAGEMENT PORTAL
            </span>
            <ChevronRight size={13} />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#594333]">
                Admin Dashboard
              </h1>
              <p className="text-sm text-[#8A7A6C] mt-2">
                Manage customer enquiries and massage services from one place.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-[#806342] bg-white border border-[#EDE5DB] rounded-xl px-3 py-2">
              <ShieldCheck size={15} className="text-[#8A9B70]" />
              Admin Workspace
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border border-[#EDE5DB] rounded-2xl p-2 flex gap-2 mb-6 shadow-sm">
          <button
            onClick={() => handleTabChange("enquiries")}
            className={`flex-1 flex items-center justify-center gap-2 px-3 sm:px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeTab === "enquiries"
                ? "bg-[#594333] text-white shadow-md shadow-[#594333]/20"
                : "text-[#806342] hover:bg-[#F5F0E8]"
            }`}
          >
            <MessageCircle size={18} />
            <span>Enquiries</span>
          </button>

          <button
            onClick={() => handleTabChange("services")}
            className={`flex-1 flex items-center justify-center gap-2 px-3 sm:px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeTab === "services"
                ? "bg-[#594333] text-white shadow-md shadow-[#594333]/20"
                : "text-[#806342] hover:bg-[#F5F0E8]"
            }`}
          >
            <Settings size={18} />
            <span>Manage Services</span>
          </button>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "enquiries" ? (
            <ContactMessages embedded />
          ) : (
            <ManageServices embedded />
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-5 border-t border-[#E8DED1] flex flex-col sm:flex-row items-center justify-center gap-2 text-[#A18D7A]">
          <Flower2 size={14} />
          <p className="text-xs text-center">
            Discover Massage Therapist · Admin Management Portal
          </p>
        </div>
      </main>
    </div>
  );
}