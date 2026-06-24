import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import {
    QrCodeIcon,
    CreditCardIcon,
    WalletIcon,
    CurrencyDollarIcon,
    LockClosedIcon,
    ShieldCheckIcon,
} from "@heroicons/react/24/solid"
import API_URL from "../service/apiUrl"

const METHODS = [
    {
        id: "qris",
        label: "QRIS",
        icon: QrCodeIcon,
    },
    {
        id: "card",
        label: "Card",
        icon: CreditCardIcon,
    },
    {
        id: "wallet",
        label: "E-Wallet",
        icon: WalletIcon,
    },
    {
        id: "crypto",
        label: "Crypto",
        icon: CurrencyDollarIcon,
    },
]

function formatPrice(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(Number(value || 0))
}

function formatFeature(feature) {
    if (feature.type === "bool") {
        return feature.value ? feature.label : null
    }

    if (feature.type === "limit") {
        return `${feature.label}: ${feature.value === -1 ? "Unlimited" : feature.value
            }`
    }

    if (feature.type === "list") {
        return `${feature.label}: ${feature.value.join(", ")}`
    }

    return `${feature.label}: ${feature.value}`
}

export default function PaymentPage() {
    const navigate = useNavigate()
    const { planId, planSlug } = useParams()

    const [method, setMethod] = useState("qris")
    const [billingCycle, setBillingCycle] = useState("monthly")
    const [plan, setPlan] = useState(null)
    const [planLoading, setPlanLoading] = useState(true)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const handleBack = () => {
        if (window.history.length > 1) {
            navigate(-1)
        } else {
            navigate("/")
        }
    }

    useEffect(() => {
        const getPlan = async () => {
            try {
                setPlanLoading(true)
                setError("")

                const res = await axios.get(`${API_URL}/membership/plans`)

                const selectedPlan = res.data?.data?.plans?.find(
                    (item) => item.id === planId || item.slug === planSlug
                )

                if (!selectedPlan) {
                    setError("Plan tidak ditemukan")
                    return
                }

                setPlan(selectedPlan)
            } catch (err) {
                console.log("GET PLAN ERROR:", err.response?.data || err)
                setError("Gagal mengambil data plan")
            } finally {
                setPlanLoading(false)
            }
        }

        getPlan()
    }, [planId, planSlug])

    const price =
        billingCycle === "yearly"
            ? Number(plan?.priceYearly || 0)
            : Number(plan?.priceMonthly || 0)

    const tax = 0
    const total = price + tax

    const handlePay = async () => {
        try {
            setLoading(true)
            setError("")

            const token =
                localStorage.getItem("token") ||
                localStorage.getItem("accessToken")

            if (!token) {
                setError("Session habis, silakan login lagi")
                navigate("/login", { replace: true })
                return
            }

            if (!plan) {
                setError("Plan belum siap")
                return
            }

            const res = await axios.post(
                `${API_URL}/membership/pay`,
                {
                    planId: plan.id,
                    billingCycle,
                    paymentMethod: method,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            )

            console.log("PAYMENT RESPONSE:", res.data)

            const paymentUrl =
                res.data?.paymentUrl ||
                res.data?.payment_url ||
                res.data?.invoice_url ||
                res.data?.data?.paymentUrl ||
                res.data?.data?.payment_url ||
                res.data?.data?.invoice_url

            if (!paymentUrl) {
                setError("Payment URL tidak ditemukan dari server")
                return
            }

            window.location.href = paymentUrl
        } catch (err) {
            console.log("PAYMENT ERROR:", err.response?.data || err)

            if (err.response?.status === 401) {
                localStorage.removeItem("token")
                localStorage.removeItem("accessToken")
                localStorage.removeItem("user")

                setError("Session habis, silakan login lagi")
                navigate("/login", { replace: true })
                return
            }

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.response?.data?.errors?.[0]?.message ||
                "Gagal membuat invoice pembayaran"
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

                .font-syne {
                    font-family: 'Syne', sans-serif;
                    letter-spacing: -0.02em;
                }

                .font-dm {
                    font-family: 'DM Sans', sans-serif;
                }

                .pay-btn-shimmer {
                    position: relative;
                    overflow: hidden;
                }

                .pay-btn-shimmer::after {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 60%;
                    height: 100%;
                    background: linear-gradient(
                        90deg,
                        transparent,
                        rgba(255,255,255,0.25),
                        transparent
                    );
                    transform: skewX(-20deg);
                    animation: shimmer 3s ease-in-out infinite;
                }

                @keyframes shimmer {
                    0% { left: -100%; }
                    50% { left: 150%; }
                    100% { left: 150%; }
                }

                .gradient-text {
                    background: linear-gradient(135deg, #fde047, #f59e0b);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .field-input {
                    width: 100%;
                    background: rgba(10,8,2,0.6);
                    border: 1px solid rgba(234,179,8,0.15);
                    border-radius: 12px;
                    padding: 11px 14px;
                    font-size: 13px;
                    color: #e5e7eb;
                    outline: none;
                    transition: border-color 0.2s, background 0.2s;
                    font-family: 'DM Sans', sans-serif;
                }

                .field-input::placeholder {
                    color: #374151;
                }

                .field-input:focus {
                    border-color: rgba(202,138,4,0.5);
                    background: rgba(202,138,4,0.04);
                }
            `}</style>

            <div
                className="font-dm min-h-screen relative overflow-hidden"
                style={{
                    background: "#060501",
                    color: "#fff",
                }}
            >
                <div
                    className="absolute left-[-100px] bottom-[-80px] w-[350px] h-[350px] pointer-events-none z-0"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(234,179,8,0.18) 0%, transparent 70%)",
                    }}
                />

                <div className="relative z-10 max-w-3xl mx-auto px-6 py-8">
                    <div className="flex items-center justify-between mb-8">
                        <button
                            onClick={handleBack}
                            onMouseLeave={(e) =>
                                (e.target.style.color = "#92400e")
                            }
                        >
                            Back
                        </button>

                        <div className="flex items-center">
                            <span
                                className="font-syne font-bold text-[22px] tracking-tight"
                                style={{
                                    background:
                                        "linear-gradient(135deg, #fde047, #f59e0b)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Corex Journal
                            </span>
                        </div>

                        <div
                            className="flex items-center gap-1 text-[11px] px-3 py-1 rounded-full"
                            style={{
                                color: "#a16207",
                                border: "1px solid rgba(161,98,7,0.3)",
                                background: "rgba(161,98,7,0.08)",
                            }}
                        >
                            <LockClosedIcon className="size-3" />
                            Secure Checkout
                        </div>
                    </div>

                    {planLoading ? (
                        <div className="rounded-[20px] p-8 text-center border border-yellow-900/20 bg-white/[0.03]">
                            <p className="text-slate-400 text-sm">
                                Loading payment detail...
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div
                                className="rounded-[20px] p-6"
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border:
                                        "1px solid rgba(234,179,8,0.12)",
                                    backdropFilter: "blur(10px)",
                                }}
                            >
                                <p
                                    className="text-[10px] font-medium tracking-[1px] uppercase"
                                    style={{ color: "#ca8a04" }}
                                >
                                    Payment
                                </p>

                                <h1 className="font-syne text-xl font-semibold tracking-tight leading-tight mb-1">
                                    Complete Purchase
                                </h1>

                                <p
                                    className="text-xs mb-5"
                                    style={{ color: "#6b7280" }}
                                >
                                    Choose billing cycle and payment method.
                                </p>

                                <div className="flex items-center gap-2 mb-5 rounded-2xl bg-[#0a0802] border border-yellow-900/20 p-1">
                                    {["monthly", "yearly"].map((cycle) => (
                                        <button
                                            key={cycle}
                                            type="button"
                                            onClick={() =>
                                                setBillingCycle(cycle)
                                            }
                                            className={`flex-1 rounded-xl py-2 text-xs font-bold capitalize transition-all ${billingCycle === cycle
                                                    ? "bg-yellow-500 text-black"
                                                    : "text-slate-500 hover:text-slate-300"
                                                }`}
                                        >
                                            {cycle}
                                        </button>
                                    ))}
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                                    {METHODS.map((m) => {
                                        const Icon = m.icon

                                        return (
                                            <button
                                                key={m.id}
                                                onClick={() =>
                                                    setMethod(m.id)
                                                }
                                                className="flex flex-col items-center gap-1 py-3 rounded-xl text-xs font-semibold transition-all"
                                                style={{
                                                    border:
                                                        method === m.id
                                                            ? "1px solid #ca8a04"
                                                            : "1px solid rgba(234,179,8,0.15)",
                                                    background:
                                                        method === m.id
                                                            ? "rgba(202,138,4,0.15)"
                                                            : "rgba(10,8,2,0.5)",
                                                    color:
                                                        method === m.id
                                                            ? "#fbbf24"
                                                            : "#6b7280",
                                                }}
                                            >
                                                <Icon className="size-5" />
                                                {m.label}
                                            </button>
                                        )
                                    })}
                                </div>

                                {method === "card" && (
                                    <div className="space-y-3">
                                        <div>
                                            <label
                                                className="block text-[9px] font-semibold tracking-[2px] uppercase mb-1.5"
                                                style={{ color: "#92400e" }}
                                            >
                                                Card Number
                                            </label>

                                            <input
                                                className="field-input"
                                                type="text"
                                                placeholder="1234 5678 9012 3456"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                className="block text-[9px] font-semibold tracking-[2px] uppercase mb-1.5"
                                                style={{ color: "#92400e" }}
                                            >
                                                Cardholder Name
                                            </label>

                                            <input
                                                className="field-input"
                                                type="text"
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label
                                                    className="block text-[9px] font-semibold tracking-[2px] uppercase mb-1.5"
                                                    style={{
                                                        color: "#92400e",
                                                    }}
                                                >
                                                    Expiry
                                                </label>

                                                <input
                                                    className="field-input"
                                                    type="text"
                                                    placeholder="MM / YY"
                                                />
                                            </div>

                                            <div>
                                                <label
                                                    className="block text-[9px] font-semibold tracking-[2px] uppercase mb-1.5"
                                                    style={{
                                                        color: "#92400e",
                                                    }}
                                                >
                                                    CVV
                                                </label>

                                                <input
                                                    className="field-input"
                                                    type="password"
                                                    placeholder="•••"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {method === "qris" && (
                                    <div className="rounded-2xl border border-yellow-900/20 bg-[#0a0802] p-4 mb-4 text-center">
                                        <div className="mx-auto mb-3 flex h-24 w-24 items-center justify-center rounded-2xl border border-yellow-500/20 bg-white text-black">
                                            <QrCodeIcon className="size-14" />
                                        </div>

                                        <p className="text-sm text-white font-semibold">
                                            Pay with QRIS
                                        </p>

                                        <p className="text-xs text-slate-500 mt-1">
                                            You will be redirected to Xendit
                                            checkout.
                                        </p>
                                    </div>
                                )}

                                {method === "wallet" && (
                                    <div className="rounded-2xl border border-yellow-900/20 bg-[#0a0802] p-4 mb-4 text-center">
                                        <WalletIcon className="size-10 mx-auto mb-2 text-yellow-400" />

                                        <p className="text-sm text-white font-semibold">
                                            E-Wallet Payment
                                        </p>

                                        <p className="text-xs text-slate-500 mt-1">
                                            Continue to choose your wallet on
                                            Xendit checkout.
                                        </p>
                                    </div>
                                )}

                                {method === "crypto" && (
                                    <div className="rounded-2xl border border-yellow-900/20 bg-[#0a0802] p-4 mb-4 text-center">
                                        <CurrencyDollarIcon className="size-10 mx-auto mb-2 text-yellow-400" />

                                        <p className="text-sm text-white font-semibold">
                                            Pay with Crypto
                                        </p>

                                        <p className="text-xs text-slate-500 mt-1">
                                            Continue to crypto checkout. Backend
                                            will process this as crypto payment.
                                        </p>
                                    </div>
                                )}

                                <button
                                    onClick={handlePay}
                                    disabled={loading || !plan}
                                    className="pay-btn-shimmer w-full py-3.5 rounded-[14px] font-syne font-bold text-sm text-black transition-all hover:scale-[0.99] hover:brightness-105 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, #fde047, #f59e0b)",
                                    }}
                                >
                                    {loading
                                        ? "Creating Invoice..."
                                        : `Pay ${formatPrice(total)} →`}
                                </button>

                                {error && (
                                    <p className="text-red-400 text-xs mt-2">
                                        {error}
                                    </p>
                                )}
                            </div>

                            <div
                                className="rounded-[20px] p-6"
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border:
                                        "1px solid rgba(234,179,8,0.12)",
                                    backdropFilter: "blur(10px)",
                                }}
                            >
                                <div className="flex items-start justify-between mb-5">
                                    <div>
                                        <p
                                            className="text-[10px] font-medium tracking-[1px] uppercase"
                                            style={{ color: "#ca8a04" }}
                                        >
                                            Plan
                                        </p>

                                        <p className="font-syne text-lg text-white mb-1">
                                            {plan?.name}
                                        </p>

                                        <div className="flex items-baseline gap-1">
                                            <span className="font-syne text-3xl font-bold tracking-tight gradient-text">
                                                {formatPrice(price)}
                                            </span>

                                            <span
                                                className="text-sm"
                                                style={{ color: "#6b7280" }}
                                            >
                                                /
                                                {billingCycle === "yearly"
                                                    ? "year"
                                                    : "month"}
                                            </span>
                                        </div>
                                    </div>

                                    {plan?.slug === "pro" && (
                                        <span
                                            className="text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full"
                                            style={{
                                                color: "#fbbf24",
                                                background:
                                                    "rgba(202,138,4,0.15)",
                                                border:
                                                    "1px solid rgba(202,138,4,0.25)",
                                            }}
                                        >
                                            Popular
                                        </span>
                                    )}
                                </div>

                                <p
                                    className="text-xs mb-4"
                                    style={{ color: "#6b7280" }}
                                >
                                    {plan?.description}
                                </p>

                                <div className="mb-5">
                                    {plan?.features
                                        ?.map(formatFeature)
                                        .filter(Boolean)
                                        .map((feature) => (
                                            <div
                                                key={feature}
                                                className="flex items-center gap-2.5 py-2 text-[12.5px]"
                                                style={{
                                                    color: "#d1d5db",
                                                    borderBottom:
                                                        "1px solid rgba(255,255,255,0.04)",
                                                }}
                                            >
                                                <span
                                                    className="w-[18px] h-[18px] rounded-full flex-shrink-0 flex items-center justify-center text-[9px]"
                                                    style={{
                                                        background:
                                                            "rgba(202,138,4,0.12)",
                                                        border:
                                                            "1px solid rgba(202,138,4,0.3)",
                                                        color: "#fbbf24",
                                                    }}
                                                >
                                                    ✓
                                                </span>

                                                {feature}
                                            </div>
                                        ))}
                                </div>

                                <div
                                    className="pt-4"
                                    style={{
                                        borderTop:
                                            "1px solid rgba(234,179,8,0.1)",
                                    }}
                                >
                                    <div
                                        className="flex justify-between text-xs mb-2"
                                        style={{ color: "#6b7280" }}
                                    >
                                        <span>Subtotal</span>
                                        <span>{formatPrice(price)}</span>
                                    </div>

                                    <div
                                        className="flex justify-between text-xs mb-2"
                                        style={{ color: "#6b7280" }}
                                    >
                                        <span>Billing</span>
                                        <span className="capitalize">
                                            {billingCycle}
                                        </span>
                                    </div>

                                    <div
                                        className="flex justify-between text-xs mb-2"
                                        style={{ color: "#6b7280" }}
                                    >
                                        <span>Method</span>
                                        <span className="capitalize">
                                            {method}
                                        </span>
                                    </div>

                                    <div
                                        className="flex justify-between text-xs mb-3"
                                        style={{ color: "#6b7280" }}
                                    >
                                        <span>Tax</span>
                                        <span>{formatPrice(tax)}</span>
                                    </div>

                                    <div
                                        className="flex justify-between items-center pt-3"
                                        style={{
                                            borderTop:
                                                "1px solid rgba(234,179,8,0.1)",
                                        }}
                                    >
                                        <span className="font-syne font-bold text-sm text-white">
                                            Total
                                        </span>

                                        <span className="font-syne font-bold tracking-tight text-2xl gradient-text">
                                            {formatPrice(total)}
                                        </span>
                                    </div>
                                </div>

                                <div
                                    className="flex items-center justify-center gap-1.5 mt-4 text-[10px]"
                                    style={{ color: "#374151" }}
                                >
                                    <ShieldCheckIcon className="size-3" />
                                    SSL encrypted · Powered by Xendit
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}