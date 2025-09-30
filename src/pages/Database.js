import React, { useState } from "react";
import { Database, HardDrive, Cpu, Activity, AlertTriangle, CheckCircle, Clock, RefreshCw } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Badge from "../components/ui/Badge";

const DatabasePage = () => {
	const [isRefreshing, setIsRefreshing] = useState(false);

	const databaseStats = [
		{
			name: "MySQL Primary",
			status: "running",
			connections: 45,
			queriesPerSecond: 1250,
			uptime: "15 days, 3 hours",
			version: "8.0.35",
			size: "2.3 GB",
			lastBackup: "2024-01-20 02:00:00",
		},
		{
			name: "MySQL Replica",
			status: "running",
			connections: 23,
			queriesPerSecond: 890,
			uptime: "15 days, 3 hours",
			version: "8.0.35",
			size: "2.3 GB",
			lastBackup: "2024-01-20 02:00:00",
		},
		{
			name: "Redis Cache",
			status: "running",
			connections: 12,
			queriesPerSecond: 3400,
			uptime: "15 days, 3 hours",
			version: "7.0.12",
			size: "156 MB",
			lastBackup: "2024-01-20 01:30:00",
		},
	];

	const tables = [
		{
			name: "users",
			rows: 15420,
			size: "2.1 MB",
			engine: "InnoDB",
			lastUpdate: "2024-01-20 14:30:00",
		},
		{
			name: "emails",
			rows: 89234,
			size: "45.2 MB",
			engine: "InnoDB",
			lastUpdate: "2024-01-20 14:25:00",
		},
		{
			name: "logs",
			rows: 234567,
			size: "123.8 MB",
			engine: "InnoDB",
			lastUpdate: "2024-01-20 14:20:00",
		},
		{
			name: "sessions",
			rows: 1234,
			size: "0.8 MB",
			engine: "InnoDB",
			lastUpdate: "2024-01-20 14:15:00",
		},
	];

	const slowQueries = [
		{
			id: 1,
			query: "SELECT * FROM emails WHERE status = 'pending'",
			duration: "2.45s",
			rows: 1250,
			timestamp: "2024-01-20 14:30:00",
		},
		{
			id: 2,
			query: "UPDATE users SET last_login = NOW() WHERE id = ?",
			duration: "1.89s",
			rows: 1,
			timestamp: "2024-01-20 14:25:00",
		},
		{
			id: 3,
			query: "SELECT COUNT(*) FROM logs WHERE created_at > ?",
			duration: "1.23s",
			rows: 1,
			timestamp: "2024-01-20 14:20:00",
		},
	];

	const handleRefresh = () => {
		setIsRefreshing(true);
		setTimeout(() => {
			setIsRefreshing(false);
		}, 2000);
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Database Management</h1>
					<p className="mt-1 text-sm text-gray-500">Monitor database performance and manage connections</p>
				</div>
				<Button onClick={handleRefresh} disabled={isRefreshing}>
					<RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
					Refresh
				</Button>
			</div>

			{/* Database Overview */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Database className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Total Connections</p>
								<p className="text-2xl font-semibold text-gray-900">80</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Activity className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Queries/sec</p>
								<p className="text-2xl font-semibold text-gray-900">5,540</p>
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
								<p className="text-2xl font-semibold text-gray-900">4.8 GB</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Cpu className="h-8 w-8 text-orange-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">CPU Usage</p>
								<p className="text-2xl font-semibold text-gray-900">23%</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Database Instances */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Database className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Database Instances</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Instance</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Connections</Table.Head>
									<Table.Head>QPS</Table.Head>
									<Table.Head>Uptime</Table.Head>
									<Table.Head>Version</Table.Head>
									<Table.Head>Size</Table.Head>
									<Table.Head>Last Backup</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{databaseStats.map((db, index) => (
									<Table.Row key={index}>
										<Table.Cell>
											<div className="flex items-center">
												<Database className="h-5 w-5 text-gray-400 mr-3" />
												<span className="font-medium">{db.name}</span>
											</div>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												{db.status === "running" ? <CheckCircle className="h-4 w-4 text-green-500 mr-2" /> : <AlertTriangle className="h-4 w-4 text-red-500 mr-2" />}
												<Badge variant={db.status === "running" ? "success" : "danger"}>{db.status}</Badge>
											</div>
										</Table.Cell>
										<Table.Cell>{db.connections}</Table.Cell>
										<Table.Cell>{db.queriesPerSecond.toLocaleString()}</Table.Cell>
										<Table.Cell>{db.uptime}</Table.Cell>
										<Table.Cell>{db.version}</Table.Cell>
										<Table.Cell>{db.size}</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{db.lastBackup}
											</div>
										</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
					</div>
				</Card.Content>
			</Card>

			{/* Database Tables */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<HardDrive className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Database Tables</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Table Name</Table.Head>
									<Table.Head>Rows</Table.Head>
									<Table.Head>Size</Table.Head>
									<Table.Head>Engine</Table.Head>
									<Table.Head>Last Update</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{tables.map((table, index) => (
									<Table.Row key={index}>
										<Table.Cell>
											<div className="flex items-center">
												<HardDrive className="h-4 w-4 text-gray-400 mr-2" />
												<span className="font-medium">{table.name}</span>
											</div>
										</Table.Cell>
										<Table.Cell>{table.rows.toLocaleString()}</Table.Cell>
										<Table.Cell>{table.size}</Table.Cell>
										<Table.Cell>
											<Badge variant="info">{table.engine}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{table.lastUpdate}
											</div>
										</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
					</div>
				</Card.Content>
			</Card>

			{/* Slow Queries */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<AlertTriangle className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Slow Queries</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Query</Table.Head>
									<Table.Head>Duration</Table.Head>
									<Table.Head>Rows</Table.Head>
									<Table.Head>Timestamp</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{slowQueries.map((query) => (
									<Table.Row key={query.id}>
										<Table.Cell>
											<div className="max-w-xs truncate font-mono text-sm" title={query.query}>
												{query.query}
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant="warning">{query.duration}</Badge>
										</Table.Cell>
										<Table.Cell>{query.rows}</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{query.timestamp}
											</div>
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

export default DatabasePage;
