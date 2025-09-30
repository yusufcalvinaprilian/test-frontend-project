import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Home, Globe, Mail, Settings, X, ChevronDown, ChevronRight, Users, Shield, Database, BarChart3, FileText, Bell, Server, Monitor, Key, Activity, Wifi, LogIn, UserPlus } from "lucide-react";

const Sidebar = ({ isOpen, onClose }) => {
	const [expandedMenus, setExpandedMenus] = useState({});
	const location = useLocation();

	const navigation = [
		{
			name: "Dashboard",
			href: "/",
			icon: Home,
			type: "single",
		},
		{
			name: "Email Management",
			icon: Mail,
			type: "group",
			children: [
				{ name: "Domains", href: "/domains", icon: Globe },
				{ name: "Mailboxes", href: "/mailboxes", icon: Mail },
				{ name: "Email Templates", href: "/email-templates", icon: FileText },
				{ name: "Email Logs", href: "/email-logs", icon: BarChart3 },
			],
		},
		{
			name: "User Management",
			icon: Users,
			type: "group",
			children: [
				{ name: "Users", href: "/users", icon: Users },
				{ name: "Roles & Permissions", href: "/roles", icon: Shield },
				{ name: "User Activity", href: "/user-activity", icon: Monitor },
			],
		},
		{
			name: "System",
			icon: Server,
			type: "group",
			children: [
				{ name: "Server Status", href: "/server-status", icon: Server },
				{ name: "Database", href: "/database", icon: Database },
				{ name: "Backups", href: "/backups", icon: Database },
				{ name: "Logs", href: "/system-logs", icon: FileText },
			],
		},
		{
			name: "Security",
			icon: Shield,
			type: "group",
			children: [
				{ name: "SSL Certificates", href: "/ssl-certificates", icon: Key },
				{ name: "Firewall", href: "/firewall", icon: Shield },
				{ name: "Access Control", href: "/access-control", icon: Shield },
			],
		},
		{
			name: "Notifications",
			icon: Bell,
			type: "group",
			children: [
				{ name: "Email Alerts", href: "/email-alerts", icon: Bell },
				{ name: "System Notifications", href: "/system-notifications", icon: Bell },
			],
		},
		{
			name: "Authentication",
			icon: LogIn,
			type: "group",
			children: [
				{ name: "Sign In", href: "/sign-in", icon: LogIn },
				{ name: "Sign Up", href: "/sign-up", icon: UserPlus },
			],
		},
		{
			name: "Settings",
			href: "/settings",
			icon: Settings,
			type: "single",
		},
	];

	// Auto-expand menu berdasarkan route yang sedang aktif
	useEffect(() => {
		const currentPath = location.pathname;

		// Cari menu yang mengandung route aktif
		const findActiveMenu = () => {
			for (const menu of navigation) {
				if (menu.type === "group" && menu.children) {
					for (const child of menu.children) {
						if (child.href === currentPath) {
							return menu.name;
						}
					}
				}
			}
			return null;
		};

		const activeMenu = findActiveMenu();
		if (activeMenu) {
			setExpandedMenus({ [activeMenu]: true });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [location.pathname]);

	const toggleMenu = (menuName) => {
		setExpandedMenus((prev) => {
			// Jika menu yang diklik sudah terbuka, tutup menu tersebut
			if (prev[menuName]) {
				return { [menuName]: false };
			}
			// Jika menu yang diklik belum terbuka, tutup semua menu lain dan buka menu yang diklik
			return { [menuName]: true };
		});
	};

	return (
		<>
			{/* Mobile sidebar */}
			<div
				className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/95 backdrop-blur-sm shadow-lg shadow-primary-100/20 border-r border-primary-200/30 transform transition-all duration-300 ease-in-out lg:hidden ${
					isOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
				}`}
			>
				<div className="flex flex-col h-full">
					{/* Header */}
					<div className="flex items-center justify-between h-16 px-4 border-b flex-shrink-0">
						<h1 className="text-subheading">Email Admin Panel</h1>
						<button onClick={onClose} className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all duration-200 ease-in-out transform hover:scale-110 hover:rotate-90">
							<X className="h-6 w-6 transition-transform duration-200" />
						</button>
					</div>

					{/* Navigation - Scrollable */}
					<nav className="flex-1 overflow-y-auto px-4 py-6">
						<ul className="space-y-2">
							{navigation.map((item) => (
								<li key={item.name}>
									{item.type === "single" ? (
										<NavLink
											to={item.href}
											className={({ isActive }) =>
												`group flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-sm ${
													isActive ? "bg-primary-100 text-primary-700 shadow-md scale-105" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm"
												}`
											}
											onClick={onClose}
										>
											{({ isActive }) => (
												<>
													<item.icon className={`mr-3 h-5 w-5 transition-all duration-200 ${isActive ? "text-primary-600" : "text-gray-500 group-hover:text-gray-700"}`} />
													<span className="transition-all duration-200">{item.name}</span>
												</>
											)}
										</NavLink>
									) : (
										<div>
											<button
												onClick={() => toggleMenu(item.name)}
												className={`group flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-sm ${
													expandedMenus[item.name] ? "bg-gray-100 text-gray-900 shadow-sm" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
												}`}
											>
												<div className="flex items-center">
													<item.icon className={`mr-3 h-5 w-5 transition-all duration-200 ${expandedMenus[item.name] ? "text-gray-700" : "text-gray-500 group-hover:text-gray-700"}`} />
													<span className="transition-all duration-200">{item.name}</span>
												</div>
												<div className="transition-transform duration-200 ease-in-out">
													{expandedMenus[item.name] ? <ChevronDown className="h-4 w-4 text-gray-600 transform rotate-180" /> : <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-gray-700" />}
												</div>
											</button>
											<div className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedMenus[item.name] ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
												<ul className="ml-6 mt-2 space-y-1">
													{item.children.map((child, index) => (
														<li
															key={child.name}
															className="transform transition-all duration-200 ease-in-out"
															style={{
																animationDelay: `${index * 50}ms`,
																transform: expandedMenus[item.name] ? "translateX(0)" : "translateX(-10px)",
																opacity: expandedMenus[item.name] ? 1 : 0,
															}}
														>
															<NavLink
																to={child.href}
																className={({ isActive }) =>
																	`group flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-sm ${
																		isActive ? "bg-primary-100 text-primary-700 shadow-md scale-105" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm"
																	}`
																}
																onClick={onClose}
															>
																{({ isActive }) => (
																	<>
																		<child.icon className={`mr-3 h-4 w-4 transition-all duration-200 ${isActive ? "text-primary-600" : "text-gray-400 group-hover:text-gray-600"}`} />
																		<span className="transition-all duration-200">{child.name}</span>
																	</>
																)}
															</NavLink>
														</li>
													))}
												</ul>
											</div>
										</div>
									)}
								</li>
							))}
						</ul>
					</nav>

					{/* Mobile System Status Footer */}
					<div className="px-4 py-4 border-t border-gray-200 bg-gray-50 flex-shrink-0">
						<div className="space-y-3">
							{/* System Status */}
							<div className="flex items-center justify-between">
								<div className="flex items-center">
									<Activity className="h-4 w-4 text-green-500 mr-2" />
									<span className="text-sm font-medium text-gray-700">System Status</span>
								</div>
								<div className="flex items-center">
									<div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
									<span className="text-xs text-gray-600">Online</span>
								</div>
							</div>

							{/* Server Info */}
							<div className="flex items-center justify-between">
								<div className="flex items-center">
									<Server className="h-4 w-4 text-blue-500 mr-2" />
									<span className="text-sm text-gray-600">Server</span>
								</div>
								<span className="text-xs text-gray-500">v2.1.4</span>
							</div>

							{/* Connection Status */}
							<div className="flex items-center justify-between">
								<div className="flex items-center">
									<Wifi className="h-4 w-4 text-purple-500 mr-2" />
									<span className="text-sm text-gray-600">Connection</span>
								</div>
								<span className="text-xs text-gray-500">Stable</span>
							</div>

							{/* Last Update */}
							<div className="text-xs text-gray-500 text-center pt-2 border-t border-gray-200">Last updated: {new Date().toLocaleTimeString()}</div>
						</div>
					</div>
				</div>
			</div>

			{/* Desktop sidebar */}
			<div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
				<div className="flex flex-col flex-grow bg-white/95 backdrop-blur-sm border-r border-primary-200/30 shadow-lg shadow-primary-100/20">
					<div className="flex items-center h-16 px-4 border-b">
						<h1 className="text-subheading">Email Admin</h1>
					</div>

					<nav className="mt-8 flex-1 px-4 overflow-y-auto">
						<ul className="space-y-2">
							{navigation.map((item) => (
								<li key={item.name}>
									{item.type === "single" ? (
										<NavLink
											to={item.href}
											className={({ isActive }) =>
												`group flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-sm ${
													isActive ? "bg-primary-100 text-primary-700 shadow-md scale-105" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm"
												}`
											}
										>
											{({ isActive }) => (
												<>
													<item.icon className={`mr-3 h-5 w-5 transition-all duration-200 ${isActive ? "text-primary-600" : "text-gray-500 group-hover:text-gray-700"}`} />
													<span className="transition-all duration-200">{item.name}</span>
												</>
											)}
										</NavLink>
									) : (
										<div>
											<button
												onClick={() => toggleMenu(item.name)}
												className={`group flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-sm ${
													expandedMenus[item.name] ? "bg-gray-100 text-gray-900 shadow-sm" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
												}`}
											>
												<div className="flex items-center">
													<item.icon className={`mr-3 h-5 w-5 transition-all duration-200 ${expandedMenus[item.name] ? "text-gray-700" : "text-gray-500 group-hover:text-gray-700"}`} />
													<span className="transition-all duration-200">{item.name}</span>
												</div>
												<div className="transition-transform duration-200 ease-in-out">
													{expandedMenus[item.name] ? <ChevronDown className="h-4 w-4 text-gray-600 transform rotate-180" /> : <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-gray-700" />}
												</div>
											</button>
											<div className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedMenus[item.name] ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
												<ul className="ml-6 mt-2 space-y-1">
													{item.children.map((child, index) => (
														<li
															key={child.name}
															className="transform transition-all duration-200 ease-in-out"
															style={{
																animationDelay: `${index * 50}ms`,
																transform: expandedMenus[item.name] ? "translateX(0)" : "translateX(-10px)",
																opacity: expandedMenus[item.name] ? 1 : 0,
															}}
														>
															<NavLink
																to={child.href}
																className={({ isActive }) =>
																	`group flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out transform hover:scale-105 hover:shadow-sm ${
																		isActive ? "bg-primary-100 text-primary-700 shadow-md scale-105" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm"
																	}`
																}
															>
																{({ isActive }) => (
																	<>
																		<child.icon className={`mr-3 h-4 w-4 transition-all duration-200 ${isActive ? "text-primary-600" : "text-gray-400 group-hover:text-gray-600"}`} />
																		<span className="transition-all duration-200">{child.name}</span>
																	</>
																)}
															</NavLink>
														</li>
													))}
												</ul>
											</div>
										</div>
									)}
								</li>
							))}
						</ul>
					</nav>

					{/* System Status Footer */}
					<div className="px-4 py-4 border-t border-gray-200 bg-gray-50">
						<div className="space-y-3">
							{/* System Status */}
							<div className="flex items-center justify-between">
								<div className="flex items-center">
									<Activity className="h-4 w-4 text-green-500 mr-2" />
									<span className="text-sm font-medium text-gray-700">System Status</span>
								</div>
								<div className="flex items-center">
									<div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
									<span className="text-xs text-gray-600">Online</span>
								</div>
							</div>

							{/* Server Info */}
							<div className="flex items-center justify-between">
								<div className="flex items-center">
									<Server className="h-4 w-4 text-blue-500 mr-2" />
									<span className="text-sm text-gray-600">Server</span>
								</div>
								<span className="text-xs text-gray-500">v2.1.4</span>
							</div>

							{/* Connection Status */}
							<div className="flex items-center justify-between">
								<div className="flex items-center">
									<Wifi className="h-4 w-4 text-purple-500 mr-2" />
									<span className="text-sm text-gray-600">Connection</span>
								</div>
								<span className="text-xs text-gray-500">Stable</span>
							</div>

							{/* Last Update */}
							<div className="text-xs text-gray-500 text-center pt-2 border-t border-gray-200">Last updated: {new Date().toLocaleTimeString()}</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Sidebar;
