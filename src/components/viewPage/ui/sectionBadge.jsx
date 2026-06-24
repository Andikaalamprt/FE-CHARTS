export default function SectionBadge({ children }) {
    return (
        <span
            className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-yellow-400 font-semibold"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
            {children}
        </span>
    )
}