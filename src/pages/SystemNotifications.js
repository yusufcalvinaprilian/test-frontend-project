import React, { useState } from "react";
import { Plus, Edit, Trash2, Bell, Settings, AlertTriangle, CheckCircle, Clock, Eye } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const SystemNotifications = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingNotification, setEditingNotification] = useState(null);
	const [formData, setFormData] = useState({
		title: "",
		message: "",
		type: "info",
		priority: "medium",
		status: "active",
	});

	const notifications = [
		{
			id: 1,
			title: "System Maintenance",
			message: "Scheduled maintenance will occur tonight from 2:00 AM to 4:00 AM",
			type: "info",
			priority: "medium",
			status: "active",
			createdAt: "2024-01-20 10:00:00",
			expiresAt: "2024-01-21 06:00:00",
		},
		{
			id: 2,
			title: "Security Update Required",
			message: "Critical security patches are available. Please update immediately.",
			type: "warning",
			priority: "high",
			status: "active",
			createdAt: "2024-01-20 09:30:00",
			expiresAt: "2024-01-25 23:59:59",
		},
		{
			id: 3,
			title: "Backup Completed",
			message: "Daily backup completed successfully. Size: 2.3 GB",
			type: "success",
			priority: "low",
			status: "read",
			createdAt: "2024-01-20 02:00:00",
			expiresAt: "2024-01-21 02:00:00",
		},
		{
			id: 4,
			title: "Disk Space Warning",
			message: "Disk usage is at 85%. Consider cleaning up old files.",
			type: "warning",
			priority: "medium",
			status: "active",
			createdAt: "2024-01-20 08:15:00",
			expiresAt: "2024-01-22 08:15:00",
		},
	];

	const notificationHistory = [
		{
			id: 1,
			title: "System Maintenance",
			user: "admin@example.com",
			readAt: "2024-01-20 10:05:00",
			status: "read",
		},
		{
			id: 2,
			title: "Security Update Required",
			user: "admin@example.com",
			readAt: "2024-01-20 09:35:00",
			status: "read",
		},
		{
			id: 3,
			title: "Backup Completed",
			user: "admin@example.com",
			readAt: "2024-01-20 02:05:00",
			status: "read",
		},
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("System notification saved:", formData);
		setIsModalOpen(false);
		setEditingNotification(null);
		setFormData({ title: "", message: "", type: "info", priority: "medium", status: "active" });
	};

	const handleEdit = (notification) => {
		setEditingNotification(notification);
		setFormData({
			title: notification.title,
			message: notification.message,
			type: notification.type,
			priority: notification.priority,
			status: notification.status,
		});
		setIsModalOpen(true);
	};

	const typeOptions = [
		{ value: "info", label: "Information" },
		{ value: "warning", label: "Warning" },
		{ value: "success", label: "Success" },
		{ value: "error", label: "Error" },
	];

	const priorityOptions = [
		{ value: "low", label: "Low" },
		{ value: "medium", label: "Medium" },
		{ value: "high", label: "High" },
		{ value: "critical", label: "Critical" },
	];

	const statusOptions = [
		{ value: "active", label: "Active" },
		{ value: "read", label: "Read" },
		{ value: "expired", label: "Expired" },
	];

	const getTypeIcon = (type) => {
		switch (type) {
			case "error":
				return <AlertTriangle className="h-4 w-4 text-red-500" />;
			case "warning":
				return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
			case "success":
				return <CheckCircle className="h-4 w-4 text-green-500" />;
			case "info":
				return <Bell className="h-4 w-4 text-blue-500" />;
			default:
				return <Bell className="h-4 w-4 text-gray-500" />;
		}
	};

	const getTypeVariant = (type) => {
		switch (type) {
			case "error":
				return "danger";
			case "warning":
				return "warning";
			case "success":
				return "success";
			case "info":
				return "info";
			default:
				return "default";
		}
	};

	const getPriorityVariant = (priority) => {
		switch (priority) {
			case "critical":
				return "danger";
			case "high":
				return "warning";
			case "medium":
				return "info";
			case "low":
				return "default";
			default:
				return "default";
		}
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">System Notifications</h1>
					<p className="mt-1 text-sm text-gray-500">Manage system notifications and alerts</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Notification
				</Button>
			</div>

			{/* Notification Summary */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Bell className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Active Notifications</p>
								<p className="text-2xl font-semibold text-gray-900">3</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<CheckCircle className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Read</p>
								<p className="text-2xl font-semibold text-gray-900">1</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<AlertTriangle className="h-8 w-8 text-yellow-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Warnings</p>
								<p className="text-2xl font-semibold text-gray-900">2</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Settings className="h-8 w-8 text-purple-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Total</p>
								<p className="text-2xl font-semibold text-gray-900">4</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* System Notifications */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Bell className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>System Notifications</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Title</Table.Head>
									<Table.Head>Message</Table.Head>
									<Table.Head>Type</Table.Head>
									<Table.Head>Priority</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Created</Table.Head>
									<Table.Head>Expires</Table.Head>
									<Table.Head className="text-right">Actions</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{notifications.map((notification) => (
									<Table.Row key={notification.id}>
										<Table.Cell>
											<div className="flex items-center">
												{getTypeIcon(notification.type)}
												<span className="font-medium ml-2">{notification.title}</span>
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="max-w-xs truncate text-sm text-gray-600" title={notification.message}>
												{notification.message}
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant={getTypeVariant(notification.type)}>{notification.type}</Badge>
										</Table.Cell>
										<Table.Cell>
											<Badge variant={getPriorityVariant(notification.priority)}>{notification.priority}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												{notification.status === "active" ? (
													<CheckCircle className="h-4 w-4 text-green-500 mr-2" />
												) : notification.status === "read" ? (
													<Eye className="h-4 w-4 text-blue-500 mr-2" />
												) : (
													<Clock className="h-4 w-4 text-gray-400 mr-2" />
												)}
												<Badge variant={notification.status === "active" ? "success" : notification.status === "read" ? "info" : "danger"}>{notification.status}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{notification.createdAt}
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{notification.expiresAt}
											</div>
										</Table.Cell>
										<Table.CellActions>
											<Button variant="ghost" size="sm">
												<Eye className="h-4 w-4" />
											</Button>
											<Button variant="ghost" size="sm" onClick={() => handleEdit(notification)}>
												<Edit className="h-4 w-4" />
											</Button>
											<Button variant="ghost" size="sm">
												<Trash2 className="h-4 w-4" />
											</Button>
										</Table.CellActions>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
					</div>
				</Card.Content>
			</Card>

			{/* Notification History */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Clock className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Notification History</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Title</Table.Head>
									<Table.Head>User</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Read At</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{notificationHistory.map((history) => (
									<Table.Row key={history.id}>
										<Table.Cell>
											<div className="flex items-center">
												<Bell className="h-4 w-4 text-gray-400 mr-2" />
												{history.title}
											</div>
										</Table.Cell>
										<Table.Cell>{history.user}</Table.Cell>
										<Table.Cell>
											<Badge variant={history.status === "read" ? "success" : "info"}>{history.status}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{history.readAt}
											</div>
										</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
					</div>
				</Card.Content>
			</Card>

			{/* Add/Edit Notification Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingNotification(null);
					setFormData({ title: "", message: "", type: "info", priority: "medium", status: "active" });
				}}
				title={editingNotification ? "Edit System Notification" : "Add New System Notification"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Notification Title" placeholder="System Maintenance" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />

					<Input label="Message" placeholder="Scheduled maintenance will occur tonight from 2:00 AM to 4:00 AM" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />

					<Select label="Type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} options={typeOptions} />

					<Select label="Priority" value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })} options={priorityOptions} />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingNotification(null);
								setFormData({ title: "", message: "", type: "info", priority: "medium", status: "active" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingNotification ? "Update Notification" : "Add Notification"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default SystemNotifications;
