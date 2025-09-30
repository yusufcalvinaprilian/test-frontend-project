import React, { useState, useRef, useEffect } from "react";

const Popover = ({ trigger, children, position = "bottom-right", className = "" }) => {
	const [isOpen, setIsOpen] = useState(false);
	const popoverRef = useRef(null);
	const triggerRef = useRef(null);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (popoverRef.current && !popoverRef.current.contains(event.target) && triggerRef.current && !triggerRef.current.contains(event.target)) {
				setIsOpen(false);
			}
		};

		if (isOpen) {
			document.addEventListener("mousedown", handleClickOutside);
		}

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [isOpen]);

	const getPositionClasses = () => {
		switch (position) {
			case "bottom-right":
				return "top-full right-0 mt-2";
			case "bottom-left":
				return "top-full left-0 mt-2";
			case "top-right":
				return "bottom-full right-0 mb-2";
			case "top-left":
				return "bottom-full left-0 mb-2";
			default:
				return "top-full right-0 mt-2";
		}
	};

	return (
		<div className="relative">
			<div ref={triggerRef} onClick={() => setIsOpen(!isOpen)}>
				{trigger}
			</div>

			{isOpen && (
				<div ref={popoverRef} className={`absolute z-50 w-80 bg-white rounded-lg shadow-lg border border-gray-200 ${getPositionClasses()} ${className}`}>
					{children}
				</div>
			)}
		</div>
	);
};

export default Popover;
