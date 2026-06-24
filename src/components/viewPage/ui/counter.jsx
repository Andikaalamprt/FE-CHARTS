import { useState, useEffect, useRef } from "react"

export default function Counter({ end, suffix = "", duration = 2000 }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const started = useRef(false)
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true
                    const startTime = performance.now()
                    const tick = (now) => {
                        const progress = Math.min((now - startTime) / duration, 1)
                        const ease = 1 - Math.pow(1 - progress, 3)
                        setCount(Math.floor(ease * end))
                        if (progress < 1) requestAnimationFrame(tick)
                    }
                    requestAnimationFrame(tick)
                }
            },
            { threshold: 0.3 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [end, duration])
    return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}