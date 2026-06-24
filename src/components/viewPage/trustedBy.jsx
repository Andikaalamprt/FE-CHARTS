import { TRUSTED_LOGOS } from "../../constants/trusted"

export default function TrustedBy() {
    const logos = ["Binance", "Coinbase", "TRIV", "OKX", "Bybit", "INDODAX", "MIFX", "MT5"]
    return (
        <section className="bg-[#090700] border-y border-slate-800/40 py-8 sm:py-10 px-4 sm:px-6 relative overflow-hidden">
            <p className="text-center text-[10px] sm:text-xs text-slate-600 uppercase tracking-[0.25em] sm:tracking-[0.3em] mb-6 sm:mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Trusted by traders on leading platforms
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 sm:gap-x-10 gap-y-3 sm:gap-y-4">
                {logos.map((l) => (
                    <span key={l} className="text-slate-700 font-bold text-base sm:text-lg tracking-tight hover:text-slate-500 transition-colors" style={{ fontFamily: "'Syne', sans-serif" }}>{l}</span>
                ))}
            </div>
        </section>
    )
}