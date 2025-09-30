import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

const Layout = ({ children }) => {
	const [sidebarOpen, setSidebarOpen] = useState(false);

	return (
		<div className="min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50/20 to-secondary-50/10">
			{/* Mobile sidebar overlay */}
			{sidebarOpen && (
				<div className="fixed inset-0 z-40 lg:hidden animate-in fade-in duration-300" onClick={() => setSidebarOpen(false)}>
					<div className="absolute inset-0 bg-gray-600 opacity-75 transition-opacity duration-300"></div>
				</div>
			)}

			{/* Sidebar */}
			<Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

			{/* Main content */}
			<div className="lg:pl-64 flex flex-col min-h-screen">
				<Header onMenuClick={() => setSidebarOpen(true)} />

				<main className="flex-1 py-6 overflow-y-auto">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
				</main>
				<Footer />
			</div>
		</div>
	);
};

export default Layout;
