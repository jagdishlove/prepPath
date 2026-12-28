import { useEffect, useState } from "react"

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * @description count from 0 up to the target number.
 */
export const useCountUp = (target, duration = 1400) => {

    const [ value, setValue ] = useState(() => prefersReducedMotion() ? target : 0)

    useEffect(() => {
        if (prefersReducedMotion()) return

        let frame
        const start = performance.now()
        const tick = (now) => {
            const progress = Math.min(Math.max((now - start) / duration, 0), 1)
            setValue(Math.round(target * (1 - (1 - progress) ** 3)))
            if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)

        return () => cancelAnimationFrame(frame)
    }, [ target, duration ])

    return value
}

// let CSS draw a glow where the pointer is
export const trackPointer = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`)
}
