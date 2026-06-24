export default function Footer({ onEnter }) {
    return (
        <footer className="bg-[#060400] border-t border-slate-800/50 px-4 sm:px-6 py-10 sm:py-14 relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 mb-10 sm:mb-12">
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-3 sm:mb-4">
                            <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center">
                                <svg className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </div>
                            <span className="text-base sm:text-lg font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>Corex Journal</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-500 max-w-xs leading-relaxed mb-4 sm:mb-5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            Institutional-grade crypto analytics for every level of trader. Built on data.
                        </p>
                        <button onClick={onEnter}
                            className="text-xs sm:text-sm px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-500/10 to-amber-600/10 border border-yellow-500/20 text-yellow-400 hover:border-yellow-500/40 transition-colors"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            Try Demo →
                        </button>
                    </div>
                    {[
                        { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"] },
                        { title: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
                        { title: "Resources", links: ["Docs", "API Reference", "Tutorials", "Community", "Newsletter"] },
                    ].map((col) => (
                        <div key={col.title}>
                            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-600 mb-3 sm:mb-4 font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>{col.title}</p>
                            <ul className="space-y-2">
                                {col.links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-xs sm:text-sm text-slate-500 hover:text-slate-300 transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="border-t border-slate-800/50 pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                    <p className="text-[10px] sm:text-xs text-slate-700 text-center sm:text-left" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        © 2026 Corex Journal. Not financial advice. All analysis is for informational purposes only.
                    </p>
                    <div className="flex gap-4 sm:gap-5">
                        {["Privacy", "Terms", "Cookies"].map((l) => (
                            <a key={l} href="#" className="text-[10px] sm:text-xs text-slate-700 hover:text-slate-400 transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>{l}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}