  'use client'
  import Link from 'next/link';
  import { FaHome, FaBox, FaList, FaShoppingCart, FaUsers } from 'react-icons/fa';

  export default function Sidebar() {
    return (
      <div className="space-y-2">
        <ul className="menu text-white">
          <li>
            <Link href="/admin">🏠 Dashboard</Link>
          </li>

          <li>
            <details open>
              <summary>📦 Quản lý Sản phẩm</summary>
              <ul>
                <li><Link href="/admin/products">Danh sách Sản phẩm</Link></li>
                <li><Link href="/admin/products/add">Thêm Sản phẩm</Link></li>
              </ul>
            </details>
          </li>

          <li>
            <details open>
              <summary>📁 Quản lý Danh mục</summary>
              <ul>
                <li><Link href="/admin/categories">Danh sách Danh mục</Link></li>
                <li><Link href="/admin/categories/add">Thêm Danh mục</Link></li>
              </ul>
            </details>
          </li>

          <li>
            <details open>
              <summary>🧾 Quản lý Đơn hàng</summary>
              <ul>
                <li><Link href="/admin/orders">Danh sách Đơn hàng</Link></li>
              </ul>
            </details>
          </li>

          <li>
            <details open>
              <summary>👤 Quản lý Người dùng</summary>
              <ul>
                <li><Link href="/admin/users">Danh sách Người dùng</Link></li>
              </ul>
            </details>
          </li>
        </ul>
      </div>
    );
  }
