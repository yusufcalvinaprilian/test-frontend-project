import React, { useState } from "react";
import { Search, Filter, Download, User, Clock, Monitor, Shield, AlertTriangle } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Badge from "../components/ui/Badge";

const UserActivity = () => {
	const [searchTerm, setSearchTerm] = useState("");
	const [activityFilter, setActivityFilter] = useState("all");
	const [dateFilter, setDateFilter] = useState("today");

	const activities = [
		{
			id: 1,
			user: "John Doe",
			email: "john@example.com",
			action: "Login",
			description: "User logged in successfully",
			timestamp: "2024-01-20 14:30:00",
			ipAddress: "192.168.1.100",
			status: "success",
			location: "New York, US",
		},
		{
			id: 2,
			user: "Jane Smith",
			email: "jane@example.com",
			action: "Password Change",
			description: "User changed password",
			timestamp: "2024-01-20 12:15:00",
			ipAddress: "192.168.1.101",
			status: "success",
			location: "California, US",
		},
		{
			id: 3,
			user: "Bob Johnson",
			email: "bob@example.com",
			action: "Failed Login",
			description: "Invalid password attempt",
			timestamp: "2024-01-20 10:00:00",
			ipAddress: "192.168.1.102",
			status: "failed",
			location: "Texas, US",
		},
		{
			id: 4,
			user: "Alice Brown",
			email: "alice@example.com",
			action: "Email Sent",
			description: "Sent email to customer",
			timestamp: "2024-01-20 09:45:00",
			ipAddress: "192.168.1.103",
			status: "success",
			location: "Florida, US",
		},
		{
			id: 5,
			user: "Charlie Wilson",
			email: "charlie@example.com",
			action: "Permission Change",
			description: "Updated user permissions",
			timestamp: "2024-01-20 08:30:00",
			ipAddress: "192.168.1.104",
			status: "warning",
			location: "Washington, US",
		},
	];

	const filteredActivities = activities.filter((activity) => {
		const matchesSearch = activity.user.toLowerCase().includes(searchTerm.toLowerCase()) || activity.email.toLowerCase().includes(searchTerm.toLowerCase()) || activity.action.toLowerCase().includes(searchTerm.toLowerCase());

		const matchesActivity = activityFilter === "all" || activity.status === activityFilter;

		return matchesSearch && matchesActivity;
	});

	const activityOptions = [
		{ value: "all", label: "All Activities" },
		{ value: "success", label: "Success" },
		{ value: "failed", label: "Failed" },
		{ value: "warning", label: "Warning" },
	];

	const dateOptions = [
		{ value: "today", label: "Today" },
		{ value: "week", label: "This Week" },
		{ value: "month", label: "This Month" },
		{ value: "all", label: "All Time" },
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">User Activity</h1>
					<p className="mt-1 text-sm text-gray-500">Monitor user activities and system access logs</p>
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
								<Input placeholder="Search activities..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
							</div>
						</div>
						<div className="w-full sm:w-48">
							<Select value={activityFilter} onChange={(e) => setActivityFilter(e.target.value)} options={activityOptions} />
						</div>
						<div className="w-full sm:w-48">
							<Select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} options={dateOptions} />
						</div>
						<Button variant="outline">
							<Filter className="h-4 w-4 mr-2" />
							More Filters
						</Button>
					</div>
				</Card.Content>
			</Card>

			{/* Activity Summary */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Monitor className="h-8 w-8 text-green-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Total Activities</p>
								<p className="text-2xl font-semibold text-gray-900">1,234</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<User className="h-8 w-8 text-blue-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Active Users</p>
								<p className="text-2xl font-semibold text-gray-900">45</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<Shield className="h-8 w-8 text-yellow-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Failed Attempts</p>
								<p className="text-2xl font-semibold text-gray-900">12</p>
							</div>
						</div>
					</Card.Content>
				</Card>
				<Card>
					<Card.Content>
						<div className="flex items-center">
							<AlertTriangle className="h-8 w-8 text-red-500" />
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-500">Security Alerts</p>
								<p className="text-2xl font-semibold text-gray-900">3</p>
							</div>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Activities Table */}
			<Card>
				<Card.Content className="p-0">
					<div className="overflow-x-auto">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>User</Table.Head>
									<Table.Head>Action</Table.Head>
									<Table.Head>Description</Table.Head>
									<Table.Head>Status</Table.Head>
									<Table.Head>IP Address</Table.Head>
									<Table.Head>Location</Table.Head>
									<Table.Head>Timestamp</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{filteredActivities.map((activity) => (
									<Table.Row key={activity.id}>
										<Table.Cell>
											<div className="flex items-center">
												<div className="flex-shrink-0 h-8 w-8">
													<div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
														<User className="h-4 w-4 text-primary-600" />
													</div>
												</div>
												<div className="ml-3">
													<div className="text-sm font-medium text-gray-900">{activity.user}</div>
													<div className="text-sm text-gray-500">{activity.email}</div>
												</div>
											</div>
										</Table.Cell>
										<Table.Cell>
											<span className="font-medium">{activity.action}</span>
										</Table.Cell>
										<Table.Cell>
											<div className="max-w-xs truncate" title={activity.description}>
												{activity.description}
											</div>
										</Table.Cell>
										<Table.Cell>
											<Badge variant={activity.status === "success" ? "success" : activity.status === "failed" ? "danger" : "warning"}>{activity.status}</Badge>
										</Table.Cell>
										<Table.Cell>
											<span className="font-mono text-sm">{activity.ipAddress}</span>
										</Table.Cell>
										<Table.Cell>
											<span className="text-sm text-gray-600">{activity.location}</span>
										</Table.Cell>
										<Table.Cell>
											<div className="flex items-center">
												<Clock className="h-4 w-4 text-gray-400 mr-2" />
												<span className="text-sm">{activity.timestamp}</span>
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

export default UserActivity;
