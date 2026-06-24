import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API_URL from "../../service/apiUrl"
import {
    EyeIcon,
    EyeSlashIcon,
    EnvelopeIcon,
    LockClosedIcon,
    ArrowRightIcon,
    ArrowLeftIcon,
    ChartBarIcon,
    ShieldCheckIcon,
    BoltIcon,
    SparklesIcon,
} from "@heroicons/react/24/solid"

const features = [
    [ChartBarIcon, "Real-time AI signal intelligence"],
    [ShieldCheckIcon, "Advanced risk calculator"],
    [BoltIcon, "Strategy backtesting engine"],
    [SparklesIcon, "Auto-sync across platforms"],
]

function Input({ label, icon: Icon, error, right, ...props }) {
    return (
        <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                {label}
            </label>

            <div className={`flex items-center rounded-2xl border bg-white/[0.03] px-4 ${error ? "border-rose-500/50" : "border-white/10 focus-within:border-yellow-500/50"}`}>
                {Icon && <Icon className="size-4 text-slate-500" />}
                <input {...props} className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-slate-600" />
                {right}
            </div>

            {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
        </div>
    )
}

function LeftPanel() {
    return (
        <aside className="hidden min-h-[600px] flex-col justify-between overflow-hidden bg-gradient-to-br from-yellow-950/40 to-black p-10 md:flex">
            <div>
                <h2 className="text-xl font-extrabold text-white">Corex</h2>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">Journal</p>
            </div>

            <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-yellow-400">Welcome Back</p>
                <h1 className="mb-4 whitespace-pre-line text-4xl font-extrabold leading-tight text-white">
                    {"Your trading\nedge awaits."}
                </h1>
                <p className="max-w-xs text-sm leading-relaxed text-slate-400">
                    AI signals, risk analytics, and market intelligence in one platform.
                </p>
            </div>

            <div className="space-y-3">
                {features.map(([Icon, text]) => (
                    <div key={text} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                        <Icon className="size-5 text-yellow-400" />
                        <span className="text-sm text-slate-300">{text}</span>
                    </div>
                ))}
            </div>
        </aside>
    )
}

export default function LoginPage() {
    const navigate = useNavigate()

    const [showPass, setShowPass] = useState(false)
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({ email: "", password: "" })
    const [errors, setErrors] = useState({})

    const setValue = (key) => (e) => setForm({ ...form, [key]: e.target.value })

    const submit = async () => {
        const next = {}

        if (!form.email.includes("@")) {
            next.email = "Enter a valid email"
        }

        if (form.password.length < 6) {
            next.password = "Password min 6 characters"
        }

        setErrors(next)

        if (Object.keys(next).length > 0) return

        try {
            setLoading(true)

            const res = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: form.email,
                    password: form.password,
                }),
            })

            const data = await res.json()

            if (!res.ok) {
                alert(data.message || "Login gagal")
                return
            }

            console.log(data)

            localStorage.setItem("token", data.data.accessToken)
            localStorage.setItem("user", JSON.stringify(data.data.user))

            navigate("/demo", { replace: true })

        } catch (error) {
            console.log(error)
            alert("Terjadi kesalahan")
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060400] px-6 py-10">
            <div className="absolute -left-32 -top-32 size-[500px] rounded-full bg-yellow-500/10 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 size-[500px] rounded-full bg-orange-500/10 blur-3xl" />

            <button onClick={() => navigate("/")} className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-xl border border-yellow-500/20 bg-yellow-500/5 px-4 py-2 text-xs font-semibold text-yellow-200 hover:bg-yellow-500/10">
                <ArrowLeftIcon className="size-4" />
                Home
            </button>

            <section className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-yellow-500/20 bg-black/80 shadow-2xl md:grid-cols-2">
                <LeftPanel />

                <div className="flex min-h-[600px] items-center bg-[#0a0802] px-8 py-12 md:px-10">
                    <div className="w-full space-y-5">
                        <div>
                            <h1 className="text-3xl font-extrabold text-white">Sign in</h1>

                            <p className="mt-1 text-sm text-slate-400">
                                Don&apos;t have an account?{" "}
                                <button onClick={() => navigate("/register")} className="font-semibold text-yellow-400 hover:text-yellow-300">
                                    Create one free
                                </button>
                            </p>
                        </div>

                        <Input
                            label="Email Address"
                            icon={EnvelopeIcon}
                            type="email"
                            value={form.email}
                            onChange={setValue("email")}
                            error={errors.email}
                            placeholder="you@example.com"
                        />

                        <Input
                            label="Password"
                            icon={LockClosedIcon}
                            type={showPass ? "text" : "password"}
                            value={form.password}
                            onChange={setValue("password")}
                            error={errors.password}
                            placeholder="••••••••"
                            right={
                                <button type="button" onClick={() => setShowPass(!showPass)}>
                                    {showPass ? <EyeSlashIcon className="size-4 text-slate-500" /> : <EyeIcon className="size-4 text-slate-500" />}
                                </button>
                            }
                        />

                        <div className="flex items-center justify-between text-xs">
                            <label className="flex items-center gap-2 text-slate-400">
                                <input type="checkbox" className="accent-yellow-500" />
                                Remember me
                            </label>

                            <button className="font-semibold text-yellow-400 hover:text-yellow-300">
                                Forgot password?
                            </button>
                        </div>

                        <button onClick={submit} disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-yellow-500 to-orange-600 px-6 py-4 text-sm font-bold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70">
                            {loading ? "Loading..." : "Sign In"}
                            {!loading && <ArrowRightIcon className="size-4" />}
                        </button>

                        <p className="text-center text-xs text-slate-600">
                            Protected by AES-256 encryption
                        </p>
                    </div>
                </div>
            </section>
        </main>
    )
}