import React, { useState } from "react";
import { Plus, Edit, Trash2, Shield, AlertTriangle, CheckCircle, Lock, Unlock, Eye } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const Firewall = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingRule, setEditingRule] = useState(null);
	const [formData, setFormData] = useState({
		name: "",
		action: "allow",
		protocol: "tcp",
		port: "",
		source: "",
		status: "active",
	});

	const rules = [
		{
			id: 1,
			name: "Allow SSH",
			action: "allow",
			protocol: "tcp",
			port: "22",
			source: "192.168.1.0/24",
			status: "active",
			createdAt: "2024-01-15",
			lastHit: "2024-01-20 14:30:00",
		},
		{
			id: 2,
			name: "Allow HTTP",
			action: "allow",
			protocol: "tcp",
			port: "80",
			source: "0.0.0.0/0",
			status: "active",
			createdAt: "2024-01-15",
			lastHit: "2024-01-20 14:25:00",
		},
		{
			id: 3,
			name: "Allow HTTPS",
			action: "allow",
			protocol: "tcp",
			port: "443",
			source: "0.0.0.0/0",
			status: "active",
			createdAt: "2024-01-15",
			lastHit: "2024-01-20 14:20:00",
		},
		{
			id: 4,
			name: "Block Malicious IP",
			action: "deny",
			protocol: "all",
			port: "all",
			source: "192.168.1.100",
			status: "active",
			createdAt: "2024-01-18",
			lastHit: "2024-01-20 10:15:00",
		},
		{
			id: 5,
			name: "Allow SMTP",
			action: "allow",
			protocol: "tcp",
			port: "25",
			source: "192.168.1.0/24",
			status: "inactive",
			createdAt: "2024-01-10",
			lastHit: "2024-01-19 16:45:00",
		},
	];

	const threats = [
		{
			id: 1,
			ip: "192.168.1.100",
			threat: "Port Scan",
			severity: "high",
			blocked: true,
			firstSeen: "2024-01-20 14:30:00",
			lastSeen: "2024-01-20 14:35:00",
			count: 15,
		},
		{
			id: 2,
			ip: "10.0.0.50",
			threat: "Brute Force",
			severity: "medium",
			blocked: true,
			firstSeen: "2024-01-20 12:15:00",
			lastSeen: "2024-01-20 12:20:00",
			count: 8,
		},
		{
			id: 3,
			ip: "172.16.0.25",
			threat: "DDoS Attempt",
			severity: "critical",
			blocked: true,
			firstSeen: "2024-01-20 10:00:00",
			lastSeen: "2024-01-20 10:05:00",
			count: 1250,
		},
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Firewall rule saved:", formData);
		setIsModalOpen(false);
		setEditingRule(null);
		setFormData({ name: "", action: "allow", protocol: "tcp", port: "", source: "", status: "active" });
	};

	const handleEdit = (rule) => {
		setEditingRule(rule);
		setFormData({
			name: rule.name,
			action: rule.action,
			protocol: rule.protocol,
			port: rule.port,
			source: rule.source,
			status: rule.status,
		});
		setIsModalOpen(true);
	};

	const actionOptions = [
		{ value: "allow", label: "Allow" },
		{ value: "deny", label: "Deny" },
		{ value: "reject", label: "Reject" },
	];

	const protocolOptions = [
		{ value: "tcp", label: "TCP" },
		{ value: "udp", label: "UDP" },
		{ value: "icmp", label: "ICMP" },
		{ value: "all", label: "All" },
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
					<h1 className="text-2xl font-bold text-gray-900">Firewall Management</h1>
					<p className="mt-1 text-sm text-gray-500">Configure firewall rules and monitor security threats</p>
				</div>
				<Button onClick={() => setIsModalOpen(true)}>
					<Plus className="h-4 w-4 mr-2" />
					Add Rule
				</Button>
			</div>

			{/* Firewall Status */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Shield className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Active Rules</p>
								<p className="text-2xl font-semibold text-gray-900">4</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<AlertTriangle className="h-8 w-8 text-red-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Blocked Today</p>
								<p className="text-2xl font-semibold text-gray-900">1,267</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Lock className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Threats Blocked</p>
								<p className="text-2xl font-semibold text-gray-900">23</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<CheckCircle className="h-8 w-8 text-purple-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Uptime</p>
								<p className="text-2xl font-semibold text-gray-900">99.9%</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Firewall Rules */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Shield className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Firewall Rules</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Rule Name</Table.Head>
									<Table.Head>Action</Table.Head>
									<Table.Head>Protocol</Table.Head>
									<Table.Head>Port</Table.Head>
									<Table.Head>Source</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Last Hit</Table.Head>
									<Table.Head className="text-right">Actions</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{rules.map((rule) => (
									<Table.Row key={rule.id}>
										<Table.Cell>
											<div className="flex items-center">
												<Shield className="h-5 w-5 text-gray-400 mr-3" />
												<span className="font-medium">{rule.name}</span>
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant={rule.action === "allow" ? "success" : "danger"}>{rule.action}</Badge>
										</Table.Cell>
										<Table.Cell>
											<Badge variant="info">{rule.protocol.toUpperCase()}</Badge>
										</Table.Cell>
										<Table.Cell>{rule.port}</Table.Cell>
										<Table.Cell>
											<span className="font-mono text-sm">{rule.source}</span>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												{rule.status === "active" ? <CheckCircle className="h-4 w-4 text-green-500 mr-2" /> : <AlertTriangle className="h-4 w-4 text-gray-400 mr-2" />}
												<Badge variant={rule.status === "active" ? "success" : "danger"}>{rule.status}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>{rule.lastHit}</Table.Cell>
										<Table.CellActions>
											<Button variant="ghost" size="sm">
												<Eye className="h-4 w-4" />
											</Button>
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

			{/* Security Threats */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<AlertTriangle className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Recent Security Threats</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>IP Address</Table.Head>
									<Table.Head>Threat Type</Table.Head>
									<Table.Head>Severity</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Count</Table.Head>
									<Table.Head>First Seen</Table.Head>
									<Table.Head>Last Seen</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{threats.map((threat) => (
									<Table.Row key={threat.id}>
										<Table.Cell>
											<span className="font-mono text-sm">{threat.ip}</span>
										</Table.Cell>
										<Table.Cell>{threat.threat}</Table.Cell>
										<Table.Cell>
											<Badge variant={threat.severity === "critical" ? "danger" : threat.severity === "high" ? "danger" : threat.severity === "medium" ? "warning" : "info"}>{threat.severity}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												{threat.blocked ? <Lock className="h-4 w-4 text-green-500 mr-2" /> : <Unlock className="h-4 w-4 text-red-500 mr-2" />}
												<Badge variant={threat.blocked ? "success" : "danger"}>{threat.blocked ? "Blocked" : "Active"}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>{threat.count}</Table.Cell>
										<Table.Cell>{threat.firstSeen}</Table.Cell>
										<Table.Cell>{threat.lastSeen}</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
					</div>
				</Card.Content>
			</Card>

			{/* Add/Edit Rule Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setEditingRule(null);
					setFormData({ name: "", action: "allow", protocol: "tcp", port: "", source: "", status: "active" });
				}}
				title={editingRule ? "Edit Firewall Rule" : "Add New Firewall Rule"}
			>
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Rule Name" placeholder="Allow SSH" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

					<Select label="Action" value={formData.action} onChange={(e) => setFormData({ ...formData, action: e.target.value })} options={actionOptions} />

					<Select label="Protocol" value={formData.protocol} onChange={(e) => setFormData({ ...formData, protocol: e.target.value })} options={protocolOptions} />

					<Input label="Port" placeholder="22" value={formData.port} onChange={(e) => setFormData({ ...formData, port: e.target.value })} />

					<Input label="Source IP/CIDR" placeholder="192.168.1.0/24" value={formData.source} onChange={(e) => setFormData({ ...formData, source: e.target.value })} />

					<Select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} options={statusOptions} />

					<div className="flex justify-end space-x-3 pt-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setIsModalOpen(false);
								setEditingRule(null);
								setFormData({ name: "", action: "allow", protocol: "tcp", port: "", source: "", status: "active" });
							}}
						>
							Cancel
						</Button>
						<Button type="submit">{editingRule ? "Update Rule" : "Add Rule"}</Button>
					</div>
				</form>
			</Modal>
		</div>
	);
};

export default Firewall;
