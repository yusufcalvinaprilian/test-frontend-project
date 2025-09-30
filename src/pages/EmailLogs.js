import React, { useState } from "react";
import { Search, Filter, Download, Eye, Mail, Clock, CheckCircle, XCircle } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const EmailLogs = () => {
	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");

	const logs = [
		{
			id: 1,
			from: "noreply@example.com",
			to: "user@example.com",
			subject: "Welcome to our service",
			status: "delivered",
			timestamp: "2024-01-20 14:30:00",
			size: "2.1KB",
		},
		{
			id: 2,
			from: "admin@example.com",
			to: "support@example.com",
			subject: "System maintenance notice",
			status: "delivered",
			timestamp: "2024-01-20 12:15:00",
			size: "1.8KB",
		},
		{
			id: 3,
			from: "marketing@example.com",
			to: "user@example.com",
			subject: "Special offer",
			status: "bounced",
			timestamp: "2024-01-20 10:00:00",
			size: "3.2KB",
		},
		{
			id: 4,
			from: "system@example.com",
			to: "admin@example.com",
			subject: "Security alert",
			status: "pending",
			timestamp: "2024-01-20 09:45:00",
			size: "1.5KB",
		},
	];

	const filteredLogs = logs.filter((log) => {
		const matchesSearch = log.from.toLowerCase().includes(searchTerm.toLowerCase()) || log.to.toLowerCase().includes(searchTerm.toLowerCase()) || log.subject.toLowerCase().includes(searchTerm.toLowerCase());

		const matchesStatus = statusFilter === "all" || log.status === statusFilter;

		return matchesSearch && matchesStatus;
	});

	const statusOptions = [
		{ value: "all", label: "All Status" },
		{ value: "delivered", label: "Delivered" },
		{ value: "bounced", label: "Bounced" },
		{ value: "pending", label: "Pending" },
		{ value: "failed", label: "Failed" },
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Email Logs</h1>
					<p className="mt-1 text-sm text-gray-500">Monitor email delivery and system logs</p>
				</div>
				<Button variant="outline">
					<Download className="h-4 w-4 mr-2" />
					Export Logs
				</Button>
			</div>

			{/* Filters */}
			<Card>
				<Card.Content>
					<div className="flex items-center space-x-4">
						<div className="flex-1 max-w-md">
							<div className="relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
								<Input placeholder="Search logs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
							</div>
						</div>
						<div className="w-48">
							<Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} options={statusOptions} />
						</div>
						<Button variant="outline">
							<Filter className="h-4 w-4 mr-2" />
							More Filters
						</Button>
					</div>
				</Card.Content>
			</Card>

			{/* Logs Table */}
			<Card>
				<Card.Content className="p-0">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>From</Table.Head>
								<Table.Head>To</Table.Head>
								<Table.Head>Subject</Table.Head>
								<Table.Head>Status</Table.Head>
								<Table.Head>Size</Table.Head>
								<Table.Head>Timestamp</Table.Head>
								<Table.Head className="text-right">Actions</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{filteredLogs.map((log) => (
								<Table.Row key={log.id}>
									<Table.Cell>
										<div className="flex items-center">
											<Mail className="h-4 w-4 text-gray-400 mr-2" />
											<span className="font-medium">{log.from}</span>
										</div>
									</Table.Cell>
									<Table.Cell>{log.to}</Table.Cell>
									<Table.Cell>
										<div className="max-w-xs truncate" title={log.subject}>
											{log.subject}
										</div>
									</Table.Cell>
									<Table.Cell>
										<Badge variant={log.status === "delivered" ? "success" : log.status === "bounced" ? "danger" : log.status === "pending" ? "warning" : "danger"}>{log.status}</Badge>
									</Table.Cell>
									<Table.Cell>{log.size}</Table.Cell>
									<Table.Cell>
										<div className="flex items-center">
											<Clock className="h-4 w-4 text-gray-400 mr-2" />
											{log.timestamp}
										</div>
									</Table.Cell>
									<Table.CellActions>
										<Button variant="ghost" size="sm">
											<Eye className="h-4 w-4" />
										</Button>
									</Table.CellActions>
								</Table.Row>
							))}
						</Table.Body>
					</Table>
				</Card.Content>
			</Card>

			{/* Summary Stats */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<CheckCircle className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Delivered</p>
								<p className="text-2xl font-semibold text-gray-900">1,234</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<XCircle className="h-8 w-8 text-red-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Bounced</p>
								<p className="text-2xl font-semibold text-gray-900">23</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Clock className="h-8 w-8 text-yellow-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Pending</p>
								<p className="text-2xl font-semibold text-gray-900">5</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Mail className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Total</p>
								<p className="text-2xl font-semibold text-gray-900">1,262</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>
		</div>
	);
};

export default EmailLogs;
