import React, { useState } from "react";
import { Plus, Edit, Trash2, Key, AlertTriangle, CheckCircle, Clock, Download } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const SSLCertificates = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingCert, setEditingCert] = useState(null);
	const [formData, setFormData] = useState({
		domain: "",
		type: "wildcard",
		provider: "letsencrypt",
		status: "active",
	});

	const certificates = [
		{
			id: 1,
			domain: "example.com",
			type: "wildcard",
			provider: "Let's Encrypt",
			status: "active",
			expiresAt: "2024-04-15",
			daysLeft: 85,
			createdAt: "2024-01-15",
		},
		{
			id: 2,
			domain: "mail.example.com",
			type: "single",
			provider: "Let's Encrypt",
			status: "expiring",
			expiresAt: "2024-02-20",
			daysLeft: 30,
			createdAt: "2024-01-10",
		},
		{
			id: 3,
			domain: "api.example.com",
			type: "wildcard",
			provider: "Cloudflare",
			status: "expired",
			expiresAt: "2024-01-10",
			daysLeft: -5,
			createdAt: "2023-12-10",
		},
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Certificate saved:", formData);
		setIsModalOpen(false);
		setEditingCert(null);
		setFormData({ domain: "", type: "wildcard", provider: "letsencrypt", status: "active" });
	};

	const handleEdit = (cert) => {
		setEditingCert(cert);
		setFormData({
			domain: cert.domain,
			type: cert.type,
			provider: cert.provider.toLowerCase().replace(" ", ""),
			status: cert.status,
		});
		setIsModalOpen(true);
	};

	const getStatusVariant = (status, daysLeft) => {
		if (status === "expired" || daysLeft < 0) return "danger";
		if (status === "expiring" || daysLeft < 30) return "warning";
		return "success";
	};

	const getStatusIcon = (status, daysLeft) => {
		if (status === "expired" || daysLeft < 0) return AlertTriangle;
		if (status === "expiring" || daysLeft < 30) return Clock;
		return CheckCircle;
	};

	const typeOptions = [
		{ value: "single", label: "Single Domain" },
		{ value: "wildcard", label: "Wildcard" },
		{ value: "multi", label: "Multi-Domain" },
	];

	const providerOptions = [
		{ value: "letsencrypt", label: "Let's Encrypt" },
		{ value: "cloudflare", label: "Cloudflare" },
		{ value: "digicert", label: "DigiCert" },
		{ value: "comodo", label: "Comodo" },
	];

	const statusOptions = [
		{ value: "active", label: "Active" },
		{ value: "expiring", label: "Expiring" },
		{ value: "expired", label: "Expired" },
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">SSL Certificates</h1>
					<p className="mt-1 text-sm text-gray-500">Manage SSL certificates and security settings</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Certificate
				</Button>
			</div>

			{/* Certificates Table */}
			<Card>
				<Card.Content className="p-0">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>Domain</Table.Head>
								<Table.Head>Type</Table.Head>
								<Table.Head>Provider</Table.Head>
								<Table.Head>Status</Table.Head>
								<Table.Head>Expires</Table.Head>
								<Table.Head>Days Left</Table.Head>
								<Table.Head className="text-right">Actions</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{certificates.map((cert) => {
								const StatusIcon = getStatusIcon(cert.status, cert.daysLeft);
								return (
									<Table.Row key={cert.id}>
										<Table.Cell>
											<div className="flex items-center">
												<Key className="h-5 w-5 text-gray-400 mr-3" />
												<span className="font-medium">{cert.domain}</span>
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant="info">{cert.type}</Badge>
										</Table.Cell>
										<Table.Cell>{cert.provider}</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<StatusIcon className="h-4 w-4 mr-2" />
												<Badge variant={getStatusVariant(cert.status, cert.daysLeft)}>{cert.status}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>{cert.expiresAt}</Table.Cell>
										<Table.Cell>
											<span className={cert.daysLeft < 0 ? "text-red-600" : cert.daysLeft < 30 ? "text-yellow-600" : "text-green-600"}>{cert.daysLeft < 0 ? `${Math.abs(cert.daysLeft)} days ago` : `${cert.daysLeft} days`}</span>
										</Table.Cell>
										<Table.CellActions>
											<Button variant="ghost" size="sm">
												<Download className="h-4 w-4" />
											</Button>
											<Button variant="ghost" size="sm" onClick={() => handleEdit(cert)}>
												<Edit className="h-4 w-4" />
											</Button>
											<Button variant="ghost" size="sm">
												<Trash2 className="h-4 w-4" />
											</Button>
										</Table.CellActions>
									</Table.Row>
								);
							})}
						</Table.Body>
					</Table>
				</Card.Content>
			</Card>

			{/* Certificate Summary */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<CheckCircle className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Active</p>
								<p className="text-2xl font-semibold text-gray-900">1</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Clock className="h-8 w-8 text-yellow-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Expiring Soon</p>
								<p className="text-2xl font-semibold text-gray-900">1</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<AlertTriangle className="h-8 w-8 text-red-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Expired</p>
								<p className="text-2xl font-semibold text-gray-900">1</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Key className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Total</p>
								<p className="text-2xl font-semibold text-gray-900">3</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Add/Edit Certificate Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingCert(null);
					setFormData({ domain: "", type: "wildcard", provider: "letsencrypt", status: "active" });
				}}
				title={editingCert ? "Edit Certificate" : "Add New Certificate"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Domain" placeholder="example.com" value={formData.domain} onChange={(e) => setFormData({ ...formData, domain: e.target.value })} required />

					<Select label="Certificate Type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} options={typeOptions} />

					<Select label="Provider" value={formData.provider} onChange={(e) => setFormData({ ...formData, provider: e.target.value })} options={providerOptions} />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingCert(null);
								setFormData({ domain: "", type: "wildcard", provider: "letsencrypt", status: "active" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingCert ? "Update Certificate" : "Add Certificate"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default SSLCertificates;
