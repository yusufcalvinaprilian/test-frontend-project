import React, { createContext, useContext, useReducer } from "react";

// Initial state
const initialState = {
	domains: [
		{
			id: 1,
			name: "example.com",
			status: "active",
			createdAt: "2024-01-15",
			mailboxes: 5,
			quota: "10GB",
		},
		{
			id: 2,
			name: "testdomain.org",
			status: "inactive",
			createdAt: "2024-01-10",
			mailboxes: 2,
			quota: "5GB",
		},
	],
	mailboxes: [
		{
			id: 1,
			email: "admin@example.com",
			domain: "example.com",
			status: "active",
			quota: "2GB",
			used: "1.2GB",
			createdAt: "2024-01-15",
		},
		{
			id: 2,
			email: "support@example.com",
			domain: "example.com",
			status: "active",
			quota: "1GB",
			used: "0.5GB",
			createdAt: "2024-01-16",
		},
		{
			id: 3,
			email: "info@testdomain.org",
			domain: "testdomain.org",
			status: "inactive",
			quota: "1GB",
			used: "0.2GB",
			createdAt: "2024-01-10",
		},
	],
	loading: false,
	error: null,
};

// Action types
const ActionTypes = {
	SET_LOADING: "SET_LOADING",
	SET_ERROR: "SET_ERROR",
	ADD_DOMAIN: "ADD_DOMAIN",
	UPDATE_DOMAIN: "UPDATE_DOMAIN",
	DELETE_DOMAIN: "DELETE_DOMAIN",
	ADD_MAILBOX: "ADD_MAILBOX",
	UPDATE_MAILBOX: "UPDATE_MAILBOX",
	DELETE_MAILBOX: "DELETE_MAILBOX",
};

// Reducer
const appReducer = (state, action) => {
	switch (action.type) {
		case ActionTypes.SET_LOADING:
			return { ...state, loading: action.payload };

		case ActionTypes.SET_ERROR:
			return { ...state, error: action.payload };

		case ActionTypes.ADD_DOMAIN:
			return {
				...state,
				domains: [...state.domains, { ...action.payload, id: Date.now() }],
			};

		case ActionTypes.UPDATE_DOMAIN:
			return {
				...state,
				domains: state.domains.map((domain) => (domain.id === action.payload.id ? { ...domain, ...action.payload } : domain)),
			};

		case ActionTypes.DELETE_DOMAIN:
			return {
				...state,
				domains: state.domains.filter((domain) => domain.id !== action.payload),
			};

		case ActionTypes.ADD_MAILBOX:
			return {
				...state,
				mailboxes: [...state.mailboxes, { ...action.payload, id: Date.now() }],
			};

		case ActionTypes.UPDATE_MAILBOX:
			return {
				...state,
				mailboxes: state.mailboxes.map((mailbox) => (mailbox.id === action.payload.id ? { ...mailbox, ...action.payload } : mailbox)),
			};

		case ActionTypes.DELETE_MAILBOX:
			return {
				...state,
				mailboxes: state.mailboxes.filter((mailbox) => mailbox.id !== action.payload),
			};

		default:
			return state;
	}
};

// Context
const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
	const [state, dispatch] = useReducer(appReducer, initialState);

	const actions = {
		setLoading: (loading) => dispatch({ type: ActionTypes.SET_LOADING, payload: loading }),
		setError: (error) => dispatch({ type: ActionTypes.SET_ERROR, payload: error }),
		addDomain: (domain) => dispatch({ type: ActionTypes.ADD_DOMAIN, payload: domain }),
		updateDomain: (domain) => dispatch({ type: ActionTypes.UPDATE_DOMAIN, payload: domain }),
		deleteDomain: (id) => dispatch({ type: ActionTypes.DELETE_DOMAIN, payload: id }),
		addMailbox: (mailbox) => dispatch({ type: ActionTypes.ADD_MAILBOX, payload: mailbox }),
		updateMailbox: (mailbox) => dispatch({ type: ActionTypes.UPDATE_MAILBOX, payload: mailbox }),
		deleteMailbox: (id) => dispatch({ type: ActionTypes.DELETE_MAILBOX, payload: id }),
	};

	return <AppContext.Provider value={{ state, actions }}>{children}</AppContext.Provider>;
};

// Custom hook to use the context
export const useApp = () => {
	const context = useContext(AppContext);
	if (!context) {
		throw new Error("useApp must be used within an AppProvider");
	}
	return context;
};

export default AppContext;

