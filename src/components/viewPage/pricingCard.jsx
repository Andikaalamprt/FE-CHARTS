function formatPrice(value) {
    const price = Number(value)

    if (price === 0) return "Free"

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(price)
}

function formatFeature(feature) {
    if (feature.type === "bool") {
        return feature.value ? feature.label : null
    }

    if (feature.type === "limit") {
        return `${feature.label}: ${
            feature.value === -1 ? "Unlimited" : feature.value
        }`
    }

    if (feature.type === "list") {
        return `${feature.label}: ${feature.value.join(", ")}`
    }

    return `${feature.label}: ${feature.value}`
}

export default function PricingCard({ plan, annual, onClick }) {
    const price = annual ? plan.priceYearly : plan.priceMonthly
    const isFree = Number(price) === 0
    const isPopular = plan.slug === "pro"

    return (
        <div
            className={`relative bg-[#0d0a00] border rounded-2xl p-5 sm:p-7 flex flex-col ${
                isPopular
                    ? "border-yellow-500/50"
                    : "border-slate-800"
            }`}
        >
            {isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-amber-600 text-white text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">
                    Most Popular
                </div>
            )}

            <h3 className="text-base sm:text-lg font-bold text-slate-100 mb-1 font-syne">
                {plan.name}
            </h3>

            <p className="text-xs text-slate-500 mb-5 sm:mb-6">
                {plan.description}
            </p>

            <div className="mb-5 sm:mb-6">
                <span className="text-3xl sm:text-4xl font-bold text-white font-syne">
                    {formatPrice(price)}
                </span>

                {!isFree && (
                    <span className="text-slate-500 text-sm ml-1">
                        /{annual ? "year" : "month"}
                    </span>
                )}
            </div>

            <ul className="space-y-2.5 sm:space-y-3 flex-1 mb-6 sm:mb-7">
                {plan.features
                    .map(formatFeature)
                    .filter(Boolean)
                    .map((feature) => (
                        <li
                            key={feature}
                            className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-slate-400"
                        >
                            <svg
                                className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>

                            {feature}
                        </li>
                    ))}
            </ul>

            <button
                onClick={() => onClick(plan)}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    isFree
                        ? "border border-slate-600 text-slate-300 hover:border-yellow-500 hover:text-white"
                        : "bg-gradient-to-r from-yellow-500 to-amber-600 text-white hover:from-yellow-400 hover:to-amber-500"
                }`}
            >
                {isFree ? "Start Free" : `Get ${plan.name}`}
            </button>
        </div>
    )
}