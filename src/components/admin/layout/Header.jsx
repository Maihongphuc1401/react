"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UserCircle,
  LogOut,
  Settings
} from "lucide-react";

export default function Header() {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    router.push("/site/auth/login");
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-blue-700">
        Bảng điều khiển quản trị
      </h1>
      <div className="flex items-center space-x-4 relative">
        <span className="text-gray-700">Xin chào, Admin</span>
        {user ? (
          <div className="relative">
            <button
              onClick={toggleDropdown}
              className="btn btn-ghost btn-circle avatar bg-white text-blue-600 hover:bg-blue-100 transition shadow"
            >
              <div className="w-10 h-10 rounded-full font-bold flex items-center justify-center">
                {user.username.charAt(0).toUpperCase()}
              </div>
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow-lg z-50">
                <Link
                  href="/site/auth/profile"
                  className="flex items-center gap-2 px-4 py-2 hover:bg-blue-100"
                >
                  <UserCircle size={18} /> {user.username}
                </Link>
                <Link
                  href="/site/auth/setting"
                  className="flex items-center gap-2 px-4 py-2 hover:bg-blue-100"
                >
                  <Settings size={18} /> Cài đặt
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-100"
                >
                  <LogOut size={18} /> Đăng xuất
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/site/auth/login"
            className="btn btn-outline btn-sm text-blue-600 hover:bg-blue-100"
          >
            Đăng nhập
          </Link>
        )}
      </div>
    </header>
  );
}
