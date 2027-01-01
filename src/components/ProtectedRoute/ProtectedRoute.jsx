import { Navigate, useLocation } from "react-router-dom";
import { getLoggedInUser } from "../../lib/auth";

function ProtectedRoute({ children }) {
    const location = useLocation();
    const user = getLoggedInUser();

    if (!user) {
        return (
            <Navigate
                to="/"
                replace
                state={{
                    from: `${location.pathname}${location.search}`,
                    notice: "Please log in to continue."
                }}
            />
        );
    }

    return children;
}

export default ProtectedRoute;
