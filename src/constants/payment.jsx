export const FEATURES = [
    "Automatic Journaling",
    "50+ Blockchain Tracking",
    "Telegram & Discord",
    "Full Onchain",
    "AI Signal",
    "Advanced Charting",
    "Portfolio Risk Engine",
]

export const METHODS = [
    {
        id: "card",
        label: "Card",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
        ),
    },
    {
        id: "bank",
        label: "Bank",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M3 9h18M8 15h.01M12 15h.01" />
            </svg>
        ),
    },
    {
        id: "crypto",
        label: "Crypto",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 9.5c.5-1.5 3.5-1.5 4 0 .5 2-4 2-4 4.5h4.5" />
                <line x1="12" y1="18" x2="12" y2="16.5" />
                <line x1="12" y1="7.5" x2="12" y2="6" />
            </svg>
        ),
    },
]