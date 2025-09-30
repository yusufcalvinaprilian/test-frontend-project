import React from "react";
import { clsx } from "clsx";

const Select = ({ label, error, helperText, options = [], placeholder = "Select an option", className = "", ...props }) => {
	return (
		<div className="space-y-1">
			{label && <label className="block text-sm font-medium text-gray-700">{label}</label>}
			<select className={clsx("input", error && "border-red-300 focus:border-red-500 focus:ring-red-500", className)} {...props}>
				<option value="" disabled>
					{placeholder}
				</option>
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
			{error && <p className="text-sm text-red-600">{error}</p>}
			{helperText && !error && <p className="text-sm text-gray-500">{helperText}</p>}
		</div>
	);
};

export default Select;

