import React from "react";
import { clsx } from "clsx";

const Button = ({ children, variant = "primary", size = "md", className = "", disabled = false, loading = false, onClick, type = "button", ...props }) => {
	const baseClasses =
		"btn inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

	const variants = {
		primary: "bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-soft",
		secondary: "bg-gradient-to-r from-secondary-50 to-secondary-100 text-secondary-700 hover:from-secondary-100 hover:to-secondary-200 border border-secondary-200/60 shadow-soft-secondary",
		outline: "border border-primary-200/60 bg-white/80 backdrop-blur-sm text-primary-700 hover:bg-primary-50/50 shadow-soft",
		danger: "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-soft",
		ghost: "text-gray-700 hover:bg-gray-100/80 backdrop-blur-sm",
		accent: "bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:from-accent-600 hover:to-accent-700 shadow-soft-accent",
		warm: "bg-gradient-to-r from-warm-500 to-warm-600 text-white hover:from-warm-600 hover:to-warm-700 shadow-soft",
	};

	const sizes = {
		sm: "h-8 px-3 text-xs",
		md: "h-10 px-4 py-2",
		lg: "h-12 px-8 text-base",
	};

	return (
		<button type={type} className={clsx(baseClasses, variants[variant], sizes[size], className)} disabled={disabled || loading} onClick={onClick} {...props}>
			{loading && (
				<svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
					<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
					<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
				</svg>
			)}
			{children}
		</button>
	);
};

export default Button;
