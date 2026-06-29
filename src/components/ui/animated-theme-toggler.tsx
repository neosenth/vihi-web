"use client"

import { useCallback, useRef } from "react"
import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { flushSync } from "react-dom"

import { useMounted } from "@/hooks"
import { cn } from "@/lib/utils"

interface AnimatedThemeTogglerProps extends React.ComponentPropsWithoutRef<"button"> {
  duration?: number
}

export const AnimatedThemeToggler = ({
  className,
  duration = 400,
  ...props
}: AnimatedThemeTogglerProps) => {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()
  const buttonRef = useRef<HTMLButtonElement>(null)

  const effectiveTheme = theme === "system" ? "system" : resolvedTheme ?? theme
  const nextTheme =
    effectiveTheme === "dark" ? "light" : effectiveTheme === "system" ? "dark" : "system"

  const toggleTheme = useCallback(async () => {
    if (!buttonRef.current) return

    if (!document.startViewTransition) {
      setTheme(nextTheme)
      return
    }

    await document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme)
      })
    }).ready

    const { top, left, width, height } =
      buttonRef.current.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const maxRadius = Math.hypot(
      Math.max(left, window.innerWidth - left),
      Math.max(top, window.innerHeight - top)
    )

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    )
  }, [duration, nextTheme, setTheme])

  return (
    <button
      ref={buttonRef}
      onClick={toggleTheme}
      className={cn(className)}
      {...props}
    >
      {!mounted ? (
        <Sun />
      ) : effectiveTheme === "system" ? (
        <Monitor />
      ) : effectiveTheme === "dark" ? (
        <Moon />
      ) : (
        <Sun />
      )}
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}
