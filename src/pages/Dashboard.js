import React from "react";
import { useApp } from "../context/AppContext";
import Card from "../components/ui/Card";
import { Globe, Mail, Users, HardDrive } from "lucide-react";

const Dashboard = () => {
	const { state } = useApp();

	const stats = [
		{
			name: "Total Domains",
			value: state.domains.length,
			icon: Globe,
			color: "text-blue-600",
			bgColor: "bg-blue-100",
		},
		{
			name: "Total Mailboxes",
			value: state.mailboxes.length,
			icon: Mail,
			color: "text-green-600",
			bgColor: "bg-green-100",
		},
		{
			name: "Active Domains",
			value: state.domains.filter((d) => d.status === "active").length,
			icon: Users,
			color: "text-purple-600",
			bgColor: "bg-purple-100",
		},
		{
			name: "Total Storage Used",
			value: "2.1GB",
			icon: HardDrive,
			color: "text-orange-600",
			bgColor: "bg-orange-100",
		},
	];

	const recentDomains = state.domains.slice(0, 3);
	const recentMailboxes = state.mailboxes.slice(0, 3);

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div>
				<h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
				<p className="mt-1 text-sm text-gray-500">Overview of your email management system</p>
			</div>

			{/* Stats Grid */}
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{stats.map((stat) => (
					<Card key={stat.name}>
						<Card.Content>
							<div className="flex items-center">
								<div className={`flex-shrink-0 p-3 rounded-md ${stat.bgColor}`}>
									<stat.icon className={`h-6 w-6 ${stat.color}`} />
								</div>
								<div className="ml-4">
									<p className="text-sm font-medium text-gray-500">{stat.name}</p>
									<p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
								</div>
							</div>
						</Card.Content>
					</Card>
				))}
			</div>

			{/* Recent Activity */}
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
				{/* Recent Domains */}
				<Card>
					<Card.Header>
						<Card.Title>Recent Domains</Card.Title>
					</Card.Header>
					<Card.Content>
						<div className="space-y-4">
							{recentDomains.map((domain) => (
								<div key={domain.id} className="flex items-center justify-between">
									<div>
										<p className="text-sm font-medium text-gray-900">{domain.name}</p>
										<p className="text-sm text-gray-500">
											{domain.mailboxes} mailboxes • {domain.quota}
										</p>
									</div>
									<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${domain.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{domain.status}</span>
								</div>
							))}
						</div>
					</Card.Content>
				</Card>

				{/* Recent Mailboxes */}
				<Card>
					<Card.Header>
						<Card.Title>Recent Mailboxes</Card.Title>
					</Card.Header>
					<Card.Content>
						<div className="space-y-4">
							{recentMailboxes.map((mailbox) => (
								<div key={mailbox.id} className="flex items-center justify-between">
									<div>
										<p className="text-sm font-medium text-gray-900">{mailbox.email}</p>
										<p className="text-sm text-gray-500">
											{mailbox.used} / {mailbox.quota}
										</p>
									</div>
									<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${mailbox.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{mailbox.status}</span>
								</div>
							))}
						</div>
					</Card.Content>
				</Card>
			</div>
		</div>
	);
};

export default Dashboard;

