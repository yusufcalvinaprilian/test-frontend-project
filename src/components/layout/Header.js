import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Bell, User, Clock } from "lucide-react";
import Popover from "../ui/Popover";
import NotificationPanel from "../ui/NotificationPanel";
import UserMenu from "../ui/UserMenu";

const Header = ({ onMenuClick }) => {
	const location = useLocation();
	const [currentTime, setCurrentTime] = useState(new Date());
	const [systemStatus] = useState("online");

	// Update time every second
	useEffect(() => {
		const timer = setInterval(() => {
			setCurrentTime(new Date());
		}, 1000);

		return () => clearInterval(timer);
	}, []);

	// Get page title based on route
	const getPageTitle = () => {
		const path = location.pathname;
		const titles = {
			"/": "Dashboard Overview",
			"/domains": "Domain Management",
			"/mailboxes": "Mailbox Management",
			"/email-templates": "Email Templates",
			"/email-logs": "Email Logs",
			"/users": "User Management",
			"/user-activity": "User Activity",
			"/roles": "Roles & Permissions",
			"/server-status": "Server Status",
			"/database": "Database Management",
			"/backups": "Backup Management",
			"/system-logs": "System Logs",
			"/ssl-certificates": "SSL Certificates",
			"/firewall": "Firewall Settings",
			"/access-control": "Access Control",
			"/email-alerts": "Email Alerts",
			"/system-notifications": "System Notifications",
			"/settings": "System Settings",
			"/profile": "User Profile",
			"/help-support": "Help & Support",
			"/sign-in": "Sign In",
			"/sign-up": "Sign Up",
		};
		return titles[path] || "Email Admin Panel";
	};

	// Get greeting based on time
	const getGreeting = () => {
		const hour = currentTime.getHours();
		if (hour < 12) return "Good Morning";
		if (hour < 17) return "Good Afternoon";
		return "Good Evening";
	};

	// Format time
	const formatTime = () => {
		return currentTime.toLocaleTimeString("en-US", {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
		});
	};

	// Format date
	const formatDate = () => {
		return currentTime.toLocaleDateString("en-US", {
			weekday: "long",
			year: "numeric",
			month: "long",
			day: "numeric",
		});
	};

	return (
		<header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm shadow-sm shadow-primary-100/20 border-b border-primary-200/30">
			<div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
				{/* Mobile menu button and info */}
				<div className="lg:hidden flex items-center space-x-3">
					<button onClick={onMenuClick} className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100">
						<Menu className="h-6 w-6" />
					</button>

					{/* Mobile page info */}
					<div className="flex-1 min-w-0">
						<h2 className="text-sm font-semibold text-gray-900 truncate">{getPageTitle()}</h2>
						<div className="flex items-center space-x-2 mt-1">
							<div className="flex items-center space-x-1">
								<div className="w-1.5 h-1.5 bg-accent-500 rounded-full animate-pulse"></div>
								<span className="text-xs text-gray-500">{systemStatus}</span>
							</div>
							<span className="text-xs text-gray-400">•</span>
							<span className="text-xs font-mono text-gray-500">{formatTime()}</span>
						</div>
					</div>
				</div>

				{/* Page title and info - hidden on mobile */}
				<div className="hidden lg:block flex-1">
					<div className="flex items-center space-x-4">
						{/* Page Title */}
						<div>
							<h2 className="text-subheading text-gradient-primary">{getPageTitle()}</h2>
							<p className="text-xs text-gray-500 mt-1">{getGreeting()}, Admin</p>
						</div>

						{/* Divider */}
						<div className="h-8 w-px bg-gray-300"></div>

						{/* Time & Date */}
						<div className="flex items-center space-x-3">
							<div className="flex items-center space-x-1">
								<Clock className="h-4 w-4 text-primary-500" />
								<span className="text-xs font-mono text-gray-600">{formatTime()}</span>
							</div>
							<div className="text-xs text-gray-500">{formatDate()}</div>
						</div>
					</div>
				</div>

				{/* Right side actions */}
				<div className="flex items-center space-x-4">
					{/* Notifications */}
					<Popover
						trigger={
							<button className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 relative transition-colors duration-200">
								<Bell className="h-6 w-6" />
								<span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
							</button>
						}
						position="bottom-right"
						className="w-80 sm:w-96 max-w-[calc(100vw-2rem)]"
					>
						<NotificationPanel onClose={() => {}} />
					</Popover>

					{/* User menu */}
					<Popover
						trigger={
							<div className="flex items-center space-x-3 cursor-pointer">
								<div className="hidden sm:block text-right">
									<p className="text-sm font-medium text-gray-900">Admin User</p>
									<p className="text-xs text-gray-500">admin@example.com</p>
								</div>
								<button className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100">
									<User className="h-6 w-6" />
								</button>
							</div>
						}
						position="bottom-right"
						className="w-80"
					>
						<UserMenu onClose={() => {}} />
					</Popover>
				</div>
			</div>
		</header>
	);
};

export default Header;
