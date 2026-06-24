import { useNavigate } from "react-router-dom"

const Icon = ({ d, size = 20, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d={d} />
    </svg>
)

const icons = {
    dashboard:
        "M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z",

    journal:
        "M4 19.5A2.5 2.5 0 0 0 6.5 22H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13zM8 7h8M8 11h8M8 15h5",

    chart:
        "M3 20h18M6 17V9M12 17V4M18 17v-6",

    trade:
        "M4 17l6-6 4 4 6-8M14 7h6v6",

    news:
        "M4 19.5A2.5 2.5 0 0 0 6.5 22H20V6H6.5A2.5 2.5 0 0 0 4 8.5v11zM8 6V3h12v3M8 10h8M8 14h6M8 18h7",

    exchange:
        "M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4",

    security:
        "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4",

    plus:
        "M12 5v14M5 12h14",

    logo:
        "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
}

export function Sidebar({ activeNav, onNavChange }) {
    const navigate = useNavigate()

    const navItems = [
        { id: "home", icon: icons.dashboard, label: "Dashboard" },
        { id: "journal", icon: icons.journal, label: "Journal", path: "/journal" },
        { id: "stats", icon: icons.chart, label: "Chart" },
        { id: "messages", icon: icons.trade, label: "Trade", path: "/trade"},
        { id: "news", icon: icons.news, label: "News", path: "/news" },
        { id: "swap", icon: icons.exchange, label: "Exchange" },
        { id: "lock", icon: icons.security, label: "Security" },
    ]

    const handleNavClick = (item) => {
        if (item.path) {
            navigate(item.path)
            return
        }

        onNavChange(item.id)
    }

    return (
        <aside className="fixed left-0 top-0 z-20 flex min-h-screen w-16 flex-col items-center justify-between border-r border-yellow-900/20 bg-[#060400] py-6">
            <div className="flex flex-col items-center gap-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 shadow-lg shadow-yellow-500/20">
                    <Icon d={icons.logo} size={18} className="text-white" />
                </div>

                <nav className="flex flex-col items-center gap-2">
                    {navItems.map((item) => {
                        const isActive = activeNav === item.id

                        return (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item)}
                                title={item.label}
                                className={`group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${
                                    isActive
                                        ? "bg-yellow-500/15 text-amber-500 shadow-sm shadow-yellow-500/10"
                                        : "text-gray-500 hover:bg-white/5 hover:text-gray-300"
                                }`}
                            >
                                <Icon d={item.icon} size={18} />

                                {isActive && (
                                    <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-amber-500" />
                                )}

                                <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-md border border-yellow-900/30 bg-[#150f00] px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                                    {item.label}
                                </span>
                            </button>
                        )
                    })}
                </nav>
            </div>

            <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600 shadow-lg shadow-yellow-500/20 transition-transform hover:scale-105">
                <Icon d={icons.plus} size={18} className="text-white" />
            </button>
        </aside>
    )
}

export default Sidebar