import React, { useState } from "react";
import { Plus, Edit, Trash2, FileText, Eye, Copy } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const EmailTemplates = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingTemplate, setEditingTemplate] = useState(null);
	const [searchTerm, setSearchTerm] = useState("");
	const [formData, setFormData] = useState({
		name: "",
		subject: "",
		type: "welcome",
		status: "active",
	});

	const templates = [
		{
			id: 1,
			name: "Welcome Email",
			subject: "Welcome to our service!",
			type: "welcome",
			status: "active",
			createdAt: "2024-01-15",
			lastUsed: "2024-01-20",
		},
		{
			id: 2,
			name: "Password Reset",
			subject: "Reset your password",
			type: "security",
			status: "active",
			createdAt: "2024-01-10",
			lastUsed: "2024-01-18",
		},
		{
			id: 3,
			name: "Account Suspended",
			subject: "Account suspension notice",
			type: "notification",
			status: "inactive",
			createdAt: "2024-01-05",
			lastUsed: "2024-01-12",
		},
	];

	const filteredTemplates = templates.filter((template) => template.name.toLowerCase().includes(searchTerm.toLowerCase()) || template.subject.toLowerCase().includes(searchTerm.toLowerCase()));

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Template saved:", formData);
		setIsModalOpen(false);
		setEditingTemplate(null);
		setFormData({ name: "", subject: "", type: "welcome", status: "active" });
	};

	const handleEdit = (template) => {
		setEditingTemplate(template);
		setFormData({
			name: template.name,
			subject: template.subject,
			type: template.type,
			status: template.status,
		});
		setIsModalOpen(true);
	};

	const typeOptions = [
		{ value: "welcome", label: "Welcome" },
		{ value: "security", label: "Security" },
		{ value: "notification", label: "Notification" },
		{ value: "marketing", label: "Marketing" },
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
					<h1 className="text-2xl font-bold text-gray-900">Email Templates</h1>
					<p className="mt-1 text-sm text-gray-500">Manage email templates for automated communications</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Template
				</Button>
			</div>

			{/* Search */}
			<Card>
				<Card.Content>
					<div className="flex items-center space-x-4">
						<div className="flex-1 max-w-md">
							<Input placeholder="Search templates..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
						</div>
					</div>
				</Card.Content>
			</Card>

			{/* Templates Table */}
			<Card>
				<Card.Content className="p-0">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>Template Name</Table.Head>
								<Table.Head>Subject</Table.Head>
								<Table.Head>Type</Table.Head>
								<Table.Head>Status</Table.Head>
								<Table.Head>Last Used</Table.Head>
								<Table.Head className="text-right">Actions</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{filteredTemplates.map((template) => (
								<Table.Row key={template.id}>
									<Table.Cell>
										<div className="flex items-center">
											<FileText className="h-5 w-5 text-gray-400 mr-3" />
											<span className="font-medium">{template.name}</span>
										</div>
									</Table.Cell>
									<Table.Cell>{template.subject}</Table.Cell>
									<Table.Cell>
										<Badge variant="info">{template.type}</Badge>
									</Table.Cell>
									<Table.Cell>
										<Badge variant={template.status === "active" ? "success" : "danger"}>{template.status}</Badge>
									</Table.Cell>
									<Table.Cell>{template.lastUsed}</Table.Cell>
									<Table.CellActions>
										<Button variant="ghost" size="sm">
											<Eye className="h-4 w-4" />
										</Button>
										<Button variant="ghost" size="sm" onClick={() => handleEdit(template)}>
											<Edit className="h-4 w-4" />
										</Button>
										<Button variant="ghost" size="sm">
											<Copy className="h-4 w-4" />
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

			{/* Add/Edit Template Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingTemplate(null);
					setFormData({ name: "", subject: "", type: "welcome", status: "active" });
				}}
				title={editingTemplate ? "Edit Template" : "Add New Template"}
				size="lg"
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Template Name" placeholder="Welcome Email" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

					<Input label="Subject" placeholder="Welcome to our service!" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required />

					<Select label="Type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} options={typeOptions} />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingTemplate(null);
								setFormData({ name: "", subject: "", type: "welcome", status: "active" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingTemplate ? "Update Template" : "Add Template"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default EmailTemplates;
