import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/context";
import type { JSX } from "react/jsx-dev-runtime";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
	const auth = useAuth();

	if (!auth?.isLoggedIn) {
		return <Navigate to="/login" replace />;
	}

	return children;
};

export default ProtectedRoute;