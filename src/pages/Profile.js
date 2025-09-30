import React, { useState } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Badge from "../components/ui/Badge";
import { User, Shield, Calendar, Edit, Save, X, Camera, Key, Bell, Globe } from "lucide-react";

const Profile = () => {
	const [isEditing, setIsEditing] = useState(false);
	const [profile, setProfile] = useState({
		name: "Admin User",
		email: "admin@example.com",
		role: "Administrator",
		department: "IT Department",
		phone: "+1 (555) 123-4567",
		location: "New York, USA",
		timezone: "UTC-5 (EST)",
		lastLogin: "2 hours ago",
		joinDate: "January 15, 2023",
		avatar: null,
	});

	const [editForm, setEditForm] = useState({
		name: profile.name,
		email: profile.email,
		department: profile.department,
		phone: profile.phone,
		location: profile.location,
		timezone: profile.timezone,
	});

	const handleEdit = () => {
		setIsEditing(true);
		setEditForm({
			name: profile.name,
			email: profile.email,
			department: profile.department,
			phone: profile.phone,
			location: profile.location,
			timezone: profile.timezone,
		});
	};

	const handleSave = () => {
		setProfile({ ...profile, ...editForm });
		setIsEditing(false);
	};

	const handleCancel = () => {
		setIsEditing(false);
		setEditForm({
			name: profile.name,
			email: profile.email,
			department: profile.department,
			phone: profile.phone,
			location: profile.location,
			timezone: profile.timezone,
		});
	};

	const handleInputChange = (field, value) => {
		setEditForm({ ...editForm, [field]: value });
	};

	const activityLogs = [
		{
			id: 1,
			action: "Profile Updated",
			description: "Updated personal information",
			time: "2 hours ago",
			status: "success",
		},
		{
			id: 2,
			action: "Password Changed",
			description: "Changed account password",
			time: "1 day ago",
			status: "success",
		},
		{
			id: 3,
			action: "Login",
			description: "Logged in from Chrome browser",
			time: "2 days ago",
			status: "info",
		},
		{
			id: 4,
			action: "Settings Updated",
			description: "Updated notification preferences",
			time: "3 days ago",
			status: "success",
		},
	];

	const getActivityIcon = (status) => {
		switch (status) {
			case "success":
				return "✅";
			case "info":
				return "ℹ️";
			case "warning":
				return "⚠️";
			default:
				return "📝";
		}
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div>
				<h1 className="text-2xl font-bold text-gray-900">Profile</h1>
				<p className="mt-1 text-sm text-gray-500">Manage your account information and preferences</p>
			</div>

			{/* Profile Overview */}
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
				{/* Profile Card */}
				<div className="lg:col-span-1">
					<Card>
						<Card.Header>
							<Card.Title>Profile Information</Card.Title>
						</Card.Header>
						<Card.Content>
							<div className="text-center">
								<div className="relative inline-block">
									{profile.avatar ? (
										<img className="h-24 w-24 rounded-full mx-auto" src={profile.avatar} alt={profile.name} />
									) : (
										<div className="h-24 w-24 rounded-full bg-blue-500 flex items-center justify-center mx-auto">
											<User className="h-12 w-12 text-white" />
										</div>
									)}
									<button className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-2 hover:bg-blue-600 transition-colors">
										<Camera className="h-4 w-4" />
									</button>
								</div>
								<h3 className="mt-4 text-lg font-semibold text-gray-900">{profile.name}</h3>
								<p className="text-sm text-gray-500">{profile.email}</p>
								<Badge variant="primary" className="mt-2">
									{profile.role}
								</Badge>
							</div>
						</Card.Content>
					</Card>
				</div>

				{/* Profile Details */}
				<div className="lg:col-span-2">
					<Card>
						<Card.Header>
							<div className="flex items-center justify-between">
								<Card.Title>Personal Information</Card.Title>
								{!isEditing ? (
									<Button onClick={handleEdit} variant="outline" size="sm">
										<Edit className="h-4 w-4 mr-2" />
										Edit
									</Button>
								) : (
									<div className="flex space-x-2">
										<Button onClick={handleSave} size="sm">
											<Save className="h-4 w-4 mr-2" />
											Save
										</Button>
										<Button onClick={handleCancel} variant="outline" size="sm">
											<X className="h-4 w-4 mr-2" />
											Cancel
										</Button>
									</div>
								)}
							</div>
						</Card.Header>
						<Card.Content>
							<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
								<div>
									<Input label="Full Name" value={isEditing ? editForm.name : profile.name} onChange={(e) => handleInputChange("name", e.target.value)} disabled={!isEditing} />
								</div>
								<div>
									<Input label="Email Address" value={isEditing ? editForm.email : profile.email} onChange={(e) => handleInputChange("email", e.target.value)} disabled={!isEditing} />
								</div>
								<div>
									<Input label="Department" value={isEditing ? editForm.department : profile.department} onChange={(e) => handleInputChange("department", e.target.value)} disabled={!isEditing} />
								</div>
								<div>
									<Input label="Phone Number" value={isEditing ? editForm.phone : profile.phone} onChange={(e) => handleInputChange("phone", e.target.value)} disabled={!isEditing} />
								</div>
								<div>
									<Input label="Location" value={isEditing ? editForm.location : profile.location} onChange={(e) => handleInputChange("location", e.target.value)} disabled={!isEditing} />
								</div>
								<div>
									<Input label="Timezone" value={isEditing ? editForm.timezone : profile.timezone} onChange={(e) => handleInputChange("timezone", e.target.value)} disabled={!isEditing} />
								</div>
							</div>
						</Card.Content>
					</Card>
				</div>
			</div>

			{/* Account Information */}
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
				{/* Account Details */}
				<Card>
					<Card.Header>
						<Card.Title>Account Details</Card.Title>
					</Card.Header>
					<Card.Content>
						<div className="space-y-4">
							<div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
								<div className="flex items-center">
									<Calendar className="h-5 w-5 text-gray-400 mr-3" />
									<span className="text-sm font-medium text-gray-900">Member Since</span>
								</div>
								<span className="text-sm text-gray-600">{profile.joinDate}</span>
							</div>
							<div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
								<div className="flex items-center">
									<Globe className="h-5 w-5 text-gray-400 mr-3" />
									<span className="text-sm font-medium text-gray-900">Last Login</span>
								</div>
								<span className="text-sm text-gray-600">{profile.lastLogin}</span>
							</div>
							<div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
								<div className="flex items-center">
									<Shield className="h-5 w-5 text-gray-400 mr-3" />
									<span className="text-sm font-medium text-gray-900">Account Status</span>
								</div>
								<Badge variant="success">Active</Badge>
							</div>
						</div>
					</Card.Content>
				</Card>

				{/* Quick Actions */}
				<Card>
					<Card.Header>
						<Card.Title>Quick Actions</Card.Title>
					</Card.Header>
					<Card.Content>
						<div className="space-y-3">
							<Button variant="outline" className="w-full justify-start">
								<Key className="h-4 w-4 mr-3" />
								Change Password
							</Button>
							<Button variant="outline" className="w-full justify-start">
								<Bell className="h-4 w-4 mr-3" />
								Notification Settings
							</Button>
							<Button variant="outline" className="w-full justify-start">
								<Shield className="h-4 w-4 mr-3" />
								Security Settings
							</Button>
						</div>
					</Card.Content>
				</Card>
			</div>

			{/* Activity Log */}
			<Card>
				<Card.Header>
					<Card.Title>Recent Activity</Card.Title>
				</Card.Header>
				<Card.Content>
					<div className="space-y-4">
						{activityLogs.map((activity) => (
							<div key={activity.id} className="flex items-center p-3 border border-gray-200 rounded-lg">
								<div className="flex-shrink-0 mr-4">
									<span className="text-2xl">{getActivityIcon(activity.status)}</span>
								</div>
								<div className="flex-1">
									<p className="text-sm font-medium text-gray-900">{activity.action}</p>
									<p className="text-sm text-gray-500">{activity.description}</p>
								</div>
								<div className="text-right">
									<p className="text-xs text-gray-500">{activity.time}</p>
									<Badge variant={activity.status === "success" ? "success" : "info"} size="sm">
										{activity.status}
									</Badge>
								</div>
							</div>
						))}
					</div>
				</Card.Content>
			</Card>
		</div>
	);
};

export default Profile;
