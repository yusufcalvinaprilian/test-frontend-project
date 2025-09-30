import React, { useState } from "react";
import { Search, Filter, Download, FileText, AlertTriangle, Info, Bug, Shield } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const SystemLogs = () => {
	const [searchTerm, setSearchTerm] = useState("");
	const [levelFilter, setLevelFilter] = useState("all");
	const [sourceFilter, setSourceFilter] = useState("all");

	const logs = [
		{
			id: 1,
			level: "error",
			message: "Database connection failed",
			source: "database",
			timestamp: "2024-01-20 14:30:00",
			details: "Connection timeout after 30 seconds",
		},
		{
			id: 2,
			level: "warning",
			message: "High memory usage detected",
			source: "system",
			timestamp: "2024-01-20 14:25:00",
			details: "Memory usage: 85%",
		},
		{
			id: 3,
			level: "info",
			message: "User login successful",
			source: "auth",
			timestamp: "2024-01-20 14:20:00",
			details: "User: john@example.com",
		},
		{
			id: 4,
			level: "debug",
			message: "Email sent successfully",
			source: "email",
			timestamp: "2024-01-20 14:15:00",
			details: "To: user@example.com, Subject: Welcome",
		},
		{
			id: 5,
			level: "error",
			message: "SSL certificate expired",
			source: "security",
			timestamp: "2024-01-20 14:10:00",
			details: "Certificate for example.com expired",
		},
		{
			id: 6,
			level: "info",
			message: "Backup completed",
			source: "backup",
			timestamp: "2024-01-20 14:05:00",
			details: "Backup size: 2.3 GB",
		},
	];

	const filteredLogs = logs.filter((log) => {
		const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) || log.details.toLowerCase().includes(searchTerm.toLowerCase());

		const matchesLevel = levelFilter === "all" || log.level === levelFilter;
		const matchesSource = sourceFilter === "all" || log.source === sourceFilter;

		return matchesSearch && matchesLevel && matchesSource;
	});

	const levelOptions = [
		{ value: "all", label: "All Levels" },
		{ value: "error", label: "Error" },
		{ value: "warning", label: "Warning" },
		{ value: "info", label: "Info" },
		{ value: "debug", label: "Debug" },
	];

	const sourceOptions = [
		{ value: "all", label: "All Sources" },
		{ value: "system", label: "System" },
		{ value: "database", label: "Database" },
		{ value: "auth", label: "Authentication" },
		{ value: "email", label: "Email" },
		{ value: "security", label: "Security" },
		{ value: "backup", label: "Backup" },
	];

	const getLevelIcon = (level) => {
		switch (level) {
			case "error":
				return <AlertTriangle className="h-4 w-4 text-red-500" />;
			case "warning":
				return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
			case "info":
				return <Info className="h-4 w-4 text-blue-500" />;
			case "debug":
				return <Bug className="h-4 w-4 text-gray-500" />;
			default:
				return <FileText className="h-4 w-4 text-gray-500" />;
		}
	};

	const getLevelVariant = (level) => {
		switch (level) {
			case "error":
				return "danger";
			case "warning":
				return "warning";
			case "info":
				return "info";
			case "debug":
				return "default";
			default:
				return "default";
		}
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">System Logs</h1>
					<p className="mt-1 text-sm text-gray-500">Monitor system logs and debug information</p>
				</div>
				<Button variant="outline">
					<Download className="h-4 w-4 mr-2" />
					Export Logs
				</Button>
			</div>

			{/* Filters */}
			<Card>
				<Card.Content>
					<div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
						<div className="flex-1 max-w-md">
							<div className="relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
								<Input placeholder="Search logs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
							</div>
						</div>
						<div className="w-full sm:w-48">
							<Select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} options={levelOptions} />
						</div>
						<div className="w-full sm:w-48">
							<Select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} options={sourceOptions} />
						</div>
						<Button variant="outline">
							<Filter className="h-4 w-4 mr-2" />
							More Filters
						</Button>
					</div>
				</Card.Content>
			</Card>

			{/* Log Summary */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<AlertTriangle className="h-8 w-8 text-red-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Errors</p>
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
								<p className="text-sm font-medium text-gray-500">Warnings</p>
								<p className="text-2xl font-semibold text-gray-900">8</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Info className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Info</p>
								<p className="text-2xl font-semibold text-gray-900">156</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<FileText className="h-8 w-8 text-gray-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Total Logs</p>
								<p className="text-2xl font-semibold text-gray-900">1,234</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Logs Table */}
			<Card>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Level</Table.Head>
									<Table.Head>Message</Table.Head>
									<Table.Head>Source</Table.Head>
									<Table.Head>Details</Table.Head>
									<Table.Head>Timestamp</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{filteredLogs.map((log) => (
									<Table.Row key={log.id}>
										<Table.Cell>
											<div className="flex items-center">
												{getLevelIcon(log.level)}
												<Badge variant={getLevelVariant(log.level)} className="ml-2">
													{log.level}
												</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>
											<span className="font-medium">{log.message}</span>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Shield className="h-4 w-4 text-gray-400 mr-2" />
												<Badge variant="info">{log.source}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="max-w-xs truncate text-sm text-gray-600" title={log.details}>
												{log.details}
											</div>
										</Table.Cell>
										<Table.Cell>
											<span className="text-sm">{log.timestamp}</span>
										</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
					</div>
				</Card.Content>
			</Card>
		</div>
	);
};

export default SystemLogs;
