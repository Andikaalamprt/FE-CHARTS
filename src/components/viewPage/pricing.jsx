import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import API_URL from "../../service/apiUrl"
import GlowOrb from "../../components/viewPage/ui/glowOrb"
import PricingCard from "./pricingCard"

export default function Pricing({ onEnter }) {
    const navigate = useNavigate()

    const [annual, setAnnual] = useState(false)
    const [plans, setPlans] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const getPlans = async () => {
            try {
                setLoading(true)
                setError("")

                const res = await axios.get(`${API_URL}/membership/plans`)

                setPlans(res.data?.data?.plans || [])
            } catch (err) {
                console.log(err)
                setError("Gagal mengambil data pricing")
            } finally {
                setLoading(false)
            }
        }

        getPlans()
    }, [])

    const handleSelectPlan = (plan) => {
        if (plan.slug === "free") {
            onEnter?.()
            return
        }

        navigate(`/payment/${plan.id}/${plan.slug}`, {
            state: {
                plan,
                billing: annual ? "yearly" : "monthly",
            },
        })
    }

    return (
        <section
            id="pricing"
            className="relative bg-[#080600] py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
        >
            <GlowOrb className="w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-yellow-700 -top-20 left-1/2 -translate-x-1/2" />

            <div className="max-w-6xl mx-auto relative">
                <div className="text-center mb-10 sm:mb-12">
                    <span
                        className="text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-yellow-400 font-semibold"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                        Pricing
                    </span>

                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-5 sm:mb-6"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                        Simple, Transparent Pricing
                    </h2>

                    <div className="flex items-center justify-center gap-3">
                        <span
                            className={`text-sm ${!annual ? "text-slate-300" : "text-slate-500"}`}
                            style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                            Monthly
                        </span>

                        <button
                            type="button"
                            onClick={() => setAnnual(!annual)}
                            className={`relative w-11 sm:w-12 h-5 sm:h-6 rounded-full transition-colors ${annual ? "bg-yellow-500" : "bg-slate-700"
                                }`}
                        >
                            <div
                                className={`absolute top-0.5 sm:top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${annual
                                        ? "translate-x-6 sm:translate-x-7"
                                        : "translate-x-1"
                                    }`}
                            />
                        </button>

                        <span
                            className={`text-sm ${annual ? "text-slate-300" : "text-slate-500"}`}
                            style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                            Annual{" "}
                            <span className="text-emerald-400 text-xs font-semibold">
                                Save More
                            </span>
                        </span>
                    </div>
                </div>

                {loading && (
                    <p className="text-center text-slate-400">
                        Loading pricing...
                    </p>
                )}

                {error && (
                    <p className="text-center text-red-400">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl lg:max-w-none mx-auto">
                        {plans.map((plan) => (
                            <PricingCard
                                key={plan.id}
                                plan={plan}
                                annual={annual}
                                onClick={handleSelectPlan}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}