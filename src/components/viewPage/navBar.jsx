import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

export default function Navbar() {
    const navigate = useNavigate()

    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40)
        }

        window.addEventListener("scroll", handleScroll)

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [])

    const navItems = [
        { label: "Features", href: "#features" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Pricing", href: "#pricing" },
        { label: "Tutorial", href: "/tutorial" },
        { label: "About", href: "#about" },
    ]

    return (
        <nav
            className={`fixed top-0 left-0 right-0 w-full z-[999999] transition-all duration-500 ${scrolled
                ? "bg-[#0a0800]/95 backdrop-blur-xl border-b border-yellow-900/30 py-3"
                : "bg-[#080600]/70 backdrop-blur-md py-4 sm:py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center shrink-0">
                        <span
                            className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent whitespace-nowrap"
                            style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                            Corex Journal
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-6 lg:gap-8">
                        {navItems.map((item) =>
                            item.href.startsWith("/") ? (
                                <button
                                    key={item.label}
                                    onClick={() => navigate(item.href)}
                                    className="text-sm text-slate-300 hover:text-yellow-300 transition-colors duration-200"
                                    style={{
                                        fontFamily:
                                            "'DM Sans', sans-serif",
                                    }}
                                >
                                    {item.label}
                                </button>
                            ) : (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="text-sm text-slate-300 hover:text-yellow-300 transition-colors duration-200"
                                    style={{
                                        fontFamily:
                                            "'DM Sans', sans-serif",
                                    }}
                                >
                                    {item.label}
                                </a>
                            )
                        )}
                    </div>

                    <div className="hidden md:flex items-center gap-3 shrink-0">
                        <Link
                            to="/register"
                            className="text-sm text-slate-300 hover:text-white transition-colors px-3 py-2"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                            Sign In
                        </Link>

                        <Link
                            to="/login"
                            className="relative overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold group"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-amber-600 group-hover:from-yellow-400 group-hover:to-amber-500 transition-all duration-300" />

                            <span className="relative text-white">
                                Get Started Free
                            </span>
                        </Link>
                    </div>

                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden text-slate-300 p-1 shrink-0"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={
                                    open
                                        ? "M6 18L18 6M6 6l12 12"
                                        : "M4 6h16M4 12h16M4 18h16"
                                }
                            />
                        </svg>
                    </button>
                </div>

                {open && (
                    <div className="md:hidden mt-4 rounded-2xl border border-slate-800 bg-[#0a0800]/95 backdrop-blur-xl overflow-hidden">
                        <div className="flex flex-col p-3">
                            {navItems.map((item) =>
                                item.href.startsWith("/") ? (
                                    <button
                                        key={item.label}
                                        onClick={() => {
                                            navigate(item.href)
                                            setOpen(false)
                                        }}
                                        className="text-left px-3 py-3 text-sm text-slate-300 hover:text-yellow-300 border-b border-slate-800/50 last:border-b-0"
                                        style={{
                                            fontFamily:
                                                "'DM Sans', sans-serif",
                                        }}
                                    >
                                        {item.label}
                                    </button>
                                ) : (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className="px-3 py-3 text-sm text-slate-300 hover:text-yellow-300 border-b border-slate-800/50 last:border-b-0"
                                        style={{
                                            fontFamily:
                                                "'DM Sans', sans-serif",
                                        }}
                                    >
                                        {item.label}
                                    </a>
                                )
                            )}

                            <div className="flex flex-col gap-2 pt-4">
                                <Link
                                    to="/register"
                                    onClick={() => setOpen(false)}
                                    className="w-full rounded-xl border border-slate-700 py-2.5 text-center text-sm text-slate-300 hover:border-slate-500 transition-colors"
                                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                                >
                                    Sign In
                                </Link>

                                <Link
                                    to="/login"
                                    onClick={() => setOpen(false)}
                                    className="w-full rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 py-3 text-center text-sm font-semibold text-white"
                                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                                >
                                    Get Started Free
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}