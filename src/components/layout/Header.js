import React from "react";
import { Menu, Bell, User } from "lucide-react";

const Header = ({ onMenuClick }) => {
	return (
		<header className="bg-white shadow-sm border-b border-gray-200">
			<div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
				{/* Mobile menu button */}
				<button onClick={onMenuClick} className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100">
					<Menu className="h-6 w-6" />
				</button>

				{/* Page title - hidden on mobile */}
				<div className="hidden lg:block">
					<h2 className="text-lg font-semibold text-gray-900">Dashboard</h2>
				</div>

				{/* Right side actions */}
				<div className="flex items-center space-x-4">
					{/* Notifications */}
					<button className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 relative">
						<Bell className="h-6 w-6" />
						<span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
					</button>

					{/* User menu */}
					<div className="flex items-center space-x-3">
						<div className="hidden sm:block text-right">
							<p className="text-sm font-medium text-gray-900">Admin User</p>
							<p className="text-xs text-gray-500">admin@example.com</p>
						</div>
						<button className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100">
							<User className="h-6 w-6" />
						</button>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;

