import {
	userLogin,
	getAuthStatus,
	logoutUser,
	userSignup,
} from "../../helpers/api-functions";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type User = {
	name: string;
	email: string;
};

type UserAuth = {
	user: User | null;
	isLoggedIn: boolean;
	login: (email: string, password: string) => Promise<void>;
	signup: (name: string, email: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
};

const AuthContext = createContext<UserAuth | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
	const [user, setUser] = useState<User | null>(null);
	const [isLoggedIn, setisLoggedIn] = useState(false);

	// ✅ Check auth on load
	useEffect(() => {
		const checkAuthStatus = async () => {
			try {
				const data = await getAuthStatus();
				if (data) {
					setUser({ email: data.email, name: data.name });
					setisLoggedIn(true);
				}
			} catch (error) {
				console.log("Auth check failed");
			}
		};
		checkAuthStatus();
	}, []);

	// ✅ Login
	const login = async (email: string, password: string) => {
		try {
			const data = await userLogin(email, password);
			if (data) {
				setUser({ email: data.email, name: data.name });
				setisLoggedIn(true);
			}
		} catch (error) {
			console.log("Login error:", error);
			throw error;
		}
	};

	// ✅ Signup (auto login)
	const signup = async (name: string, email: string, password: string) => {
		try {
			const data = await userSignup(name, email, password);
			if (data) {
				setUser({ email: data.email, name: data.name });
				setisLoggedIn(true);
			}
		} catch (error) {
			console.log("Signup error:", error);
			throw error;
		}
	};

	// ✅ Logout
	const logout = async () => {
		await logoutUser();
		setisLoggedIn(false);
		setUser(null);
		window.location.reload();
	};

	const value = {
		user,
		isLoggedIn,
		login,
		logout,
		signup,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);