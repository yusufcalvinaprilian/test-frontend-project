import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Plus, Edit, Trash2, Mail, Search } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const Mailboxes = () => {
	const { state, actions } = useApp();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingMailbox, setEditingMailbox] = useState(null);
	const [searchTerm, setSearchTerm] = useState("");
	const [formData, setFormData] = useState({
		email: "",
		domain: "",
		status: "active",
		quota: "1GB",
	});

	const handleSubmit = (e) => {
		e.preventDefault();

		if (editingMailbox) {
			actions.updateMailbox({ ...editingMailbox, ...formData });
		} else {
			actions.addMailbox({
				...formData,
				createdAt: new Date().toISOString().split("T")[0],
				used: "0GB",
			});
		}

		setIsModalOpen(false);
		setEditingMailbox(null);
		setFormData({ email: "", domain: "", status: "active", quota: "1GB" });
	};

	const handleEdit = (mailbox) => {
		setEditingMailbox(mailbox);
		setFormData({
			email: mailbox.email,
			domain: mailbox.domain,
			status: mailbox.status,
			quota: mailbox.quota,
		});
		setIsModalOpen(true);
	};

	const handleDelete = (id) => {
		if (window.confirm("Are you sure you want to delete this mailbox?")) {
			actions.deleteMailbox(id);
		}
	};

	const filteredMailboxes = state.mailboxes.filter((mailbox) => mailbox.email.toLowerCase().includes(searchTerm.toLowerCase()) || mailbox.domain.toLowerCase().includes(searchTerm.toLowerCase()));

	const statusOptions = [
		{ value: "active", label: "Active" },
		{ value: "inactive", label: "Inactive" },
	];

	const quotaOptions = [
		{ value: "500MB", label: "500MB" },
		{ value: "1GB", label: "1GB" },
		{ value: "2GB", label: "2GB" },
		{ value: "5GB", label: "5GB" },
		{ value: "10GB", label: "10GB" },
	];

	const domainOptions = state.domains.map((domain) => ({
		value: domain.name,
		label: domain.name,
	}));

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Mailboxes</h1>
					<p className="mt-1 text-sm text-gray-500">Manage email accounts and their settings</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Mailbox
				</Button>
			</div>

			{/* Search and Filters */}
			<Card>
				<Card.Content>
					<div className="flex items-center space-x-4">
						<div className="flex-1 max-w-md">
							<div className="relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
								<Input placeholder="Search mailboxes..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
							</div>
						</div>
					</div>
				</Card.Content>
			</Card>

			{/* Mailboxes Table */}
			<Card>
				<Card.Content className="p-0">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>Email Address</Table.Head>
								<Table.Head>Domain</Table.Head>
								<Table.Head>Status</Table.Head>
								<Table.Head>Storage Used</Table.Head>
								<Table.Head>Quota</Table.Head>
								<Table.Head>Created</Table.Head>
								<Table.Head className="text-right">Actions</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{filteredMailboxes.map((mailbox) => (
								<Table.Row key={mailbox.id}>
									<Table.Cell>
										<div className="flex items-center">
											<Mail className="h-5 w-5 text-gray-400 mr-3" />
											<span className="font-medium">{mailbox.email}</span>
										</div>
									</Table.Cell>
									<Table.Cell>{mailbox.domain}</Table.Cell>
									<Table.Cell>
										<Badge variant={mailbox.status === "active" ? "success" : "danger"}>{mailbox.status}</Badge>
									</Table.Cell>
									<Table.Cell>
										<div className="flex items-center">
											<div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
												<div
													className="bg-primary-600 h-2 rounded-full"
													style={{
														width: `${(parseFloat(mailbox.used) / parseFloat(mailbox.quota)) * 100}%`,
													}}
												></div>
											</div>
											<span className="text-sm text-gray-600">{mailbox.used}</span>
										</div>
									</Table.Cell>
									<Table.Cell>{mailbox.quota}</Table.Cell>
									<Table.Cell>{mailbox.createdAt}</Table.Cell>
									<Table.CellActions>
										<Button variant="ghost" size="sm" onClick={() => handleEdit(mailbox)}>
											<Edit className="h-4 w-4" />
										</Button>
										<Button variant="ghost" size="sm" onClick={() => handleDelete(mailbox.id)}>
											<Trash2 className="h-4 w-4" />
										</Button>
									</Table.CellActions>
								</Table.Row>
							))}
						</Table.Body>
					</Table>
				</Card.Content>
			</Card>

			{/* Add/Edit Mailbox Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingMailbox(null);
					setFormData({ email: "", domain: "", status: "active", quota: "1GB" });
				}}
				title={editingMailbox ? "Edit Mailbox" : "Add New Mailbox"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Email Address" placeholder="user@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />

					<Select label="Domain" value={formData.domain} onChange={(e) => setFormData({ ...formData, domain: e.target.value })} options={domainOptions} placeholder="Select a domain" required />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<Select label="Quota" value={formData.quota} onChange={(e) => setFormData({ ...formData, quota: e.target.value })} options={quotaOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingMailbox(null);
								setFormData({ email: "", domain: "", status: "active", quota: "1GB" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingMailbox ? "Update Mailbox" : "Add Mailbox"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default Mailboxes;

