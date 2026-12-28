import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import RootRoute from "./features/marketing/RootRoute";
import Privacy from "./features/marketing/Privacy";
import Terms from "./features/marketing/Terms";
import NotFound from "./features/marketing/NotFound";
import Interview from "./features/interview/pages/Interview";


export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/",
        element: <RootRoute />
    },
    {
        path:"/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    },
    {
        path: "/privacy",
        element: <Privacy />
    },
    {
        path: "/terms",
        element: <Terms />
    },
    {
        path: "*",
        element: <NotFound />
    }
])