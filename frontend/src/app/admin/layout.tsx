"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, CalendarRange, FolderGit2, Users, Calendar, LogOut, Settings } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (pathname === "/admin/login") {
      setAuthorized(true);
      return;
    }

    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin/login");
    } else {
      setAuthorized(true);
    }
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    router.push("/admin/login");
  };

  if (!authorized) {
    return (
      <div className="flex-1 flex items-center justify-center text-sm text-slate-500 bg-white">
        Authenticating session...
      </div>
    );
  }

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Bookings", path: "/admin/bookings", icon: CalendarRange },
    { name: "Cars Fleet", path: "/admin/fleet/cars", icon: FolderGit2 },
    { name: "Drivers Team", path: "/admin/fleet/drivers", icon: Users },
    { name: "Timeline Calendar", path: "/admin/calendar", icon: Calendar },
    { name: "Website CMS", path: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-white min-h-screen">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-200 bg-white p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2.5 pb-6 border-b border-gray-200 mb-6">
            <div className="w-8 h-8 bg-red-650 rounded-lg flex items-center justify-center font-black text-white">JA</div>
            <div>
              <span className="font-extrabold text-sm text-black tracking-wider">JA TRANSPORT</span>
              <span className="text-[10px] text-red-500 block font-bold">Admin Console</span>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? "bg-red-50 border border-red-200 text-red-600"
                      : "text-slate-600 hover:text-slate-900 hover:bg-gray-100 border border-transparent"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer actions */}
        <div className="pt-6 border-t border-gray-200 mt-6 md:mt-0">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto bg-gray-50">{children}</main>
    </div>
  );
}
