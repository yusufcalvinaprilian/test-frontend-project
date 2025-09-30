import React, { useState } from "react";
import { Plus, Edit, Trash2, Shield, User, Key, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const AccessControl = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingAccess, setEditingAccess] = useState(null);
	const [formData, setFormData] = useState({
		user: "",
		resource: "",
		permission: "read",
		expiresAt: "",
		status: "active",
	});

	const accessRules = [
		{
			id: 1,
			user: "john@example.com",
			resource: "Email Management",
			permission: "full",
			expiresAt: "2024-12-31",
			status: "active",
			createdAt: "2024-01-15",
			lastAccess: "2024-01-20 14:30:00",
		},
		{
			id: 2,
			user: "jane@example.com",
			resource: "User Management",
			permission: "read",
			expiresAt: "2024-06-30",
			status: "active",
			createdAt: "2024-01-10",
			lastAccess: "2024-01-20 12:15:00",
		},
		{
			id: 3,
			user: "bob@example.com",
			resource: "System Settings",
			permission: "write",
			expiresAt: "2024-03-15",
			status: "expired",
			createdAt: "2024-01-05",
			lastAccess: "2024-01-18 16:45:00",
		},
		{
			id: 4,
			user: "alice@example.com",
			resource: "Database",
			permission: "admin",
			expiresAt: "2024-12-31",
			status: "active",
			createdAt: "2024-01-01",
			lastAccess: "2024-01-20 10:20:00",
		},
	];

	const accessLogs = [
		{
			id: 1,
			user: "john@example.com",
			action: "Access Granted",
			resource: "Email Management",
			ipAddress: "192.168.1.100",
			timestamp: "2024-01-20 14:30:00",
			status: "success",
		},
		{
			id: 2,
			user: "jane@example.com",
			action: "Access Denied",
			resource: "System Settings",
			ipAddress: "192.168.1.101",
			timestamp: "2024-01-20 12:15:00",
			status: "failed",
		},
		{
			id: 3,
			user: "bob@example.com",
			action: "Permission Expired",
			resource: "User Management",
			ipAddress: "192.168.1.102",
			timestamp: "2024-01-20 10:00:00",
			status: "expired",
		},
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Access control saved:", formData);
		setIsModalOpen(false);
		setEditingAccess(null);
		setFormData({ user: "", resource: "", permission: "read", expiresAt: "", status: "active" });
	};

	const handleEdit = (access) => {
		setEditingAccess(access);
		setFormData({
			user: access.user,
			resource: access.resource,
			permission: access.permission,
			expiresAt: access.expiresAt,
			status: access.status,
		});
		setIsModalOpen(true);
	};

	const permissionOptions = [
		{ value: "read", label: "Read Only" },
		{ value: "write", label: "Read & Write" },
		{ value: "admin", label: "Administrator" },
		{ value: "full", label: "Full Access" },
	];

	const resourceOptions = [
		{ value: "Email Management", label: "Email Management" },
		{ value: "User Management", label: "User Management" },
		{ value: "System Settings", label: "System Settings" },
		{ value: "Database", label: "Database" },
		{ value: "Security", label: "Security" },
	];

	const statusOptions = [
		{ value: "active", label: "Active" },
		{ value: "inactive", label: "Inactive" },
		{ value: "expired", label: "Expired" },
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Access Control</h1>
					<p className="mt-1 text-sm text-gray-500">Manage user permissions and access control rules</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Access Rule
				</Button>
			</div>

			{/* Access Control Summary */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Shield className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Active Rules</p>
								<p className="text-2xl font-semibold text-gray-900">3</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<User className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Active Users</p>
								<p className="text-2xl font-semibold text-gray-900">12</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<AlertTriangle className="h-8 w-8 text-yellow-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Expired Access</p>
								<p className="text-2xl font-semibold text-gray-900">1</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Key className="h-8 w-8 text-purple-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Failed Attempts</p>
								<p className="text-2xl font-semibold text-gray-900">5</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Access Rules */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Shield className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Access Control Rules</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>User</Table.Head>
									<Table.Head>Resource</Table.Head>
									<Table.Head>Permission</Table.Head>
									<Table.Head>Expires</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Last Access</Table.Head>
									<Table.Head className="text-right">Actions</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{accessRules.map((rule) => (
									<Table.Row key={rule.id}>
										<Table.Cell>
											<div className="flex items-center">
												<User className="h-5 w-5 text-gray-400 mr-3" />
												<span className="font-medium">{rule.user}</span>
											</div>
										</Table.Cell>
										<Table.Cell>{rule.resource}</Table.Cell>
										<Table.Cell>
											<Badge variant={rule.permission === "admin" ? "danger" : rule.permission === "full" ? "warning" : rule.permission === "write" ? "info" : "default"}>{rule.permission}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{rule.expiresAt}
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												{rule.status === "active" ? <CheckCircle className="h-4 w-4 text-green-500 mr-2" /> : <AlertTriangle className="h-4 w-4 text-red-500 mr-2" />}
												<Badge variant={rule.status === "active" ? "success" : "danger"}>{rule.status}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>{rule.lastAccess}</Table.Cell>
										<Table.CellActions>
											<Button variant="ghost" size="sm" onClick={() => handleEdit(rule)}>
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

			{/* Access Logs */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Clock className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Recent Access Logs</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>User</Table.Head>
									<Table.Head>Action</Table.Head>
									<Table.Head>Resource</Table.Head>
									<Table.Head>IP Address</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Timestamp</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{accessLogs.map((log) => (
									<Table.Row key={log.id}>
										<Table.Cell>
											<div className="flex items-center">
												<User className="h-4 w-4 text-gray-400 mr-2" />
												{log.user}
											</div>
										</Table.Cell>
										<Table.Cell>{log.action}</Table.Cell>
										<Table.Cell>{log.resource}</Table.Cell>
										<Table.Cell>
											<span className="font-mono text-sm">{log.ipAddress}</span>
										</Table.Cell>
										<Table.Cell>
											<Badge variant={log.status === "success" ? "success" : "danger"}>{log.status}</Badge>
										</Table.Cell>
										<Table.Cell>{log.timestamp}</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
					</div>
				</Card.Content>
			</Card>

			{/* Add/Edit Access Rule Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingAccess(null);
					setFormData({ user: "", resource: "", permission: "read", expiresAt: "", status: "active" });
				}}
				title={editingAccess ? "Edit Access Rule" : "Add New Access Rule"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="User Email" placeholder="user@example.com" value={formData.user} onChange={(e) => setFormData({ ...formData, user: e.target.value })} required />

					<Select label="Resource" value={formData.resource} onChange={(e) => setFormData({ ...formData, resource: e.target.value })} options={resourceOptions} />

					<Select label="Permission Level" value={formData.permission} onChange={(e) => setFormData({ ...formData, permission: e.target.value })} options={permissionOptions} />

					<Input label="Expires At" type="date" value={formData.expiresAt} onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })} />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingAccess(null);
								setFormData({ user: "", resource: "", permission: "read", expiresAt: "", status: "active" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingAccess ? "Update Rule" : "Add Rule"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default AccessControl;
