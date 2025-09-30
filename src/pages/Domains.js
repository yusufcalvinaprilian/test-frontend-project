import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Plus, Edit, Trash2, Globe } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const Domains = () => {
	const { state, actions } = useApp();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingDomain, setEditingDomain] = useState(null);
	const [formData, setFormData] = useState({
		name: "",
		status: "active",
		quota: "10GB",
	});

	const handleSubmit = (e) => {
		e.preventDefault();

		if (editingDomain) {
			actions.updateDomain({ ...editingDomain, ...formData });
		} else {
			actions.addDomain({
				...formData,
				createdAt: new Date().toISOString().split("T")[0],
				mailboxes: 0,
			});
		}

		setIsModalOpen(false);
		setEditingDomain(null);
		setFormData({ name: "", status: "active", quota: "10GB" });
	};

	const handleEdit = (domain) => {
		setEditingDomain(domain);
		setFormData({
			name: domain.name,
			status: domain.status,
			quota: domain.quota,
		});
		setIsModalOpen(true);
	};

	const handleDelete = (id) => {
		if (window.confirm("Are you sure you want to delete this domain?")) {
			actions.deleteDomain(id);
		}
	};

	const statusOptions = [
		{ value: "active", label: "Active" },
		{ value: "inactive", label: "Inactive" },
	];

	const quotaOptions = [
		{ value: "5GB", label: "5GB" },
		{ value: "10GB", label: "10GB" },
		{ value: "25GB", label: "25GB" },
		{ value: "50GB", label: "50GB" },
		{ value: "100GB", label: "100GB" },
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Domains</h1>
					<p className="mt-1 text-sm text-gray-500">Manage your email domains and their settings</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Domain
				</Button>
			</div>

			{/* Domains Table */}
			<Card>
				<Card.Content className="p-0">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>Domain Name</Table.Head>
								<Table.Head>Status</Table.Head>
								<Table.Head>Mailboxes</Table.Head>
								<Table.Head>Quota</Table.Head>
								<Table.Head>Created</Table.Head>
								<Table.Head className="text-right">Actions</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{state.domains.map((domain) => (
								<Table.Row key={domain.id}>
									<Table.Cell>
										<div className="flex items-center">
											<Globe className="h-5 w-5 text-gray-400 mr-3" />
											<span className="font-medium">{domain.name}</span>
										</div>
									</Table.Cell>
									<Table.Cell>
										<Badge variant={domain.status === "active" ? "success" : "danger"}>{domain.status}</Badge>
									</Table.Cell>
									<Table.Cell>{domain.mailboxes}</Table.Cell>
									<Table.Cell>{domain.quota}</Table.Cell>
									<Table.Cell>{domain.createdAt}</Table.Cell>
									<Table.CellActions>
										<Button variant="ghost" size="sm" onClick={() => handleEdit(domain)}>
											<Edit className="h-4 w-4" />
										</Button>
										<Button variant="ghost" size="sm" onClick={() => handleDelete(domain.id)}>
											<Trash2 className="h-4 w-4" />
										</Button>
									</Table.CellActions>
								</Table.Row>
							))}
						</Table.Body>
					</Table>
				</Card.Content>
			</Card>

			{/* Add/Edit Domain Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingDomain(null);
					setFormData({ name: "", status: "active", quota: "10GB" });
				}}
				title={editingDomain ? "Edit Domain" : "Add New Domain"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Domain Name" placeholder="example.com" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<Select label="Quota" value={formData.quota} onChange={(e) => setFormData({ ...formData, quota: e.target.value })} options={quotaOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingDomain(null);
								setFormData({ name: "", status: "active", quota: "10GB" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingDomain ? "Update Domain" : "Add Domain"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default Domains;

