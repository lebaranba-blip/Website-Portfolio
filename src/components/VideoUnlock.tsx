"use client"
import { useEffect } from "react"

/**
 * iPhone Low Power Mode and some in-app browsers (Telegram, Instagram) refuse
 * to start muted videos on their own; they only allow playback that begins
 * inside a user gesture. So on every tap, start each looping muted video that
 * is on screen but still paused. Costs nothing when autoplay already works.
 */
export default function VideoUnlock() {
  useEffect(() => {
    const kick = () => {
      const h = window.innerHeight
      document.querySelectorAll("video").forEach((v) => {
        if (!v.paused || !v.loop || !v.muted) return
        const r = v.getBoundingClientRect()
        if (r.width === 0 || r.bottom < 0 || r.top > h) return
        void v.play().catch(() => {})
      })
    }
    document.addEventListener("touchend", kick, { passive: true, capture: true })
    document.addEventListener("click", kick, { capture: true })
    return () => {
      document.removeEventListener("touchend", kick, { capture: true })
      document.removeEventListener("click", kick, { capture: true })
    }
  }, [])
  return null
}
