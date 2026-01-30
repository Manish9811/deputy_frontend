import { useState } from "react";
import {
    Home,
    Clock,
    CalendarDays,
    MessageSquare,
    Settings,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Nav() {
    const [active, setActive] = useState("Home");

    const items = [
        { label: "Home", icon: Home, link: 'dashboard' },
        { label: "WorkingHours", icon: Clock, link: "workingHours" },
        { label: "Schedule", icon: CalendarDays, link: 'schedule' },
        { label: "Message", icon: MessageSquare },
        { label: "Setting", icon: Settings },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t shadow-md">
            <ul className="flex items-center justify-around h-16">
                {items.map(({ label, icon: Icon, link }) => {
                    const isActive = active === label;

                    return (
                        <Link
                            to={`/${link}`}
                            key={label}
                            onClick={() => setActive(label)}
                            className={`flex flex-col items-center justify-center gap-1 cursor-pointer transition
                ${isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-700"}
              `}
                        >
                            <Icon
                                size={22}
                                className={`transition ${isActive ? "scale-110" : "scale-100"
                                    }`}
                            />
                            <span className="text-[11px] font-medium">{label}</span>
                        </Link>
                    );
                })}
            </ul>
        </nav>
    );
}
