import { Outlet } from "react-router-dom";
import Nav from "../Nav/Nav";

export default function AppLayout() {
    return (
        <div className="relative min-h-screen bg-gray-50 pb-16">
            {/* Page content */}
            <Outlet />

            {/* Bottom nav always visible */}
            <Nav />
        </div>
    );
}
