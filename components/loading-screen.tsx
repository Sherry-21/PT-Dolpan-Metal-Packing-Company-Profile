'use client'

import * as React from 'react'

import { Progress } from '@/components/ui/progress'

type LoadingScreenProps = {
  show?: boolean
  autoHide?: boolean
}

export default function LoadingScreen({
  show = true,
  autoHide = true,
}: LoadingScreenProps) {
  const [progress, setProgress] = React.useState(8)
  const [isVisible, setIsVisible] = React.useState(show)

  React.useEffect(() => {
    setIsVisible(show)

    if (!show) {
      return
    }

    const progressTimers = [
      window.setTimeout(() => setProgress(35), 150),
      window.setTimeout(() => setProgress(68), 350),
      window.setTimeout(() => setProgress(autoHide ? 100 : 90), 550),
    ]
    const hideTimer = autoHide
      ? window.setTimeout(() => setIsVisible(false), 750)
      : null

    return () => {
      progressTimers.forEach((timer) => window.clearTimeout(timer))
      if (hideTimer) {
        window.clearTimeout(hideTimer)
      }
    }
  }, [autoHide, show])

  if (!isVisible) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white px-6">
      <Progress
        value={progress}
        aria-label="Loading"
        className="w-[60%] bg-slate-200 [&_[data-slot=progress-indicator]]:bg-slate-900"
      />
    </div>
  )
}
