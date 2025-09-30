import React from "react";
import { clsx } from "clsx";

const Card = ({ children, className = "", ...props }) => {
	return (
		<div className={clsx("card", className)} {...props}>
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

