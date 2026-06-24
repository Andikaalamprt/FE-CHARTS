export default function FeatureCard({
    title,
    tag,
    desc,
    gradient,
    shadow,
    icon,
}) {
    return (
        <div
            className={`group relative bg-[#0d0a00] border border-slate-800/60 rounded-2xl p-5 sm:p-7 hover:border-slate-600 transition-all duration-300 hover:shadow-xl ${shadow} overflow-hidden`}
        >
            <div
                className={`w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 sm:mb-5 shadow-lg`}
            >
                <svg
                    className="w-5 sm:w-6 h-5 sm:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    {icon}
                </svg>
            </div>

            <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <h3
                    className="text-base sm:text-lg font-bold text-slate-100"
                    style={{
                        fontFamily:
                            "'Syne', sans-serif",
                    }}
                >
                    {title}
                </h3>

                <span
                    className="text-[8px] uppercase tracking-widest text-slate-600 border border-slate-700 rounded px-1.5 py-0.5"
                    style={{
                        fontFamily:
                            "'DM Sans', sans-serif",
                    }}
                >
                    {tag}
                </span>
            </div>

            <p
                className="text-xs sm:text-sm text-slate-400 leading-relaxed"
                style={{
                    fontFamily:
                        "'DM Sans', sans-serif",
                }}
            >
                {desc}
            </p>
        </div>
    )
}