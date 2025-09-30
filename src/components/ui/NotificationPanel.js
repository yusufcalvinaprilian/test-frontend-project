import React from "react";
import { Bell, X, AlertTriangle, Info, CheckCircle } from "lucide-react";
import Badge from "./Badge";

const NotificationPanel = ({ onClose }) => {
	// Sample notification data
	const notifications = [
		{
			id: 1,
			type: "warning",
			title: "Disk Usage High",
			message: "Server disk usage is at 85%. Consider cleaning up old files.",
			time: "2 minutes ago",
			unread: true,
		},
		{
			id: 2,
			type: "success",
			title: "Backup Completed",
			message: "Daily backup completed successfully. All data is secure.",
			time: "1 hour ago",
			unread: true,
		},
		{
			id: 3,
			type: "info",
			title: "SSL Certificate",
			message: "SSL certificate for example.com expires in 30 days.",
			time: "3 hours ago",
			unread: false,
		},
		{
			id: 4,
			type: "warning",
			title: "Memory Usage",
			message: "Server memory usage is at 78%. Consider optimizing applications.",
			time: "5 hours ago",
			unread: false,
		},
		{
			id: 5,
			type: "success",
			title: "User Login",
			message: "New user john.doe@example.com has logged in successfully.",
			time: "1 day ago",
			unread: false,
		},
	];

	const getNotificationIcon = (type) => {
		switch (type) {
			case "success":
				return <CheckCircle className="h-5 w-5 text-green-500" />;
			case "warning":
				return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
			case "info":
				return <Info className="h-5 w-5 text-blue-500" />;
			default:
				return <Bell className="h-5 w-5 text-gray-500" />;
		}
	};

	const getNotificationBadgeVariant = (type) => {
		switch (type) {
			case "success":
				return "success";
			case "warning":
				return "warning";
			case "info":
				return "info";
			default:
				return "default";
		}
	};

	const unreadCount = notifications.filter((n) => n.unread).length;

	return (
		<div className="p-0 max-h-[80vh] flex flex-col">
			{/* Header */}
			<div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200 flex-shrink-0">
				<div className="flex items-center">
					<Bell className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 mr-2" />
					<h3 className="text-sm sm:text-lg font-semibold text-gray-900">Notifications</h3>
					{unreadCount > 0 && (
						<Badge variant="danger" className="ml-2 text-xs">
							{unreadCount}
						</Badge>
					)}
				</div>
				<button onClick={onClose} className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors duration-200">
					<X className="h-4 w-4" />
				</button>
			</div>

			{/* Notifications List */}
			<div className="flex-1 overflow-y-auto max-h-[60vh] sm:max-h-96">
				{notifications.length === 0 ? (
					<div className="p-3 sm:p-4 text-center text-gray-500">
						<Bell className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-gray-300" />
						<p className="text-sm">No notifications</p>
					</div>
				) : (
					<div className="divide-y divide-gray-200">
						{notifications.map((notification) => (
							<div key={notification.id} className={`p-3 sm:p-4 hover:bg-gray-50 cursor-pointer transition-colors duration-200 ${notification.unread ? "bg-blue-50" : ""}`}>
								<div className="flex items-start">
									<div className="flex-shrink-0 mr-2 sm:mr-3">{getNotificationIcon(notification.type)}</div>
									<div className="flex-1 min-w-0">
										<div className="flex items-start justify-between mb-1">
											<p className="text-xs sm:text-sm font-medium text-gray-900 leading-tight">{notification.title}</p>
											<div className="flex items-center space-x-1 ml-2">
												<Badge variant={getNotificationBadgeVariant(notification.type)} size="sm" className="text-xs">
													{notification.type}
												</Badge>
												{notification.unread && <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full"></div>}
											</div>
										</div>
										<p className="text-xs sm:text-sm text-gray-600 leading-tight mb-1 line-clamp-2">{notification.message}</p>
										<p className="text-xs text-gray-500">{notification.time}</p>
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</div>

			{/* Footer Actions */}
			<div className="p-3 sm:p-4 border-t border-gray-200 bg-gray-50 flex-shrink-0">
				<div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
					<button className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 w-full sm:w-auto text-center sm:text-left">Mark all as read</button>
					<button className="text-xs sm:text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200 w-full sm:w-auto text-center sm:text-right">View all notifications</button>
				</div>
			</div>
		</div>
	);
};

export default NotificationPanel;
