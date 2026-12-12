"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Play } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type ChatDemoVideoProps = {
  placement: "desktop" | "mobile"
}

const ChatDemoVideo = ({ placement }: ChatDemoVideoProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)")
    const updateViewport = () => setIsMobile(mediaQuery.matches)

    updateViewport()
    mediaQuery.addEventListener("change", updateViewport)
    return () => mediaQuery.removeEventListener("change", updateViewport)
  }, [])

  useEffect(() => {
    if (!isOpen) {
      videoRef.current?.pause()
      return
    }

    void videoRef.current?.play().catch(() => {
      // Native controls remain available if the browser blocks automatic playback.
    })
  }, [isOpen, isMobile])

  const videoSrc = isMobile
    ? "/videos/chat-demo-portrait.mp4"
    : "/videos/chat-demo-landscape.mp4"

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={`auth-demo-trigger auth-demo-trigger--${placement}`}
        >
          <span className="auth-demo-play" aria-hidden="true">
            <Play size={15} fill="currentColor" />
          </span>
          <span className="auth-demo-label">
            <strong>See Chatie in action</strong>
            <small>Watch the 45-second demo</small>
          </span>
          <ArrowUpRight className="auth-demo-arrow" size={16} aria-hidden="true" />
        </button>
      </DialogTrigger>
      <DialogContent
        className="auth-demo-dialog"
        data-demo-orientation={isMobile ? "portrait" : "landscape"}
      >
        <div className="auth-demo-heading">
          <DialogTitle>Chatie, in motion</DialogTitle>
          <DialogDescription>45 seconds of thoughtful messaging.</DialogDescription>
        </div>
        <video
          key={isMobile ? "portrait" : "landscape"}
          ref={videoRef}
          className="auth-demo-video"
          src={videoSrc}
          autoPlay
          controls
          playsInline
          preload="metadata"
        />
      </DialogContent>
    </Dialog>
  )
}

export default ChatDemoVideo
