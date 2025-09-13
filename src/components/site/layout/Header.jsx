"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  UserCircle,
  LogOut,
  Settings,
  Menu,
  Home,
  Info,
  Phone,
  Store,
  FileText
} from "lucide-react";

export default function Header() {
  const [user, setUser] = useState(null);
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
    document.cookie = "role=; path=/;";
    window.location.href = "/site/auth/login";

  };

  return (
    <header className="bg-blue-600 text-white shadow-md px-4 py-3 sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link href="/site">
            <Image
              src="/image/logo_nike.jpg"
              width={80}
              height={40}
              alt="Nike Logo"
              className="rounded shadow cursor-pointer"
            />
          </Link>
          <h1 className="text-xl md:text-2xl font-bold hidden sm:block">Mai Hong Phuc</h1>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex gap-6 text-base font-medium">
          <Link href="/site" className="flex items-center gap-1 hover:text-gray-200 transition"><Home size={18} /> Home</Link>
          <Link href="/site/about" className="flex items-center gap-1 hover:text-gray-200 transition"><Info size={18} /> About</Link>
          <Link href="/site/products" className="flex items-center gap-1 hover:text-gray-200 transition"><Store size={18} /> Shop</Link>
          <div className="dropdown dropdown-hover">
            <label tabIndex={0} className="cursor-pointer flex items-center gap-1 hover:text-gray-200">
              <FileText size={18} /> Pages
            </label>
            <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 bg-blue-700 rounded shadow-lg w-52">
              <li><Link href="#">Chính sách bán hàng</Link></li>
              <li><Link href="#">Chính sách vận chuyển</Link></li>
            </ul>
          </div>
          <Link href="/site/contact" className="flex items-center gap-1 hover:text-gray-200 transition"><Phone size={18} /> Contact</Link>
        </nav>

        {/* Right: Cart + User */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <div className="relative cursor-pointer hover:text-gray-200 transition">
            <ShoppingCart size={24} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">8</span>
          </div>

          {/* User */}
          {user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar bg-white text-blue-600 hover:bg-blue-100 transition shadow"
              >
                <div className="w-10 h-10 rounded-full font-bold flex items-center justify-center">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow bg-white text-black rounded-box w-48"
              >
                <li>
                  <Link href="/site/auth/profile" className="flex items-center gap-2 hover:bg-blue-100 rounded px-2 py-1">
                    <UserCircle size={18} /> {user.username}
                  </Link>
                </li>
                <li>
                  <Link href="/site/auth/setting" className="flex items-center gap-2 hover:bg-blue-100 rounded px-2 py-1">
                    <Settings size={18} /> Cài đặt
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-600 hover:bg-red-100 rounded px-2 py-1 w-full"
                  >
                    <LogOut size={18} /> Đăng xuất
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <Link
              href="/site/auth/login"
              className="btn bg-white text-blue-600 hover:bg-blue-100 rounded-full px-4 py-2 transition"
            >
              Đăng nhập
            </Link>
          )}
        </div>

        {/* Responsive menu icon for mobile */}
        <div className="lg:hidden">
          <button className="text-white">
            <Menu size={28} />
          </button>
        </div>
      </div>
    </header>
  );
}
