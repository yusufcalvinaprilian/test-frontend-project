import React from "react";
import { useApp } from "../context/AppContext";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Badge from "../components/ui/Badge";
import { Globe, Mail, Users, HardDrive, Activity, TrendingUp, AlertTriangle, CheckCircle, Clock, Server, Database, Bell } from "lucide-react";

const Dashboard = () => {
	const { state } = useApp();

	const stats = [
		{
			name: "Total Domains",
			value: state.domains.length,
			icon: Globe,
			color: "text-blue-600",
			bgColor: "bg-blue-100",
			change: "+12%",
			changeType: "positive",
		},
		{
			name: "Total Mailboxes",
			value: state.mailboxes.length,
			icon: Mail,
			color: "text-green-600",
			bgColor: "bg-green-100",
			change: "+8%",
			changeType: "positive",
		},
		{
			name: "Active Domains",
			value: state.domains.filter((d) => d.status === "active").length,
			icon: Users,
			color: "text-purple-600",
			bgColor: "bg-purple-100",
			change: "+5%",
			changeType: "positive",
		},
		{
			name: "Total Storage Used",
			value: "2.1GB",
			icon: HardDrive,
			color: "text-orange-600",
			bgColor: "bg-orange-100",
			change: "+15%",
			changeType: "warning",
		},
		{
			name: "System Health",
			value: "98.5%",
			icon: Activity,
			color: "text-green-600",
			bgColor: "bg-green-100",
			change: "+2%",
			changeType: "positive",
		},
		{
			name: "Active Users",
			value: "24",
			icon: Users,
			color: "text-indigo-600",
			bgColor: "bg-indigo-100",
			change: "+3",
			changeType: "positive",
		},
	];

	// System alerts data
	const systemAlerts = [
		{
			id: 1,
			type: "warning",
			message: "Disk usage is at 85%",
			time: "2 minutes ago",
			icon: AlertTriangle,
		},
		{
			id: 2,
			type: "info",
			message: "Backup completed successfully",
			time: "1 hour ago",
			icon: CheckCircle,
		},
		{
			id: 3,
			type: "error",
			message: "SSL certificate expires in 30 days",
			time: "3 hours ago",
			icon: AlertTriangle,
		},
	];

	// Recent activity data
	const recentActivity = [
		{
			id: 1,
			user: "John Doe",
			action: "Created new domain",
			target: "example.com",
			time: "5 minutes ago",
			status: "success",
		},
		{
			id: 2,
			user: "Jane Smith",
			action: "Updated mailbox quota",
			target: "user@example.com",
			time: "15 minutes ago",
			status: "success",
		},
		{
			id: 3,
			user: "Bob Johnson",
			action: "Failed login attempt",
			target: "admin@example.com",
			time: "1 hour ago",
			status: "failed",
		},
	];

	// Server metrics data
	const serverMetrics = [
		{
			name: "CPU Usage",
			value: "45%",
			status: "good",
			icon: Activity,
			color: "text-green-600",
		},
		{
			name: "Memory Usage",
			value: "2.1GB / 8GB",
			status: "good",
			icon: Database,
			color: "text-blue-600",
		},
		{
			name: "Disk Usage",
			value: "156GB / 500GB",
			status: "warning",
			icon: HardDrive,
			color: "text-yellow-600",
		},
		{
			name: "Network I/O",
			value: "125 MB/s",
			status: "good",
			icon: Server,
			color: "text-purple-600",
		},
	];

	const recentDomains = state.domains.slice(0, 3);
	const recentMailboxes = state.mailboxes.slice(0, 3);

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="bg-soft-primary rounded-xl p-6 border-soft-primary shadow-soft">
				<h1 className="text-heading text-gradient-primary">Dashboard</h1>
				<p className="mt-1 text-body-sm text-gray-600">Overview of your email management system</p>
			</div>

			{/* Stats Grid */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
				{stats.map((stat) => (
					<Card key={stat.name}>
						<Card.Content>
							<div className="flex items-center">
								<div className={`flex-shrink-0 p-3 rounded-md ${stat.bgColor}`}>
									<stat.icon className={`h-6 w-6 ${stat.color}`} />
								</div>
								<div className="ml-4 flex-1">
									<p className="text-sm font-medium text-gray-500">{stat.name}</p>
									<p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
									<div className="flex items-center mt-1">
										<TrendingUp className={`h-3 w-3 mr-1 ${stat.changeType === "positive" ? "text-green-500" : stat.changeType === "warning" ? "text-yellow-500" : "text-red-500"}`} />
										<span className={`text-xs ${stat.changeType === "positive" ? "text-green-600" : stat.changeType === "warning" ? "text-yellow-600" : "text-red-600"}`}>{stat.change}</span>
									</div>
								</div>
							</div>
						</Card.Content>
					</Card>
				))}
			</div>

			{/* System Alerts */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Bell className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>System Alerts</Card.Title>
					</div>
				</Card.Header>
				<Card.Content>
					<div className="space-y-3">
						{systemAlerts.map((alert) => (
							<div key={alert.id} className="flex items-center p-3 border border-gray-200 rounded-lg">
								<div className="flex-shrink-0">
									<alert.icon className={`h-5 w-5 ${alert.type === "error" ? "text-red-500" : alert.type === "warning" ? "text-yellow-500" : "text-blue-500"}`} />
								</div>
								<div className="ml-4 flex-1">
									<p className="text-sm font-medium text-gray-900">{alert.message}</p>
									<p className="text-xs text-gray-500">{alert.time}</p>
								</div>
								<Badge variant={alert.type === "error" ? "danger" : alert.type === "warning" ? "warning" : "info"}>{alert.type}</Badge>
							</div>
						))}
					</div>
				</Card.Content>
			</Card>

			{/* Server Metrics */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Server className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Server Metrics</Card.Title>
					</div>
				</Card.Header>
				<Card.Content>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{serverMetrics.map((metric) => (
							<div key={metric.name} className="flex items-center p-3 border border-gray-200 rounded-lg">
								<div className="flex-shrink-0">
									<metric.icon className={`h-5 w-5 ${metric.color}`} />
								</div>
								<div className="ml-3">
									<p className="text-sm font-medium text-gray-900">{metric.name}</p>
									<p className="text-lg font-semibold text-gray-900">{metric.value}</p>
									<Badge variant={metric.status === "good" ? "success" : "warning"}>{metric.status}</Badge>
								</div>
							</div>
						))}
					</div>
				</Card.Content>
			</Card>

			{/* Recent Activity & Data Tables */}
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
				{/* Recent Activity */}
				<Card>
					<Card.Header>
						<div className="flex items-center">
							<Activity className="h-5 w-5 text-gray-400 mr-2" />
							<Card.Title>Recent Activity</Card.Title>
						</div>
					</Card.Header>
					<Card.Content>
						<div className="space-y-4">
							{recentActivity.map((activity) => (
								<div key={activity.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
									<div className="flex items-center">
										<div className="flex-shrink-0">{activity.status === "success" ? <CheckCircle className="h-5 w-5 text-green-500" /> : <AlertTriangle className="h-5 w-5 text-red-500" />}</div>
										<div className="ml-3">
											<p className="text-sm font-medium text-gray-900">{activity.user}</p>
											<p className="text-sm text-gray-500">{activity.action}</p>
											<p className="text-xs text-gray-400">{activity.target}</p>
										</div>
									</div>
									<div className="text-right">
										<Badge variant={activity.status === "success" ? "success" : "danger"}>{activity.status}</Badge>
										<p className="text-xs text-gray-500 mt-1">{activity.time}</p>
									</div>
								</div>
							))}
						</div>
					</Card.Content>
				</Card>

				{/* Recent Domains */}
				<Card>
					<Card.Header>
						<div className="flex items-center">
							<Globe className="h-5 w-5 text-gray-400 mr-2" />
							<Card.Title>Recent Domains</Card.Title>
						</div>
					</Card.Header>
					<Card.Content>
						<div className="space-y-4">
							{recentDomains.map((domain) => (
								<div key={domain.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
									<div>
										<p className="text-sm font-medium text-gray-900">{domain.name}</p>
										<p className="text-sm text-gray-500">
											{domain.mailboxes} mailboxes • {domain.quota}
										</p>
									</div>
									<Badge variant={domain.status === "active" ? "success" : "danger"}>{domain.status}</Badge>
								</div>
							))}
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Recent Mailboxes Table */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Mail className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Recent Mailboxes</Card.Title>
					</div>
				</Card.Header>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Email</Table.Head>
									<Table.Head>Domain</Table.Head>
									<Table.Head>Usage</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>Last Login</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{recentMailboxes.map((mailbox) => (
									<Table.Row key={mailbox.id}>
										<Table.Cell>
											<div className="flex items-center">
												<Mail className="h-4 w-4 text-gray-400 mr-2" />
												{mailbox.email}
											</div>
										</Table.Cell>
										<Table.Cell>{mailbox.domain}</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
													<div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(parseInt(mailbox.used) / parseInt(mailbox.quota)) * 100}%` }}></div>
												</div>
												<span className="text-sm text-gray-600">
													{mailbox.used} / {mailbox.quota}
												</span>
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant={mailbox.status === "active" ? "success" : "danger"}>{mailbox.status}</Badge>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												{mailbox.lastLogin}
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

export default Dashboard;
