import React from "react";
import { clsx } from "clsx";

const Table = ({ children, className = "", ...props }) => {
	return (
		<div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
			<table className={clsx("min-w-full divide-y divide-gray-300", className)} {...props}>
				{children}
			</table>
		</div>
	);
};

const TableHeader = ({ children, className = "" }) => {
	return <thead className={clsx("bg-gray-50", className)}>{children}</thead>;
};

const TableBody = ({ children, className = "" }) => {
	return <tbody className={clsx("bg-white divide-y divide-gray-200", className)}>{children}</tbody>;
};

const TableRow = ({ children, className = "", onClick, hover = false }) => {
	return (
		<tr className={clsx(hover && "hover:bg-gray-50 cursor-pointer", className)} onClick={onClick}>
			{children}
		</tr>
	);
};

const TableHead = ({ children, className = "", sortable = false, onSort }) => {
	return (
		<th className={clsx("px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider", sortable && "cursor-pointer hover:bg-gray-100", className)} onClick={sortable ? onSort : undefined}>
			{children}
		</th>
	);
};

const TableCell = ({ children, className = "" }) => {
	return <td className={clsx("px-6 py-4 whitespace-nowrap text-sm text-gray-900", className)}>{children}</td>;
};

const TableCellActions = ({ children, className = "" }) => {
	return (
		<td className={clsx("px-6 py-4 whitespace-nowrap text-right text-sm font-medium", className)}>
			<div className="flex items-center justify-end space-x-2">{children}</div>
		</td>
	);
};

// Export all components
Table.Header = TableHeader;
Table.Body = TableBody;
Table.Row = TableRow;
Table.Head = TableHead;
Table.Cell = TableCell;
Table.CellActions = TableCellActions;

export default Table;

