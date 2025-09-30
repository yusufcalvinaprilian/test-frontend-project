import React, { useState } from "react";
import { Plus, Download, Trash2, Database, Clock, CheckCircle, AlertTriangle, HardDrive, RefreshCw } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const Backups = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingBackup, setEditingBackup] = useState(null);
	const [formData, setFormData] = useState({
		name: "",
		type: "full",
		schedule: "daily",
		retention: "30",
	});

	const backups = [
		{
			id: 1,
			name: "Daily Database Backup",
			type: "full",
			schedule: "daily",
			status: "completed",
			size: "2.3 GB",
			createdAt: "2024-01-20 02:00:00",
			nextRun: "2024-01-21 02:00:00",
			retention: "30 days",
		},
		{
			id: 2,
			name: "Weekly Full Backup",
			type: "full",
			schedule: "weekly",
			status: "running",
			size: "4.1 GB",
			createdAt: "2024-01-19 03:00:00",
			nextRun: "2024-01-26 03:00:00",
			retention: "90 days",
		},
		{
			id: 3,
			name: "Email Archive Backup",
			type: "incremental",
			schedule: "daily",
			status: "failed",
			size: "1.2 GB",
			createdAt: "2024-01-20 01:30:00",
			nextRun: "2024-01-21 01:30:00",
			retention: "365 days",
		},
		{
			id: 4,
			name: "Configuration Backup",
			type: "full",
			schedule: "monthly",
			status: "completed",
			size: "45 MB",
			createdAt: "2024-01-01 00:00:00",
			nextRun: "2024-02-01 00:00:00",
			retention: "1 year",
		},
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Backup saved:", formData);
		setIsModalOpen(false);
		setEditingBackup(null);
		setFormData({ name: "", type: "full", schedule: "daily", retention: "30" });
	};

	const handleEdit = (backup) => {
		setEditingBackup(backup);
		setFormData({
			name: backup.name,
			type: backup.type,
			schedule: backup.schedule,
			retention: backup.retention.split(" ")[0],
		});
		setIsModalOpen(true);
	};

	const typeOptions = [
		{ value: "full", label: "Full Backup" },
		{ value: "incremental", label: "Incremental" },
		{ value: "differential", label: "Differential" },
	];

	const scheduleOptions = [
		{ value: "hourly", label: "Hourly" },
		{ value: "daily", label: "Daily" },
		{ value: "weekly", label: "Weekly" },
		{ value: "monthly", label: "Monthly" },
	];

	const retentionOptions = [
		{ value: "7", label: "7 days" },
		{ value: "30", label: "30 days" },
		{ value: "90", label: "90 days" },
		{ value: "365", label: "1 year" },
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Backup Management</h1>
					<p className="mt-1 text-sm text-gray-500">Manage system backups and recovery procedures</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Create Backup
				</Button>
			</div>

			{/* Backup Summary */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Database className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Total Backups</p>
								<p className="text-2xl font-semibold text-gray-900">24</p>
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
								<p className="text-2xl font-semibold text-gray-900">22</p>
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
								<p className="text-2xl font-semibold text-gray-900">2</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<HardDrive className="h-8 w-8 text-purple-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Total Size</p>
								<p className="text-2xl font-semibold text-gray-900">8.1 GB</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Backups Table */}
			<Card>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Backup Name</Table.Head>
									<Table.Head>Type</Table.Head>
									<Table.Head>Schedule</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Size</Table.Head>
									<Table.Head>Created</Table.Head>
									<Table.Head>Next Run</Table.Head>
									<Table.Head>Retention</Table.Head>
									<Table.Head className="text-right">Actions</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{backups.map((backup) => (
									<Table.Row key={backup.id}>
										<Table.Cell>
											<div className="flex items-center">
												<Database className="h-5 w-5 text-gray-400 mr-3" />
												<span className="font-medium">{backup.name}</span>
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant="info">{backup.type}</Badge>
										</Table.Cell>
										<Table.Cell>
											<Badge variant="default">{backup.schedule}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												{backup.status === "completed" ? (
													<CheckCircle className="h-4 w-4 text-green-500 mr-2" />
												) : backup.status === "running" ? (
													<RefreshCw className="h-4 w-4 text-blue-500 mr-2 animate-spin" />
												) : (
													<AlertTriangle className="h-4 w-4 text-red-500 mr-2" />
												)}
												<Badge variant={backup.status === "completed" ? "success" : backup.status === "running" ? "info" : "danger"}>{backup.status}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>{backup.size}</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{backup.createdAt}
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{backup.nextRun}
											</div>
										</Table.Cell>
										<Table.Cell>{backup.retention}</Table.Cell>
										<Table.CellActions>
											<Button variant="ghost" size="sm">
												<Download className="h-4 w-4" />
											</Button>
											<Button variant="ghost" size="sm" onClick={() => handleEdit(backup)}>
												<RefreshCw className="h-4 w-4" />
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

			{/* Create/Edit Backup Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingBackup(null);
					setFormData({ name: "", type: "full", schedule: "daily", retention: "30" });
				}}
				title={editingBackup ? "Edit Backup" : "Create New Backup"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Backup Name" placeholder="Daily Database Backup" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

					<Select label="Backup Type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} options={typeOptions} />

					<Select label="Schedule" value={formData.schedule} onChange={(e) => setFormData({ ...formData, schedule: e.target.value })} options={scheduleOptions} />

					<Select label="Retention Period" value={formData.retention} onChange={(e) => setFormData({ ...formData, retention: e.target.value })} options={retentionOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingBackup(null);
								setFormData({ name: "", type: "full", schedule: "daily", retention: "30" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingBackup ? "Update Backup" : "Create Backup"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default Backups;
