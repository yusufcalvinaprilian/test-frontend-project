import React, { useState } from "react";
import { Plus, Edit, Trash2, Shield, Users } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Badge from "../components/ui/Badge";

const Roles = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingRole, setEditingRole] = useState(null);
	const [formData, setFormData] = useState({
		name: "",
		description: "",
		permissions: [],
	});

	const roles = [
		{
			id: 1,
			name: "Administrator",
			description: "Full system access",
			permissions: ["all"],
			userCount: 2,
			createdAt: "2024-01-15",
		},
		{
			id: 2,
			name: "Moderator",
			description: "Limited administrative access",
			permissions: ["users", "domains", "mailboxes"],
			userCount: 3,
			createdAt: "2024-01-10",
		},
		{
			id: 3,
			name: "User",
			description: "Basic user access",
			permissions: ["profile"],
			userCount: 15,
			createdAt: "2024-01-05",
		},
	];

	const permissions = [
		{ id: "all", name: "All Permissions", description: "Full system access" },
		{ id: "users", name: "User Management", description: "Manage users and roles" },
		{ id: "domains", name: "Domain Management", description: "Manage email domains" },
		{ id: "mailboxes", name: "Mailbox Management", description: "Manage email accounts" },
		{ id: "system", name: "System Settings", description: "Configure system settings" },
		{ id: "security", name: "Security Settings", description: "Manage security configurations" },
		{ id: "logs", name: "View Logs", description: "Access system logs" },
		{ id: "profile", name: "Profile Management", description: "Manage own profile" },
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Role saved:", formData);
		setIsModalOpen(false);
		setEditingRole(null);
		setFormData({ name: "", description: "", permissions: [] });
	};

	const handleEdit = (role) => {
		setEditingRole(role);
		setFormData({
			name: role.name,
			description: role.description,
			permissions: role.permissions,
		});
		setIsModalOpen(true);
	};

	const togglePermission = (permissionId) => {
		setFormData((prev) => ({
			...prev,
			permissions: prev.permissions.includes(permissionId) ? prev.permissions.filter((p) => p !== permissionId) : [...prev.permissions, permissionId],
		}));
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Roles & Permissions</h1>
					<p className="mt-1 text-sm text-gray-500">Manage user roles and access permissions</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Role
				</Button>
			</div>

			{/* Roles Table */}
			<Card>
				<Card.Content className="p-0">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>Role Name</Table.Head>
								<Table.Head>Description</Table.Head>
								<Table.Head>Permissions</Table.Head>
								<Table.Head>Users</Table.Head>
								<Table.Head>Created</Table.Head>
								<Table.Head className="text-right">Actions</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{roles.map((role) => (
								<Table.Row key={role.id}>
									<Table.Cell>
										<div className="flex items-center">
											<Shield className="h-5 w-5 text-gray-400 mr-3" />
											<span className="font-medium">{role.name}</span>
										</div>
									</Table.Cell>
									<Table.Cell>{role.description}</Table.Cell>
									<Table.Cell>
										<div className="flex flex-wrap gap-1">
											{role.permissions.map((permission) => (
												<Badge key={permission} variant="info" size="sm">
													{permission}
												</Badge>
											))}
										</div>
									</Table.Cell>
									<Table.Cell>
										<div className="flex items-center">
											<Users className="h-4 w-4 text-gray-400 mr-2" />
											{role.userCount}
										</div>
									</Table.Cell>
									<Table.Cell>{role.createdAt}</Table.Cell>
									<Table.CellActions>
										<Button variant="ghost" size="sm" onClick={() => handleEdit(role)}>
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
				</Card.Content>
			</Card>

			{/* Add/Edit Role Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingRole(null);
					setFormData({ name: "", description: "", permissions: [] });
				}}
				title={editingRole ? "Edit Role" : "Add New Role"}
				size="lg"
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Role Name" placeholder="Administrator" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

					<Input label="Description" placeholder="Full system access" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
						<div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3">
							{permissions.map((permission) => (
								<label key={permission.id} className="flex items-start">
									<input type="checkbox" checked={formData.permissions.includes(permission.id)} onChange={() => togglePermission(permission.id)} className="mt-1 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
									<div className="ml-3">
										<div className="text-sm font-medium text-gray-900">{permission.name}</div>
										<div className="text-xs text-gray-500">{permission.description}</div>
									</div>
								</label>
							))}
						</div>
					</div>

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingRole(null);
								setFormData({ name: "", description: "", permissions: [] });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingRole ? "Update Role" : "Add Role"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default Roles;
