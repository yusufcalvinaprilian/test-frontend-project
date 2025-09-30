import React from "react";
import { useNavigate } from "react-router-dom";
import { User, Settings, LogOut, Shield, HelpCircle, Bell } from "lucide-react";

const UserMenu = ({ onClose }) => {
	const navigate = useNavigate();

	const user = {
		name: "Admin User",
		email: "admin@example.com",
		role: "Administrator",
		avatar: null,
		lastLogin: "2 hours ago",
	};

	const menuItems = [
		{
			icon: User,
			label: "Profile",
			description: "View and edit your profile",
			onClick: () => {
				navigate("/profile");
				onClose();
			},
		},
		{
			icon: Settings,
			label: "Settings",
			description: "Account and system settings",
			onClick: () => {
				navigate("/settings");
				onClose();
			},
		},
		{
			icon: Shield,
			label: "Security",
			description: "Password and security settings",
			onClick: () => {
				navigate("/access-control");
				onClose();
			},
		},
		{
			icon: Bell,
			label: "Notifications",
			description: "Manage notification preferences",
			onClick: () => {
				navigate("/system-notifications");
				onClose();
			},
		},
		{
			icon: HelpCircle,
			label: "Help & Support",
			description: "Get help and contact support",
			onClick: () => {
				navigate("/help-support");
				onClose();
			},
		},
	];

	const handleLogout = () => {
		console.log("Logout clicked");
		// Add logout logic here
	};

	return (
		<div className="p-0">
			{/* User Info Header */}
			<div className="p-4 border-b border-gray-200 bg-gray-50">
				<div className="flex items-center">
					<div className="flex-shrink-0">
						{user.avatar ? (
							<img className="h-10 w-10 rounded-full" src={user.avatar} alt={user.name} />
						) : (
							<div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
								<User className="h-6 w-6 text-white" />
							</div>
						)}
					</div>
					<div className="ml-3">
						<p className="text-sm font-medium text-gray-900">{user.name}</p>
						<p className="text-xs text-gray-500">{user.email}</p>
						<p className="text-xs text-blue-600 font-medium">{user.role}</p>
					</div>
				</div>
				<div className="mt-2 text-xs text-gray-500">Last login: {user.lastLogin}</div>
			</div>

			{/* Menu Items */}
			<div className="py-2">
				{menuItems.map((item, index) => (
					<button
						key={index}
						onClick={() => {
							item.onClick();
							onClose();
						}}
						className="w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 transition-colors"
					>
						<item.icon className="h-5 w-5 text-gray-400 mr-3" />
						<div className="flex-1">
							<p className="text-sm font-medium text-gray-900">{item.label}</p>
							<p className="text-xs text-gray-500">{item.description}</p>
						</div>
					</button>
				))}
			</div>

			{/* Logout Section */}
			<div className="border-t border-gray-200 py-2">
				<button
					onClick={() => {
						handleLogout();
						onClose();
					}}
					className="w-full flex items-center px-4 py-3 text-left hover:bg-red-50 transition-colors group"
				>
					<LogOut className="h-5 w-5 text-gray-400 mr-3 group-hover:text-red-500" />
					<div className="flex-1">
						<p className="text-sm font-medium text-gray-900 group-hover:text-red-600">Sign out</p>
						<p className="text-xs text-gray-500">Sign out of your account</p>
					</div>
				</button>
			</div>
		</div>
	);
};

export default UserMenu;
