import Header from './../../components/admin/layout/Header';
import SideBar from './../../components/admin/layout/Sidebar';
import Footer from './../../components/admin/layout/Footer';

export default function AdminLayout({ children }) {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />
            <div className="flex min-h-screen">
                {/* Sidebar */}
                <aside className="w-1/4 bg-cyan-500 text-white p-6 shadow-lg bg-full ">
                    <h2 className="text-lg font-semibold tracking-wide mb-6">Admin Panel</h2>
                    <SideBar />
                </aside>

                {/* Main Content */}
                <main className="ml-1/4 w-3/4 bg-white p-6 overflow-auto shadow-xl rounded-tl-3xl rounded-bl-3xl">
                    <h1 className="text-2xl font-semibold text-gray-800 mb-6">Dashboard</h1>
                    {children}
                </main>
            </div>
            <Footer />
        </div>
    );
}
