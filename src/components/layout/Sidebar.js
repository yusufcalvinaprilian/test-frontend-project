import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Globe, Mail, Settings, X } from "lucide-react";

const Sidebar = ({ isOpen, onClose }) => {
	const navigation = [
		{ name: "Dashboard", href: "/", icon: Home },
		{ name: "Domains", href: "/domains", icon: Globe },
		{ name: "Mailboxes", href: "/mailboxes", icon: Mail },
		{ name: "Settings", href: "/settings", icon: Settings },
	];

	return (
		<>
			{/* Mobile sidebar */}
			<div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
				<div className="flex items-center justify-between h-16 px-4 border-b">
					<h1 className="text-xl font-semibold text-gray-900">Email Admin</h1>
					<button onClick={onClose} className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100">
						<X className="h-6 w-6" />
					</button>
				</div>

				<nav className="mt-8 px-4">
					<ul className="space-y-2">
						{navigation.map((item) => (
							<li key={item.name}>
								<NavLink
									to={item.href}
									className={({ isActive }) => `flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? "bg-primary-100 text-primary-700" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"}`}
									onClick={onClose}
								>
									<item.icon className="mr-3 h-5 w-5" />
									{item.name}
								</NavLink>
							</li>
						))}
					</ul>
				</nav>
			</div>

			{/* Desktop sidebar */}
			<div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
				<div className="flex flex-col flex-grow bg-white border-r border-gray-200">
					<div className="flex items-center h-16 px-4 border-b">
						<h1 className="text-xl font-semibold text-gray-900">Email Admin</h1>
					</div>

					<nav className="mt-8 flex-1 px-4">
						<ul className="space-y-2">
							{navigation.map((item) => (
								<li key={item.name}>
									<NavLink
										to={item.href}
										className={({ isActive }) => `flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? "bg-primary-100 text-primary-700" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"}`}
									>
										<item.icon className="mr-3 h-5 w-5" />
										{item.name}
									</NavLink>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</div>
		</>
	);
};

export default Sidebar;
