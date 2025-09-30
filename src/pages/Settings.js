import React, { useState } from "react";
import { Save, User, Shield, Bell, Database } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";

const Settings = () => {
	const [settings, setSettings] = useState({
		// General Settings
		siteName: "Email Admin Dashboard",
		adminEmail: "admin@example.com",
		timezone: "UTC",
		language: "en",

		// Security Settings
		sessionTimeout: "30",
		passwordPolicy: "medium",
		twoFactorAuth: false,

		// Notification Settings
		emailNotifications: true,
		systemAlerts: true,
		maintenanceMode: false,

		// Storage Settings
		defaultQuota: "1GB",
		maxFileSize: "25MB",
		backupRetention: "30",
	});

	const handleSubmit = (section) => (e) => {
		e.preventDefault();
		console.log(`${section} settings saved:`, settings);
		// Here you would typically save to backend
	};

	const timezoneOptions = [
		{ value: "UTC", label: "UTC" },
		{ value: "America/New_York", label: "Eastern Time" },
		{ value: "America/Chicago", label: "Central Time" },
		{ value: "America/Denver", label: "Mountain Time" },
		{ value: "America/Los_Angeles", label: "Pacific Time" },
		{ value: "Europe/London", label: "London" },
		{ value: "Europe/Paris", label: "Paris" },
		{ value: "Asia/Tokyo", label: "Tokyo" },
	];

	const languageOptions = [
		{ value: "en", label: "English" },
		{ value: "id", label: "Indonesian" },
		{ value: "es", label: "Spanish" },
		{ value: "fr", label: "French" },
		{ value: "de", label: "German" },
	];

	const passwordPolicyOptions = [
		{ value: "low", label: "Low (6+ characters)" },
		{ value: "medium", label: "Medium (8+ characters, mixed case)" },
		{ value: "high", label: "High (12+ characters, special chars)" },
	];

	const quotaOptions = [
		{ value: "500MB", label: "500MB" },
		{ value: "1GB", label: "1GB" },
		{ value: "2GB", label: "2GB" },
		{ value: "5GB", label: "5GB" },
		{ value: "10GB", label: "10GB" },
	];

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div>
				<h1 className="text-2xl font-bold text-gray-900">Settings</h1>
				<p className="mt-1 text-sm text-gray-500">Configure your email management system</p>
			</div>

			{/* General Settings */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<User className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>General Settings</Card.Title>
					</div>
				</Card.Header>
				<Card.Content>
					<form onSubmit={handleSubmit("general")} className="space-y-4">
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<Input label="Site Name" value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} />
							<Input label="Admin Email" type="email" value={settings.adminEmail} onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })} />
							<Select label="Timezone" value={settings.timezone} onChange={(e) => setSettings({ ...settings, timezone: e.target.value })} options={timezoneOptions} />
							<Select label="Language" value={settings.language} onChange={(e) => setSettings({ ...settings, language: e.target.value })} options={languageOptions} />
						</div>
						<div className="flex justify-end">
							<Button type="submit">
								<Save className="h-4 w-4 mr-2" />
								Save General Settings
							</Button>
						</div>
					</form>
				</Card.Content>
			</Card>

			{/* Security Settings */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Shield className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Security Settings</Card.Title>
					</div>
				</Card.Header>
				<Card.Content>
					<form onSubmit={handleSubmit("security")} className="space-y-4">
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<Input label="Session Timeout (minutes)" type="number" value={settings.sessionTimeout} onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })} />
							<Select label="Password Policy" value={settings.passwordPolicy} onChange={(e) => setSettings({ ...settings, passwordPolicy: e.target.value })} options={passwordPolicyOptions} />
						</div>
						<div className="flex items-center space-x-4">
							<label className="flex items-center">
								<input type="checkbox" checked={settings.twoFactorAuth} onChange={(e) => setSettings({ ...settings, twoFactorAuth: e.target.checked })} className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
								<span className="ml-2 text-sm text-gray-700">Enable Two-Factor Authentication</span>
							</label>
						</div>
						<div className="flex justify-end">
							<Button type="submit">
								<Save className="h-4 w-4 mr-2" />
								Save Security Settings
							</Button>
						</div>
					</form>
				</Card.Content>
			</Card>

			{/* Notification Settings */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Bell className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Notification Settings</Card.Title>
					</div>
				</Card.Header>
				<Card.Content>
					<form onSubmit={handleSubmit("notifications")} className="space-y-4">
						<div className="space-y-4">
							<label className="flex items-center">
								<input type="checkbox" checked={settings.emailNotifications} onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })} className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
								<span className="ml-2 text-sm text-gray-700">Email Notifications</span>
							</label>
							<label className="flex items-center">
								<input type="checkbox" checked={settings.systemAlerts} onChange={(e) => setSettings({ ...settings, systemAlerts: e.target.checked })} className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
								<span className="ml-2 text-sm text-gray-700">System Alerts</span>
							</label>
							<label className="flex items-center">
								<input type="checkbox" checked={settings.maintenanceMode} onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })} className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
								<span className="ml-2 text-sm text-gray-700">Maintenance Mode</span>
							</label>
						</div>
						<div className="flex justify-end">
							<Button type="submit">
								<Save className="h-4 w-4 mr-2" />
								Save Notification Settings
							</Button>
						</div>
					</form>
				</Card.Content>
			</Card>

			{/* Storage Settings */}
			<Card>
				<Card.Header>
					<div className="flex items-center">
						<Database className="h-5 w-5 text-gray-400 mr-2" />
						<Card.Title>Storage Settings</Card.Title>
					</div>
				</Card.Header>
				<Card.Content>
					<form onSubmit={handleSubmit("storage")} className="space-y-4">
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
							<Select label="Default Quota" value={settings.defaultQuota} onChange={(e) => setSettings({ ...settings, defaultQuota: e.target.value })} options={quotaOptions} />
							<Input label="Max File Size" value={settings.maxFileSize} onChange={(e) => setSettings({ ...settings, maxFileSize: e.target.value })} />
							<Input label="Backup Retention (days)" type="number" value={settings.backupRetention} onChange={(e) => setSettings({ ...settings, backupRetention: e.target.value })} />
						</div>
						<div className="flex justify-end">
							<Button type="submit">
								<Save className="h-4 w-4 mr-2" />
								Save Storage Settings
							</Button>
						</div>
					</form>
				</Card.Content>
			</Card>
		</div>
	);
};

export default Settings;

