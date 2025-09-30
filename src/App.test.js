import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Email Admin Dashboard", () => {
	render(<App />);
	const linkElement = screen.getAllByText(/Email Admin/i)[0];
	expect(linkElement).toBeInTheDocument();
});
