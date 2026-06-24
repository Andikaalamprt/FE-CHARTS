import { ELEVATE_ITEMS } from "../../constants/elevate"
import { useState, useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function ElevateFutures() {
  const [activeId, setActiveId] = useState(ELEVATE_ITEMS[0].id)

  const cardRefs = useRef({})
  const navRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const nav = navRef.current
    const content = contentRef.current

    if (!nav || !content) return

    const st = ScrollTrigger.create({
      trigger: content,
      start: "top 96px",
      end: "bottom bottom",
      pin: nav,
      pinSpacing: false,
      anticipatePin: 1,
    })

    return () => st.kill()
  }, [])

  useEffect(() => {
    const observers = []

    ELEVATE_ITEMS.forEach(({ id }) => {
      const el = cardRefs.current[id]
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id)
          }
        },
        {
          threshold: 0.45,
        }
      )

      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollTo = (id) => {
    cardRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })

    setActiveId(id)
  }

  return (
    <section className="relative bg-[#080600] py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="absolute rounded-full blur-3xl opacity-10 pointer-events-none w-[350px] h-[350px] bg-yellow-600 top-0 left-1/2 -translate-x-1/2" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-20">
          <span
            className="text-[10px] sm:text-xs uppercase tracking-[.25em] text-amber-400 font-semibold"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Platform
          </span>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 leading-tight"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            How Does{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">
              Corex Journal
            </span>{" "}
            Elevate
            <br />
            Your Futures Trading?
          </h2>

          <p
            className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-5 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Every feature is purpose-built for the fast-paced,
            high-leverage world of crypto futures.
          </p>
        </div>
        <div
          ref={contentRef}
          className="flex gap-10 lg:gap-16 items-start"
        >
          <div
            ref={navRef}
            className="hidden lg:block shrink-0 w-[320px] self-start"
          >
            <nav
              aria-label="Feature navigation"
              className="
                p-2
                rounded-3xl
                border border-yellow-900/30
                bg-[#0d0a00]/80
                backdrop-blur-xl
                shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_0_1px_rgba(234,179,8,0.06)]
              "
            >
              {ELEVATE_ITEMS.map(({ id, label, num }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`
                    w-full
                    flex
                    items-center
                    gap-4
                    px-7
                    py-5
                    text-left
                    text-base
                    transition-all
                    duration-300
                    border-l-[3px]
                    rounded-2xl
                    ${
                      activeId === id
                        ? "border-yellow-500 bg-yellow-500/8 text-yellow-300 shadow-inner"
                        : "border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/[.03]"
                    }
                  `}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span
                    className={`
                      text-xs
                      font-bold
                      tracking-[0.2em]
                      ${
                        activeId === id
                          ? "text-yellow-500"
                          : "text-slate-700"
                      }
                    `}
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {num}
                  </span>

                  <span className="font-medium">
                    {label}
                  </span>
                </button>
              ))}
            </nav>
          </div>
          <div className="flex flex-col gap-8 min-w-0 flex-1">
            {ELEVATE_ITEMS.map(
              ({ id, num, title, desc, features }) => (
                <div
                  key={id}
                  ref={(el) => (cardRefs.current[id] = el)}
                  className={`
                    bg-[#0d0a00]
                    border
                    rounded-3xl
                    p-7
                    sm:p-10
                    scroll-mt-32
                    transition-all
                    duration-300
                    ${
                      activeId === id
                        ? "border-yellow-700/50 shadow-2xl shadow-yellow-900/10"
                        : "border-slate-800/50"
                    }
                  `}
                >
                  <span
                    className="text-[10px] uppercase tracking-[.2em] text-amber-800 font-semibold"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {num}
                  </span>

                  <h3
                    className="text-2xl sm:text-3xl font-bold text-white mt-3 mb-4"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {title}
                  </h3>

                  <p
                    className="text-base text-slate-400 leading-relaxed mb-8 max-w-3xl"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {desc}
                  </p>

                  <ul className="flex flex-col gap-4">
                    {features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-400"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                          <svg
                            className="w-3 h-3 text-emerald-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </span>

                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}