/**
 * Email Admin Dashboard
 * © 2024 Calvin Aprilian. All rights reserved.
 *
 * A modern React admin dashboard for managing email resources.
 * Built with React 18, React Router, and Tailwind CSS.
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Domains from "./pages/Domains";
import Mailboxes from "./pages/Mailboxes";
import Settings from "./pages/Settings";
import EmailTemplates from "./pages/EmailTemplates";
import EmailLogs from "./pages/EmailLogs";
import Users from "./pages/Users";
import UserActivity from "./pages/UserActivity";
import Roles from "./pages/Roles";
import ServerStatus from "./pages/ServerStatus";
import DatabasePage from "./pages/Database";
import Backups from "./pages/Backups";
import SystemLogs from "./pages/SystemLogs";
import SSLCertificates from "./pages/SSLCertificates";
import Firewall from "./pages/Firewall";
import AccessControl from "./pages/AccessControl";
import EmailAlerts from "./pages/EmailAlerts";
import SystemNotifications from "./pages/SystemNotifications";
import Profile from "./pages/Profile";
import HelpSupport from "./pages/HelpSupport";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

function App() {
	return (
		<AppProvider>
			<Router>
				<Layout>
					<Routes>
						<Route path="/" element={<Dashboard />} />
						<Route path="/domains" element={<Domains />} />
						<Route path="/mailboxes" element={<Mailboxes />} />
						<Route path="/email-templates" element={<EmailTemplates />} />
						<Route path="/email-logs" element={<EmailLogs />} />
						<Route path="/users" element={<Users />} />
						<Route path="/user-activity" element={<UserActivity />} />
						<Route path="/roles" element={<Roles />} />
						<Route path="/server-status" element={<ServerStatus />} />
						<Route path="/database" element={<DatabasePage />} />
						<Route path="/backups" element={<Backups />} />
						<Route path="/system-logs" element={<SystemLogs />} />
						<Route path="/ssl-certificates" element={<SSLCertificates />} />
						<Route path="/firewall" element={<Firewall />} />
						<Route path="/access-control" element={<AccessControl />} />
						<Route path="/email-alerts" element={<EmailAlerts />} />
						<Route path="/system-notifications" element={<SystemNotifications />} />
						<Route path="/settings" element={<Settings />} />
						<Route path="/profile" element={<Profile />} />
						<Route path="/help-support" element={<HelpSupport />} />
						<Route path="/sign-in" element={<SignIn />} />
						<Route path="/sign-up" element={<SignUp />} />
					</Routes>
				</Layout>
			</Router>
		</AppProvider>
	);
}

export default App;
