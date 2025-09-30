import React from "react";
import { Server, Database, Cpu, HardDrive, Wifi, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

const ServerStatus = () => {
	const serverMetrics = [
		{
			name: "CPU Usage",
			value: "45%",
			status: "good",
			icon: Cpu,
			color: "text-green-600",
			bgColor: "bg-green-100",
		},
		{
			name: "Memory Usage",
			value: "2.1GB / 8GB",
			status: "good",
			icon: Database,
			color: "text-blue-600",
			bgColor: "bg-blue-100",
		},
		{
			name: "Disk Usage",
			value: "156GB / 500GB",
			status: "warning",
			icon: HardDrive,
			color: "text-yellow-600",
			bgColor: "bg-yellow-100",
		},
		{
			name: "Network I/O",
			value: "125 MB/s",
			status: "good",
			icon: Wifi,
			color: "text-purple-600",
			bgColor: "bg-purple-100",
		},
	];

	const services = [
		{
			name: "Email Server",
			status: "running",
			uptime: "15 days, 3 hours",
			port: "25, 587, 465",
		},
		{
			name: "Web Server",
			status: "running",
			uptime: "15 days, 3 hours",
			port: "80, 443",
		},
		{
			name: "Database",
			status: "running",
			uptime: "15 days, 3 hours",
			port: "3306",
		},
		{
			name: "DNS Server",
			status: "running",
			uptime: "15 days, 3 hours",
			port: "53",
		},
		{
			name: "Backup Service",
			status: "stopped",
			uptime: "0 days, 0 hours",
			port: "N/A",
		},
	];

	const recentAlerts = [
		{
			id: 1,
			message: "High disk usage detected",
			severity: "warning",
			timestamp: "2024-01-20 14:30:00",
		},
		{
			id: 2,
			message: "Backup service stopped unexpectedly",
			severity: "error",
			timestamp: "2024-01-20 12:15:00",
		},
		{
			id: 3,
			message: "SSL certificate expires in 30 days",
			severity: "info",
			timestamp: "2024-01-20 10:00:00",
		},
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div>
				<h1 className="text-2xl font-bold text-gray-900">Server Status</h1>
				<p className="mt-1 text-sm text-gray-500">Monitor server performance and service status</p>
			</div>

			{/* Server Metrics */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{serverMetrics.map((metric) => (
					<Card key={metric.name}>
						<Card.Content>
							<div className="flex items-center">
								<div className={`flex-shrink-0 p-3 rounded-md ${metric.bgColor}`}>
									<metric.icon className={`h-6 w-6 ${metric.color}`} />
								</div>
								<div className="ml-4">
									<p className="text-sm font-medium text-gray-500">{metric.name}</p>
									<p className="text-2xl font-semibold text-gray-900">{metric.value}</p>
									<Badge variant={metric.status === "good" ? "success" : "warning"}>{metric.status}</Badge>
								</div>
							</div>
						</Card.Content>
					</Card>
				))}
			</div>

			{/* Services Status */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Server className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Services Status</Card.Title>
					</div>
				</Card.Header>
				<Card.Content>
					<div className="space-y-4">
						{services.map((service) => (
							<div key={service.name} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
								<div className="flex items-center">
									<div className="flex-shrink-0">{service.status === "running" ? <CheckCircle className="h-5 w-5 text-green-500" /> : <AlertTriangle className="h-5 w-5 text-red-500" />}</div>
									<div className="ml-4">
										<h3 className="text-sm font-medium text-gray-900">{service.name}</h3>
										<p className="text-sm text-gray-500">Ports: {service.port}</p>
									</div>
								</div>
								<div className="text-right">
									<Badge variant={service.status === "running" ? "success" : "danger"}>{service.status}</Badge>
									<p className="text-xs text-gray-500 mt-1">Uptime: {service.uptime}</p>
								</div>
							</div>
						))}
					</div>
				</Card.Content>
			</Card>

			{/* Recent Alerts */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<AlertTriangle className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Recent Alerts</Card.Title>
					</div>
				</Card.Header>
				<Card.Content>
					<div className="space-y-3">
						{recentAlerts.map((alert) => (
							<div key={alert.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
								<div className="flex items-center">
									<div className="flex-shrink-0">
										{alert.severity === "error" ? <AlertTriangle className="h-4 w-4 text-red-500" /> : alert.severity === "warning" ? <AlertTriangle className="h-4 w-4 text-yellow-500" /> : <Clock className="h-4 w-4 text-blue-500" />}
									</div>
									<div className="ml-3">
										<p className="text-sm font-medium text-gray-900">{alert.message}</p>
										<p className="text-xs text-gray-500">{alert.timestamp}</p>
									</div>
								</div>
								<Badge variant={alert.severity === "error" ? "danger" : alert.severity === "warning" ? "warning" : "info"}>{alert.severity}</Badge>
							</div>
						))}
					</div>
				</Card.Content>
			</Card>
		</div>
	);
};

export default ServerStatus;
