import React from "react";

const Footer = () => {
	return (
		<footer className="bg-white/80 backdrop-blur-sm border-t border-primary-200/30 shadow-soft py-4 px-4 sm:px-6 lg:px-8">
			<div className="max-w-7xl mx-auto">
				<div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
					<div className="flex items-center space-x-4">
						<p className="text-caption">© 2025 Calvin Aprilian. All rights reserved.</p>
					</div>
					<div className="flex items-center space-x-4">
						<p className="text-caption">Built with 🚀 by Calvin Aprilian</p>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
