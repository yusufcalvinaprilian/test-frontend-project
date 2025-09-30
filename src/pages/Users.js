import React, { useState } from "react";
import { Plus, Edit, Trash2, User, Search, Shield, Mail } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const Users = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingUser, setEditingUser] = useState(null);
	const [searchTerm, setSearchTerm] = useState("");
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		role: "user",
		status: "active",
	});

	const users = [
		{
			id: 1,
			name: "John Doe",
			email: "john@example.com",
			role: "admin",
			status: "active",
			lastLogin: "2024-01-20",
			createdAt: "2024-01-15",
		},
		{
			id: 2,
			name: "Jane Smith",
			email: "jane@example.com",
			role: "user",
			status: "active",
			lastLogin: "2024-01-19",
			createdAt: "2024-01-10",
		},
		{
			id: 3,
			name: "Bob Johnson",
			email: "bob@example.com",
			role: "moderator",
			status: "inactive",
			lastLogin: "2024-01-15",
			createdAt: "2024-01-05",
		},
	];

	const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase()));

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("User saved:", formData);
		setIsModalOpen(false);
		setEditingUser(null);
		setFormData({ name: "", email: "", role: "user", status: "active" });
	};

	const handleEdit = (user) => {
		setEditingUser(user);
		setFormData({
			name: user.name,
			email: user.email,
			role: user.role,
			status: user.status,
		});
		setIsModalOpen(true);
	};

	const roleOptions = [
		{ value: "admin", label: "Administrator" },
		{ value: "moderator", label: "Moderator" },
		{ value: "user", label: "User" },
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
					<h1 className="text-2xl font-bold text-gray-900">Users</h1>
					<p className="mt-1 text-sm text-gray-500">Manage system users and their permissions</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add User
				</Button>
			</div>

			{/* Search and Filters */}
			<Card>
				<Card.Content>
					<div className="flex items-center space-x-4">
						<div className="flex-1 max-w-md">
							<div className="relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
								<Input placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
							</div>
						</div>
					</div>
				</Card.Content>
			</Card>

			{/* Users Table */}
			<Card>
				<Card.Content className="p-0">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>User</Table.Head>
								<Table.Head>Email</Table.Head>
								<Table.Head>Role</Table.Head>
								<Table.Head>Status</Table.Head>
								<Table.Head>Last Login</Table.Head>
								<Table.Head className="text-right">Actions</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{filteredUsers.map((user) => (
								<Table.Row key={user.id}>
									<Table.Cell>
										<div className="flex items-center">
											<div className="flex-shrink-0 h-10 w-10">
												<div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
													<User className="h-5 w-5 text-primary-600" />
												</div>
											</div>
											<div className="ml-4">
												<div className="text-sm font-medium text-gray-900">{user.name}</div>
												<div className="text-sm text-gray-500">ID: {user.id}</div>
											</div>
										</div>
									</Table.Cell>
									<Table.Cell>
										<div className="flex items-center">
											<Mail className="h-4 w-4 text-gray-400 mr-2" />
											{user.email}
										</div>
									</Table.Cell>
									<Table.Cell>
										<Badge variant={user.role === "admin" ? "danger" : user.role === "moderator" ? "warning" : "default"}>{user.role}</Badge>
									</Table.Cell>
									<Table.Cell>
										<Badge variant={user.status === "active" ? "success" : "danger"}>{user.status}</Badge>
									</Table.Cell>
									<Table.Cell>{user.lastLogin}</Table.Cell>
									<Table.CellActions>
										<Button variant="ghost" size="sm" onClick={() => handleEdit(user)}>
											<Edit className="h-4 w-4" />
										</Button>
										<Button variant="ghost" size="sm">
											<Shield className="h-4 w-4" />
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

			{/* Add/Edit User Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingUser(null);
					setFormData({ name: "", email: "", role: "user", status: "active" });
				}}
				title={editingUser ? "Edit User" : "Add New User"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Full Name" placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

					<Input label="Email Address" type="email" placeholder="john@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />

					<Select label="Role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} options={roleOptions} />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingUser(null);
								setFormData({ name: "", email: "", role: "user", status: "active" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingUser ? "Update User" : "Add User"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default Users;
