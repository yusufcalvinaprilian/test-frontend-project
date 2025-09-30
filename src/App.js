import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Domains from "./pages/Domains";
import Mailboxes from "./pages/Mailboxes";
import Settings from "./pages/Settings";

function App() {
	return (
		<AppProvider>
			<Router>
				<Layout>
					<Routes>
						<Route path="/" element={<Dashboard />} />
						<Route path="/domains" element={<Domains />} />
						<Route path="/mailboxes" element={<Mailboxes />} />
						<Route path="/settings" element={<Settings />} />
					</Routes>
				</Layout>
			</Router>
		</AppProvider>
	);
}

export default App;

