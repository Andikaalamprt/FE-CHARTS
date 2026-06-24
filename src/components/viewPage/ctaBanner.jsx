import GlowOrb from "../../components/viewPage/ui/glowOrb"


export default function CTABanner({ onEnter }) {
    return (
        <section className="relative bg-[#090700] py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
            <div className="max-w-4xl mx-auto relative text-center">
                <div className="relative border border-slate-700/50 rounded-2xl sm:rounded-3xl p-8 sm:p-14 bg-[#0d0a00] overflow-hidden">
                    <GlowOrb className="w-60 sm:w-80 h-60 sm:h-80 bg-yellow-600 -top-20 left-1/2 -translate-x-1/2" />
                    <span className="relative text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-yellow-400 font-semibold mb-3 sm:mb-4 block" style={{ fontFamily: "'DM Sans', sans-serif" }}>Start Today</span>
                    <h2 className="relative text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-5 leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
                        The Market Doesn't Wait.<br />
                        <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">Neither Should You.</span>
                    </h2>
                    <p className="relative text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-8 sm:mb-10 px-2 sm:px-0" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Join 150,000+ traders using Corex Journal to stay ahead of the market with AI-powered intelligence.
                    </p>
                    <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button onClick={onEnter}
                            className="group relative w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-bold text-white overflow-hidden shadow-2xl shadow-yellow-500/20"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-amber-600" />
                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="relative">Launch the Dashboard →</span>
                        </button>
                        <p className="text-xs text-slate-600" style={{ fontFamily: "'DM Sans', sans-serif" }}>No credit card required · Free forever plan available</p>
                    </div>
                </div>
            </div>
        </section>
    )
}