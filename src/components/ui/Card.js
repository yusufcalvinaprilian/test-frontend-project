import React from "react";
import { clsx } from "clsx";

const Card = ({ children, className = "", variant = "default", ...props }) => {
	const variantClasses = {
		default: "bg-white/80 backdrop-blur-sm border border-primary-200/30 shadow-soft",
		primary: "bg-soft-primary border-soft-primary shadow-soft",
		secondary: "bg-soft-secondary border-soft-secondary shadow-soft-secondary",
		accent: "bg-soft-accent border-soft-accent shadow-soft-accent",
		warm: "bg-soft-warm border-soft-warm shadow-soft",
	};

	return (
		<div className={clsx("card", variantClasses[variant], className)} {...props}>
			{children}
		</div>
	);
};

const CardHeader = ({ children, className = "" }) => {
	return <div className={clsx("px-6 py-4 border-b border-gray-200", className)}>{children}</div>;
};

const CardTitle = ({ children, className = "" }) => {
	return <h3 className={clsx("text-lg font-semibold text-gray-900", className)}>{children}</h3>;
};

const CardContent = ({ children, className = "" }) => {
	return <div className={clsx("px-6 py-4", className)}>{children}</div>;
};

const CardFooter = ({ children, className = "" }) => {
	return <div className={clsx("px-6 py-4 border-t border-gray-200 bg-gray-50", className)}>{children}</div>;
};

// Export all components
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;
