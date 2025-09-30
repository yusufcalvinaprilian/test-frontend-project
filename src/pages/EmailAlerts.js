import React, { useState } from "react";
import { Plus, Edit, Trash2, Bell, Mail, AlertTriangle, CheckCircle, Clock, Send } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const EmailAlerts = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingAlert, setEditingAlert] = useState(null);
	const [formData, setFormData] = useState({
		name: "",
		trigger: "system_error",
		recipients: "",
		subject: "",
		status: "active",
	});

	const alerts = [
		{
			id: 1,
			name: "System Error Alert",
			trigger: "system_error",
			recipients: "admin@example.com, support@example.com",
			subject: "System Error Detected",
			status: "active",
			lastSent: "2024-01-20 14:30:00",
			sentCount: 5,
		},
		{
			id: 2,
			name: "High CPU Usage",
			trigger: "cpu_usage",
			recipients: "admin@example.com",
			subject: "High CPU Usage Alert",
			status: "active",
			lastSent: "2024-01-20 12:15:00",
			sentCount: 2,
		},
		{
			id: 3,
			name: "Disk Space Warning",
			trigger: "disk_space",
			recipients: "admin@example.com, ops@example.com",
			subject: "Disk Space Running Low",
			status: "inactive",
			lastSent: "2024-01-19 16:45:00",
			sentCount: 1,
		},
		{
			id: 4,
			name: "Failed Login Attempts",
			trigger: "failed_login",
			recipients: "security@example.com",
			subject: "Multiple Failed Login Attempts",
			status: "active",
			lastSent: "2024-01-20 10:20:00",
			sentCount: 8,
		},
	];

	const alertHistory = [
		{
			id: 1,
			alert: "System Error Alert",
			recipient: "admin@example.com",
			subject: "System Error Detected",
			status: "sent",
			timestamp: "2024-01-20 14:30:00",
		},
		{
			id: 2,
			alert: "High CPU Usage",
			recipient: "admin@example.com",
			subject: "High CPU Usage Alert",
			status: "sent",
			timestamp: "2024-01-20 12:15:00",
		},
		{
			id: 3,
			alert: "Failed Login Attempts",
			recipient: "security@example.com",
			subject: "Multiple Failed Login Attempts",
			status: "failed",
			timestamp: "2024-01-20 10:20:00",
		},
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Email alert saved:", formData);
		setIsModalOpen(false);
		setEditingAlert(null);
		setFormData({ name: "", trigger: "system_error", recipients: "", subject: "", status: "active" });
	};

	const handleEdit = (alert) => {
		setEditingAlert(alert);
		setFormData({
			name: alert.name,
			trigger: alert.trigger,
			recipients: alert.recipients,
			subject: alert.subject,
			status: alert.status,
		});
		setIsModalOpen(true);
	};

	const triggerOptions = [
		{ value: "system_error", label: "System Error" },
		{ value: "cpu_usage", label: "High CPU Usage" },
		{ value: "disk_space", label: "Low Disk Space" },
		{ value: "failed_login", label: "Failed Login Attempts" },
		{ value: "email_failed", label: "Email Delivery Failed" },
		{ value: "backup_failed", label: "Backup Failed" },
	];

	const statusOptions = [
		{ value: "active", label: "Active" },
		{ value: "inactive", label: "Inactive" },
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Email Alerts</h1>
					<p className="mt-1 text-sm text-gray-500">Configure email alerts and notifications</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Alert
				</Button>
			</div>

			{/* Alert Summary */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Bell className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Active Alerts</p>
								<p className="text-2xl font-semibold text-gray-900">3</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Mail className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Emails Sent Today</p>
								<p className="text-2xl font-semibold text-gray-900">16</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<CheckCircle className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Successful</p>
								<p className="text-2xl font-semibold text-gray-900">15</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<AlertTriangle className="h-8 w-8 text-red-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Failed</p>
								<p className="text-2xl font-semibold text-gray-900">1</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Email Alerts */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Bell className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Email Alert Rules</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Alert Name</Table.Head>
									<Table.Head>Trigger</Table.Head>
									<Table.Head>Recipients</Table.Head>
									<Table.Head>Subject</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Last Sent</Table.Head>
									<Table.Head>Sent Count</Table.Head>
									<Table.Head className="text-right">Actions</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{alerts.map((alert) => (
									<Table.Row key={alert.id}>
										<Table.Cell>
											<div className="flex items-center">
												<Bell className="h-5 w-5 text-gray-400 mr-3" />
												<span className="font-medium">{alert.name}</span>
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant="info">{alert.trigger.replace("_", " ")}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="max-w-xs truncate text-sm" title={alert.recipients}>
												{alert.recipients}
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="max-w-xs truncate" title={alert.subject}>
												{alert.subject}
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												{alert.status === "active" ? <CheckCircle className="h-4 w-4 text-green-500 mr-2" /> : <AlertTriangle className="h-4 w-4 text-gray-400 mr-2" />}
												<Badge variant={alert.status === "active" ? "success" : "danger"}>{alert.status}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{alert.lastSent}
											</div>
										</Table.Cell>
										<Table.Cell>{alert.sentCount}</Table.Cell>
										<Table.CellActions>
											<Button variant="ghost" size="sm">
												<Send className="h-4 w-4" />
											</Button>
											<Button variant="ghost" size="sm" onClick={() => handleEdit(alert)}>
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

			{/* Alert History */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Clock className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Recent Alert History</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Alert</Table.Head>
									<Table.Head>Recipient</Table.Head>
									<Table.Head>Subject</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Timestamp</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{alertHistory.map((history) => (
									<Table.Row key={history.id}>
										<Table.Cell>
											<div className="flex items-center">
												<Bell className="h-4 w-4 text-gray-400 mr-2" />
												{history.alert}
											</div>
										</Table.Cell>
										<Table.Cell>{history.recipient}</Table.Cell>
										<Table.Cell>
											<div className="max-w-xs truncate" title={history.subject}>
												{history.subject}
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant={history.status === "sent" ? "success" : "danger"}>{history.status}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{history.timestamp}
											</div>
										</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
					</div>
				</Card.Content>
			</Card>

			{/* Add/Edit Alert Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingAlert(null);
					setFormData({ name: "", trigger: "system_error", recipients: "", subject: "", status: "active" });
				}}
				title={editingAlert ? "Edit Email Alert" : "Add New Email Alert"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Alert Name" placeholder="System Error Alert" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

					<Select label="Trigger Event" value={formData.trigger} onChange={(e) => setFormData({ ...formData, trigger: e.target.value })} options={triggerOptions} />

					<Input label="Recipients" placeholder="admin@example.com, support@example.com" value={formData.recipients} onChange={(e) => setFormData({ ...formData, recipients: e.target.value })} required />

					<Input label="Email Subject" placeholder="System Error Detected" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingAlert(null);
								setFormData({ name: "", trigger: "system_error", recipients: "", subject: "", status: "active" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingAlert ? "Update Alert" : "Add Alert"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default EmailAlerts;
