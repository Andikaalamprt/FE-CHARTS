import Counter from "./ui/Counter"
import GlowOrb from "./ui/GlowOrb"

export default function Stats() {
    const items = [
        { value: 2800000, suffix: "+", label: "Signals Generated" },
        { value: 98, suffix: "%", label: "Uptime Guaranteed" },
        { value: 150000, suffix: "+", label: "Active Traders" },
        { value: 47, suffix: "+", label: "Blockchains Tracked" },
    ]
    return (
        <section className="relative bg-[#080600] py-16 sm:py-20 overflow-hidden">
            <GlowOrb className="w-96 h-96 bg-amber-700 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 relative">
                {items.map((item) => (
                    <div key={item.label} className="text-center min-w-0">
                        <p
                            className="font-bold bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent mb-2 whitespace-nowrap overflow-hidden text-ellipsis
                                        text-xl sm:text-2xl md:text-3xl xl:text-4xl"
                            style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                            <Counter end={item.value} suffix={item.suffix} />
                        </p>
                        <p className="text-xs sm:text-sm text-slate-500 tracking-wide" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            {item.label}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}